/* Asistente con IA de Mesa Creativa — widget de chat para cualquier web.
   Uso:
     <script>window.MC_ASISTENTE = { slug: "demo", nombre: "Casa Araguaney",
       saludo: "¡Hola! …", sugerencias: ["¿Qué horario tienen?"],
       whatsapp: function (texto) { return "https://wa.me/58…?text=" + encodeURIComponent(texto); } };</script>
     <script src="/hoy/config.js"></script>
     <script src="/asistente/asistente.js" defer></script>
   Abre el chat desde cualquier botón con: data-asistente-abrir  (o window.MCAsistente.abrir()).
   Las respuestas las genera la función "asistente" de Supabase; si no hay respuesta, ofrece WhatsApp. */
(function () {
  "use strict";
  var O = window.MC_ASISTENTE || {};
  var C = window.HOY_CONFIG || {};
  var U = (C.url || "").replace(/\/$/, "");
  var K = C.key || "";
  if (!O.slug || !U) return;

  var nombre = O.nombre || "nuestro negocio";
  // Textos de la interfaz; una web en otro idioma puede cambiarlos con MC_ASISTENTE.textos
  var T = Object.assign({
    boton: "Pregúntale a la IA", asistenteDe: "Asistente de ", sub: "Responde al momento · 24/7", cerrar: "Cerrar el asistente",
    placeholder: "Escribe tu pregunta…", tuPregunta: "Tu pregunta", enviar: "Enviar",
    pie: "Respuestas generadas con IA. Confirma precios y disponibilidad por WhatsApp.",
    seguirWa: "💬 Seguir por WhatsApp", consulta: "Tengo una consulta: ", consultaSola: "Tengo una consulta.",
    hola: "¡Hola! Soy el asistente de {n}. ¿En qué te ayudo?",
    limite: "Hoy ya he respondido muchas preguntas. Escríbenos por WhatsApp y te atendemos enseguida.",
    no_configurado: "El asistente se está activando. Mientras tanto, escríbenos por WhatsApp y te respondemos.",
    defecto: "Ahora mismo no puedo responder. Escríbenos por WhatsApp y te atendemos."
  }, O.textos || {});
  var EN_A = O.idioma === "en";
  T = Object.assign(EN_A ? {
    borrar: "Delete this conversation",
    borrada: "Conversation deleted from this browser.",
    nota: "The chat is kept only in this tab while it is open; the 🗑 button deletes it."
  } : {
    borrar: "Borrar esta conversación",
    borrada: "Conversación borrada de este navegador.",
    nota: "La conversación se guarda solo en esta pestaña mientras está abierta; el botón 🗑 la borra."
  }, T);
  // Una conversación por idioma: al pasar de EN a ES (o al revés) no se recupera la del otro idioma
  var SK = "mc_asistente_" + O.slug + (O.idioma && O.idioma !== "es" ? "_" + O.idioma : "");
  var historial = [];
  try { historial = JSON.parse(sessionStorage.getItem(SK) || "[]") || []; } catch (e) { historial = []; }
  var ocupado = false;

  // Icono del asistente (robot, 72×72 webp en capas: casco + cara + cara con ojos cerrados; la cara mira a los lados)
  var ROBOT_CASCO = "data:image/webp;base64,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";
  var ROBOT_CARA = "data:image/webp;base64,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";
  var ROBOT_CERRADO = "data:image/webp;base64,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";

  var css = "" +
    ".mca-btn{position:fixed;left:18px;bottom:18px;z-index:85;display:flex;align-items:center;gap:8px;border:1px solid rgba(201,162,39,.55);border-radius:999px;padding:12px 18px 12px 14px;background:rgba(15,13,10,.92);color:#f7f3ec;font:600 .9rem/1 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;cursor:pointer;box-shadow:0 14px 34px -10px rgba(0,0,0,.8);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}" +
    ".mca-btn:hover{border-color:#c9a227}.mca-btn .mca-ico{position:relative;flex:none;width:30px;height:30px;margin:-6px 0 -6px -2px;perspective:90px}.mca-btn .mca-ico img{position:absolute;inset:0;width:100%;height:100%;display:block}.mca-btn .mca-ico .mca-casco{animation:mca-casco 5.1s infinite}.mca-btn .mca-ico .mca-cara{position:absolute;inset:0;clip-path:inset(33% 14% 22% 12.5% round 22%)}.mca-btn .mca-ico .mca-cara img{animation:mca-mira 5.1s infinite,mca-abre 5.1s infinite}.mca-btn .mca-ico .mca-cara .mca-parpado{opacity:0;animation:mca-mira 5.1s infinite,mca-cierra 5.1s infinite}@keyframes mca-mira{0%{transform:none}2%{transform:none;animation-timing-function:cubic-bezier(.2,.8,.3,1)}9%{transform:translateX(8%)}27%{transform:translateX(8%);animation-timing-function:cubic-bezier(.45,0,.35,1)}37%{transform:translateX(-5%)}40%{transform:translateX(-5%);animation-timing-function:cubic-bezier(.3,.6,.3,1)}45%,100%{transform:none}}@keyframes mca-casco{0%{transform:none}2%{transform:none;animation-timing-function:cubic-bezier(.2,.8,.3,1)}9%{transform:translateX(1.5%) rotateY(-16deg)}27%{transform:translateX(1.5%) rotateY(-16deg);animation-timing-function:cubic-bezier(.45,0,.35,1)}37%{transform:translateX(-1%) rotateY(10deg)}40%{transform:translateX(-1%) rotateY(10deg);animation-timing-function:cubic-bezier(.3,.6,.3,1)}45%,100%{transform:none}}@keyframes mca-cierra{0%,2.5%{opacity:0}3%,5.5%{opacity:1}6.5%,40.5%{opacity:0}41.5%,44%{opacity:1}45%,100%{opacity:0}}@keyframes mca-abre{0%,2.5%{opacity:1}3%,5.5%{opacity:0}6.5%,40.5%{opacity:1}41.5%,44%{opacity:0}45%,100%{opacity:1}}@media(prefers-reduced-motion:reduce){.mca-btn .mca-ico .mca-casco,.mca-btn .mca-ico .mca-cara img,.mca-btn .mca-ico .mca-cara .mca-parpado{animation:none}.mca-btn .mca-ico .mca-cara .mca-parpado{opacity:0}}.mca-btn .mca-dot{position:absolute;right:-1px;bottom:1px;width:8px;height:8px;border-radius:50%;background:#86e0a0;box-shadow:0 0 0 2px #0f0d0a}" +
    ".mca-btn[hidden],.mca-panel[hidden]{display:none!important}" +
    "@media(max-width:899px){.mca-btn{bottom:calc(" + (O.bottomMovil || 18) + "px + env(safe-area-inset-bottom));left:12px;padding:11px 15px 11px 12px;font-size:.84rem}}" +
    ".mca-panel{position:fixed;left:18px;bottom:18px;z-index:120;width:min(380px,calc(100vw - 36px));height:min(560px,calc(100vh - 120px));display:flex;flex-direction:column;background:#14120f;color:#f7f3ec;border:1px solid rgba(201,162,39,.35);border-radius:20px;box-shadow:0 30px 70px -20px rgba(0,0,0,.9);font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;overflow:hidden}" +
    "@media(max-width:600px){.mca-panel{left:0;right:0;bottom:0;width:100%;height:min(82vh,640px);height:min(86dvh,640px);border-radius:20px 20px 0 0;border-bottom:0}.mca-panel .mca-head{padding:10px 12px;gap:8px}.mca-head>div:not(.mca-av){flex:1;min-width:0}.mca-head b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mca-head small{display:none}.mca-av{width:30px;height:30px;font-size:.9rem}.mca-panel .mca-log{min-height:38%;padding:12px}.mca-panel .mca-sug{flex-wrap:nowrap;overflow-x:auto;padding:0 12px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.mca-panel .mca-sug::-webkit-scrollbar{display:none}.mca-panel .mca-sug button{flex:none;white-space:nowrap}.mca-panel .mca-form{padding:8px 10px}.mca-panel .mca-foot{margin-bottom:8px;padding:0 12px;max-height:2.7em;font-size:.62rem;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}" +
    ".mca-head{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(247,243,236,.12);background:linear-gradient(120deg,rgba(201,162,39,.16),rgba(184,115,51,.08))}" +
    ".mca-head b{display:block;font-size:.98rem}.mca-head small{color:#c8bfb1;font-size:.76rem}" +
    ".mca-av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(120deg,#c9a227,#b87333);color:#17140c;font-size:1.05rem;flex:none}" +
    ".mca-del{margin-left:auto;background:none;border:0;color:#c8bfb1;font-size:1.05rem;line-height:1;cursor:pointer;padding:6px 8px;border-radius:8px}.mca-del:hover,.mca-del:focus-visible{background:rgba(247,243,236,.08);color:#f7f3ec}.mca-del+.mca-x{margin-left:0}.mca-x{margin-left:auto;background:none;border:0;color:#f7f3ec;font-size:1.5rem;line-height:1;cursor:pointer;padding:4px 8px;border-radius:8px}.mca-x:hover{background:rgba(247,243,236,.08)}" +
    ".mca-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}" +
    ".mca-m{max-width:86%;padding:10px 13px;border-radius:16px;white-space:pre-wrap;overflow-wrap:anywhere}" +
    ".mca-a{align-self:flex-start;background:#1f1c16;border:1px solid rgba(247,243,236,.1);border-bottom-left-radius:6px}" +
    ".mca-u{align-self:flex-end;background:linear-gradient(120deg,#c9a227,#b87333);color:#17140c;border-bottom-right-radius:6px;font-weight:500}" +
    ".mca-typing{display:inline-flex;gap:4px}.mca-typing i{width:7px;height:7px;border-radius:50%;background:#c8bfb1;animation:mcaB 1s infinite}.mca-typing i:nth-child(2){animation-delay:.15s}.mca-typing i:nth-child(3){animation-delay:.3s}" +
    "@keyframes mcaB{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}" +
    ".mca-sug{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px}" +
    ".mca-sug button{border:1px solid rgba(201,162,39,.45);background:none;color:#e9d9a6;border-radius:999px;padding:7px 12px;font:inherit;font-size:.8rem;cursor:pointer}.mca-sug button:hover{background:rgba(201,162,39,.12)}" +
    ".mca-wa{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:8px 12px;border-radius:999px;background:#25D366;color:#0b3d24;font-weight:700;font-size:.82rem;text-decoration:none}" +
    ".mca-form{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(247,243,236,.12)}" +
    ".mca-form input{flex:1;min-width:0;font:inherit;font-size:16px;color:#f7f3ec;background:#0e0d0b;border:1px solid rgba(247,243,236,.16);border-radius:999px;padding:11px 15px}" +
    ".mca-form input:focus{outline:2px solid #c9a227;outline-offset:1px}" +
    ".mca-form button{flex:none;border:0;border-radius:999px;padding:0 16px;background:linear-gradient(120deg,#c9a227,#b87333);color:#17140c;font-weight:700;cursor:pointer}.mca-form button:disabled{opacity:.5;cursor:wait}" +
    ".mca-foot{padding:0 14px 10px;color:#8f887b;font-size:.7rem;text-align:center}" +
    "@media(prefers-reduced-motion:reduce){.mca-typing i{animation:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  var btn = el("button", "mca-btn");
  btn.type = "button";
  var ico = el("span", "mca-ico"), cara = el("span", "mca-cara");
  function capa(src, cls) { var i = new Image(30, 30); i.src = src; i.alt = ""; i.decoding = "async"; if (cls) i.className = cls; return i; }
  cara.appendChild(capa(ROBOT_CARA)); cara.appendChild(capa(ROBOT_CERRADO, "mca-parpado"));
  ico.appendChild(capa(ROBOT_CASCO, "mca-casco")); ico.appendChild(cara); ico.appendChild(el("span", "mca-dot"));
  btn.appendChild(ico);
  btn.appendChild(document.createTextNode(O.textoBoton || T.boton));

  var panel = el("div", "mca-panel");
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", T.asistenteDe + nombre);
  var head = el("div", "mca-head");
  head.appendChild(el("div", "mca-av", "✦"));
  var ht = el("div");
  ht.appendChild(el("b", null, O.titulo || T.asistenteDe + nombre));
  ht.appendChild(el("small", null, T.sub));
  head.appendChild(ht);
  // Voz opcional (gratuita, voz del dispositivo): el código se descarga solo al pulsar 🔊 → /asistente/voz.js
  var VOZ_OK = !!(window.speechSynthesis && window.SpeechSynthesisUtterance) && O.voz !== false, vozBtn = null, vozCargando = null;
  function cargarVoz(cb) {
    if (window.MCVoz) { cb(); return; }
    if (!vozCargando) { vozCargando = []; var sc = document.createElement("script"); sc.src = "/asistente/voz.js?v=3"; sc.async = true;
      sc.onload = function () { var l = vozCargando; vozCargando = null; l.forEach(function (f) { try { f(); } catch (e) {} }); };
      document.head.appendChild(sc); }
    if (vozCargando) vozCargando.push(cb);
  }
  if (VOZ_OK) {
    vozBtn = el("button", "mca-del mca-voz", "🔊");
    vozBtn.type = "button";
    vozBtn.setAttribute("aria-pressed", "false");
    vozBtn.setAttribute("aria-label", EN_A ? "Turn on voice" : "Activar la voz");
    vozBtn.title = vozBtn.getAttribute("aria-label");
    vozBtn.addEventListener("click", function () { cargarVoz(function () { window.MCVoz && window.MCVoz.alternar(); }); });
    head.appendChild(vozBtn);
  }
  function callar() { try { document.dispatchEvent(new CustomEvent("mca:parar")); } catch (e) {} }
  var del = el("button", "mca-del", "🗑");
  del.type = "button";
  del.setAttribute("aria-label", T.borrar);
  del.title = T.borrar;
  head.appendChild(del);
  var x = el("button", "mca-x", "×");
  x.type = "button";
  x.setAttribute("aria-label", T.cerrar);
  head.appendChild(x);
  var log = el("div", "mca-log");
  log.setAttribute("aria-live", "polite");
  var sug = el("div", "mca-sug");
  var form = el("form", "mca-form");
  var inp = el("input");
  inp.type = "text";
  inp.name = "pregunta";
  inp.maxLength = 500;
  inp.placeholder = T.placeholder;
  inp.setAttribute("aria-label", T.tuPregunta);
  inp.autocomplete = "off";
  var send = el("button", null, T.enviar);
  send.type = "submit";
  form.appendChild(inp);
  form.appendChild(send);
  var foot = el("div", "mca-foot", T.pie + " " + T.nota);
  panel.appendChild(head);
  panel.appendChild(log);
  panel.appendChild(sug);
  panel.appendChild(form);
  panel.appendChild(foot);

  function waUrl(texto) {
    try { if (typeof O.whatsapp === "function") return O.whatsapp(texto || ""); } catch (e) {}
    return null;
  }
  function burbuja(rol, texto, conWa) {
    var m = el("div", "mca-m " + (rol === "u" ? "mca-u" : "mca-a"), texto);
    if (conWa) {
      var ultima = "";
      for (var i = historial.length - 1; i >= 0; i--) { if (historial[i].rol === "u") { ultima = historial[i].t; break; } }
      var href = waUrl(ultima ? T.consulta + ultima : T.consultaSola);
      if (href) {
        m.appendChild(document.createElement("br"));
        var a = el("a", "mca-wa", T.seguirWa);
        a.href = href; a.target = "_blank"; a.rel = "noopener";
        m.appendChild(a);
      }
    }
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }
  function guardar() {
    try { sessionStorage.setItem(SK, JSON.stringify(historial.slice(-12))); } catch (e) {}
  }
  function pintarSugerencias() {
    sug.textContent = "";
    if (historial.length) return;
    (O.sugerencias || []).slice(0, 4).forEach(function (s) {
      var b = el("button", null, s);
      b.type = "button";
      b.addEventListener("click", function () { preguntar(s); });
      sug.appendChild(b);
    });
  }
  function inicio() {
    log.textContent = "";
    burbuja("a", O.saludo || T.hola.replace("{n}", nombre));
    historial.forEach(function (h) { burbuja(h.rol, h.t); });
    pintarSugerencias();
  }

  var FALLOS = { limite: T.limite, no_configurado: T.no_configurado, defecto: T.defecto };

  function preguntar(texto) {
    texto = String(texto || "").trim().slice(0, 500);
    if (!texto || ocupado) return;
    ocupado = true; send.disabled = true;
    callar();
    var previo = historial.slice(-6);
    historial.push({ rol: "u", t: texto });
    burbuja("u", texto);
    sug.textContent = "";
    var esp = el("div", "mca-m mca-a");
    var ty = el("span", "mca-typing");
    ty.appendChild(el("i")); ty.appendChild(el("i")); ty.appendChild(el("i"));
    esp.appendChild(ty);
    log.appendChild(esp); log.scrollTop = log.scrollHeight;
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 25000);
    fetch(U + "/functions/v1/asistente", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: K },
      body: JSON.stringify({ slug: O.slug, mensaje: texto, historial: previo, idioma: O.idioma || "es" }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) { return r.json(); }).then(function (j) {
      esp.remove();
      if (j && j.ok && j.respuesta) {
        historial.push({ rol: "a", t: j.respuesta });
        var mR = burbuja("a", j.respuesta, /whatsapp|reserv|pedido|confirm/i.test(j.respuesta));
        try { document.dispatchEvent(new CustomEvent("mca:respuesta", { detail: { texto: j.respuesta, el: mR } })); } catch (e) {}
      } else {
        burbuja("a", FALLOS[j && j.motivo] || FALLOS.defecto, true);
      }
    }).catch(function () {
      esp.remove();
      burbuja("a", FALLOS.defecto, true);
    }).then(function () {
      clearTimeout(t); ocupado = false; send.disabled = false; guardar();
    });
  }

  function abrir() {
    var vozOn = false; try { vozOn = sessionStorage.getItem("mc_voz_" + (O.slug || "web")) === "1"; } catch (e) {}
    if (VOZ_OK && vozOn) cargarVoz(function () { window.MCVoz && window.MCVoz.preparar(); });
    if (!panel.hidden) return;
    panel.hidden = false; btn.hidden = true;
    if (!log.childNodes.length) inicio();
    ajustarTeclado();
    /* En el móvil no se abre el teclado solo: así se ven el saludo y las preguntas sugeridas. */
    if (!movil()) setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function cerrar() { callar(); panel.hidden = true; btn.hidden = false; panel.style.bottom = ""; panel.style.height = ""; btn.focus(); }

  /* Móvil: cuando sube el teclado, el panel se coloca justo encima y se encoge para que se vea la caja de escribir. */
  function movil() { return window.matchMedia && matchMedia("(max-width:600px)").matches; }
  function ajustarTeclado() {
    var vv = window.visualViewport;
    if (!vv || panel.hidden || !movil()) { panel.style.bottom = ""; panel.style.height = ""; return; }
    var tapado = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    panel.style.bottom = tapado ? tapado + "px" : "";
    panel.style.height = tapado ? Math.max(220, Math.min(640, Math.round(vv.height) - 8)) + "px" : "";
    if (tapado) log.scrollTop = log.scrollHeight;
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", ajustarTeclado);
    window.visualViewport.addEventListener("scroll", ajustarTeclado);
  }

  del.addEventListener("click", function () {
    callar();
    historial = [];
    try { sessionStorage.removeItem(SK); } catch (e) {}
    inicio();
    foot.textContent = "✅ " + T.borrada;
    setTimeout(function () { foot.textContent = T.pie + " " + T.nota; }, 4000);
    inp.focus();
  });
  btn.addEventListener("click", abrir);
  x.addEventListener("click", cerrar);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) cerrar(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); var v = inp.value; inp.value = ""; preguntar(v); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-asistente-abrir]");
    if (a) { e.preventDefault(); abrir(); var q = a.getAttribute("data-asistente-abrir"); if (q) preguntar(q); }
  });

  function montar() { document.body.appendChild(btn); document.body.appendChild(panel); }
  if (document.body) montar(); else document.addEventListener("DOMContentLoaded", montar);
  window.MCAsistente = { abrir: abrir, cerrar: cerrar, preguntar: function (q) { abrir(); preguntar(q); } };
})();
