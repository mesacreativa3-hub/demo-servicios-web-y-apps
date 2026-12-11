<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- The landing is a static HTML file (public/mesa-creativa.html, mirrored in public/index.html). The old public AI routes (generate-brief, generate-preview) were removed; do not re-create them.
- AI assistant: public/asistente/asistente.js (chat widget) calls the Supabase Edge Function "asistente" (source copy in supabase/functions/asistente). It uses Cloudflare Workers AI with daily caps so it stays inside the free tier. Do not add AI routes to the TanStack app.
- Reservations: public forms call the Supabase RPC crear_reserva; owners manage them in public/admin-reservas.html.
- Owner panel help: public/admin-ayuda.html reads public/panel/ayuda-datos.js; every admin page loads ayuda-datos.js + ayuda-boton.js (Ayuda tab, "? Ayuda" link, "Nuevo" badge). RULE: any change to what an admin page can do must update ayuda-datos.js in the same commit: the steps/FAQ of that screen, and a new dated entry at the TOP of "novedades". Plain Spanish, short sentences; use {cel}/{gestor} tokens and p:"ES"/p:"VE" for country-specific lines. A new admin page also needs its own section (id = page name after "admin-") and the two script tags.
- Cash register: public/admin-caja.html (tables caja_dias, caja_movimientos, caja_fijos; RPCs guardar_caja, resumen_caja). Daily BCV rate: Edge Function "tasa-bcv" (source in supabase/functions/tasa-bcv) fills public.tasas_bcv via pg_cron.
