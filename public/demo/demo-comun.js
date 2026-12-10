/* Mesa Creativa · piezas comunes de las webs de ejemplo (Casa Araguaney y La Encina).
 *
 * 1) Modo demostración. Por defecto las reservas y los pedidos de la demo son
 *    una SIMULACIÓN: no se abre WhatsApp ni se guarda nada; se enseña el mensaje
 *    que recibiría el restaurante. Para enseñar el flujo real a un cliente
 *    (WhatsApp + panel), abre la demo con ?vivo=1 (se recuerda en esa pestaña;
 *    ?vivo=0 lo quita).
 * 2) Diálogos accesibles con teclado (patrón «modal dialog» del W3C): al abrir,
 *    el foco entra; Tab y Mayús+Tab se quedan dentro; al cerrar, el foco vuelve
 *    al botón que lo abrió. Cerrado, el diálogo queda «inert» (fuera del Tab).
 */
(function () {
  "use strict";
  var EN = window.LANG === "en";
  try {
    if (/[?&]vivo=1\b/.test(location.search)) sessionStorage.setItem("demo_vivo", "1");
    if (/[?&]vivo=0\b/.test(location.search)) sessionStorage.removeItem("demo_vivo");
  } catch (e) {}
  var vivo = false;
  try { vivo = sessionStorage.getItem("demo_vivo") === "1"; } catch (e) {}

  var T = EN ? {
    sim: "Demo: this is a simulation. Nothing is sent or saved. Use made-up details, not your real ones.",
    vivo: "Live demo: it opens our WhatsApp and is saved in the sample panel (deleted after 7 days). Use made-up details.",
    ok: "Simulation complete. Nothing has been sent.",
    prev: "On your website, the restaurant would receive this on WhatsApp, and it would also be saved in its panel:"
  } : {
    sim: "Demo: es una simulación. No se envía ni se guarda nada. Usa datos inventados, no los tuyos.",
    vivo: "Demo en vivo: se abre nuestro WhatsApp y queda en el panel de ejemplo (se borra a los 7 días). Usa datos inventados.",
    ok: "Simulación completada. No se ha enviado nada.",
    prev: "En tu web, el restaurante recibiría esto por WhatsApp y además quedaría guardado en su panel:"
  };

  var css = document.createElement("style");
  css.textContent =
    ".demo-aviso{margin:0 0 4px;padding:9px 12px;border:1px dashed rgba(201,162,39,.6);border-radius:10px;font-size:.8rem;line-height:1.45;color:var(--cream,#f3ead7);background:rgba(201,162,39,.07)}" +
    ".demo-aviso.vivo{border-style:solid;border-color:#86e0a0;background:rgba(134,224,160,.08)}" +
    ".demo-sim{margin-top:6px;padding:12px 14px;border:1px solid rgba(201,162,39,.55);border-radius:12px;background:rgba(201,162,39,.07);color:var(--cream,#f3ead7);font-size:.86rem;line-height:1.45;text-align:left}" +
    ".demo-sim strong{display:block;color:#86e0a0;margin-bottom:4px}" +
    ".demo-sim pre{margin:8px 0 0;white-space:pre-wrap;word-break:break-word;font:inherit;font-size:.82rem;opacity:.9;max-height:260px;overflow:auto}";
  document.head.appendChild(css);

  function avisos() {
    document.querySelectorAll(".demo-aviso").forEach(function (el) {
      el.textContent = vivo ? T.vivo : T.sim;
      el.classList.toggle("vivo", vivo);
    });
    document.querySelectorAll(".demo-solo-vivo").forEach(function (el) { el.hidden = !vivo; });
  }

  /* Enseña el mensaje que se habría enviado, sin enviar nada. */
  function simular(ok, texto) {
    if (!ok) return;
    ok.style.color = "";
    ok.textContent = "";
    var b = document.createElement("div"), s = document.createElement("strong"), p = document.createElement("span"), pre = document.createElement("pre");
    b.className = "demo-sim";
    s.textContent = "✅ " + T.ok;
    p.textContent = T.prev;
    pre.textContent = String(texto).replace(/^\[DEMO\]\s*/, "").replace(/https?:\/\/\S+/g, EN ? "[link]" : "[enlace]");
    b.appendChild(s); b.appendChild(p); b.appendChild(pre);
    ok.appendChild(b);
  }

  /* --- Diálogos accesibles --- */
  var FOC = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  var pila = [];
  function enfocables(el) {
    return [].filter.call(el.querySelectorAll(FOC), function (x) {
      return !x.closest("[hidden]") && (x.offsetWidth || x.offsetHeight || x.getClientRects().length);
    });
  }
  function dialogo(el, abierto, inicial) {
    if (!el) return;
    var i = -1;
    pila.forEach(function (a, n) { if (a.el === el) i = n; });
    if (abierto) {
      el.removeAttribute("inert");
      if (i >= 0) return;
      pila.push({ el: el, prev: document.activeElement });
      setTimeout(function () {
        var f = inicial || enfocables(el)[0];
        if (f) f.focus();
      }, 60);
    } else {
      el.setAttribute("inert", "");
      if (i < 0) return;
      var a = pila.splice(i, 1)[0];
      if (a.prev && document.contains(a.prev) && a.prev.focus) a.prev.focus();
    }
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || !pila.length) return;
    var el = pila[pila.length - 1].el, f = enfocables(el);
    if (!f.length) return;
    var primero = f[0], ultimo = f[f.length - 1], act = document.activeElement, dentro = el.contains(act);
    if (e.shiftKey && (act === primero || !dentro)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && (act === ultimo || !dentro)) { e.preventDefault(); primero.focus(); }
  });

  window.DemoComun = { vivo: vivo, simular: simular, dialogo: dialogo, avisos: avisos };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", avisos); else avisos();
})();
