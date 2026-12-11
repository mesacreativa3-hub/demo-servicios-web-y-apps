// Tasa oficial BCV (Bs por dólar) para la Caja del panel.
// La llama una tarea programada (pg_cron + pg_net) varias veces al día.
// Fuente principal: bcv.org.ve. Respaldo: ve.dolarapi.com (réplica de la tasa oficial).
// Guarda una fila por «fecha valor» en public.tasas_bcv. Sin claves en el código.
// Sin JWT: no recibe datos del usuario y como mucho sale a internet una vez cada 30 minutos.
import { createClient } from "jsr:@supabase/supabase-js@2";

const H = { "User-Agent": "Mozilla/5.0 (compatible; MesaCreativa-Tasa/1.0)", "Accept": "text/html,application/json" };
type Tasa = { usd: number; eur: number | null; fecha: string | null; fuente: string };

function num(s: string): number {
  const t = String(s).trim();
  // BCV usa 937,35000000 (coma decimal). Quitar puntos de miles solo si hay coma.
  return Number(t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t);
}
function hoyCaracas(): string {
  return new Date(Date.now() - 4 * 3600 * 1000).toISOString().slice(0, 10);
}

async function bcv(): Promise<Tasa> {
  const r = await fetch("https://www.bcv.org.ve/", { headers: H, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error("bcv " + r.status);
  const h = await r.text();
  const usd = h.match(/id="dolar"[\s\S]{0,600}?<strong>\s*([\d.,]+)\s*<\/strong>/);
  if (!usd) throw new Error("bcv sin dólar");
  const eur = h.match(/id="euro"[\s\S]{0,600}?<strong>\s*([\d.,]+)\s*<\/strong>/);
  const fv = h.match(/Fecha Valor:[\s\S]{0,300}?content="(\d{4}-\d{2}-\d{2})/);
  return { usd: num(usd[1]), eur: eur ? num(eur[1]) : null, fecha: fv ? fv[1] : null, fuente: "bcv.org.ve" };
}

async function dolarapi(): Promise<Tasa> {
  const r = await fetch("https://ve.dolarapi.com/v1/dolares/oficial", { headers: H, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error("dolarapi " + r.status);
  const j = await r.json();
  const usd = Number(j.promedio ?? j.precio);
  const f = String(j.fechaActualizacion || "").slice(0, 10);
  return { usd, eur: null, fecha: /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : null, fuente: "ve.dolarapi.com" };
}

Deno.serve(async () => {
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });

  // Evita consultas repetidas: si se obtuvo hace menos de 30 minutos, no vuelve a salir a internet
  const { data: ult } = await db.from("tasas_bcv").select("fecha,usd,obtenido").order("obtenido", { ascending: false }).limit(1);
  if (ult && ult[0] && Date.now() - new Date(ult[0].obtenido).getTime() < 30 * 60 * 1000) return json({ ok: true, cache: true, ...ult[0] });

  const errores: string[] = [];
  for (const fuente of [bcv, dolarapi]) {
    try {
      const t = await fuente();
      if (!(t.usd > 1 && t.usd < 1e7)) throw new Error(t.fuente + " valor raro");
      if (ult && ult[0] && Math.abs(t.usd / Number(ult[0].usd) - 1) > 0.5) throw new Error(t.fuente + " salto >50 %");
      const fila = { fecha: t.fecha || hoyCaracas(), usd: t.usd, eur: t.eur, fuente: t.fuente, obtenido: new Date().toISOString() };
      const { error } = await db.from("tasas_bcv").upsert(fila, { onConflict: "fecha" });
      if (error) throw new Error("guardar: " + error.message);
      return json({ ok: true, ...fila, errores });
    } catch (e) {
      errores.push(String((e as Error).message || e));
    }
  }
  return json({ ok: false, errores }, 502);
});
