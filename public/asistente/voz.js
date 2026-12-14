/* Voz del asistente de Mesa Creativa (gratuita, con la voz del propio dispositivo: speechSynthesis).
   Se descarga solo cuando el cliente pulsa 🔊 en el chat. Nunca suena sin una acción del cliente.
   Configuración por web, en window.MC_ASISTENTE.voz:
     { idioma: "es-VE" | "es-ES" | "en-GB"…,   // voz preferida para ese mercado
       velocidad: 0.95,                         // 0.8–1.1
       maxRespuestas: 20,                       // respuestas habladas por visita
       pausaMin: 2,                             // segundos mínimos entre lecturas pedidas a mano
       maxCaracteres: 320,                      // longitud máxima de lo que se lee de cada respuesta
       saludo: "" }                             // frase opcional al activar la voz
   Privacidad: solo usa voces que funcionan dentro del dispositivo (localService). Si no hay ninguna
   en el idioma, no habla: así el texto nunca sale del navegador del cliente. */
(function () {
  "use strict";
  if (window.MCVoz || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  var O = window.MC_ASISTENTE || {}, C = O.voz || {}, S = window.speechSynthesis;
  // Si la página está en inglés (botón EN de las demos), la voz también: británica para España, americana para Venezuela
  var EN = O.idioma === "en" || /^en/i.test(C.idioma || "");
  var IDIOMA = EN ? (C.idiomaEn || (/^es-ES$/i.test(C.idioma || "") ? "en-GB" : "en-US"))
                  : (C.idioma || (O.moneda === "EUR" ? "es-ES" : "es-VE"));
  var VEL = Math.min(1.1, Math.max(0.8, +C.velocidad || 0.95));
  var MAXR = +C.maxRespuestas || 20, PAUSA = (+C.pausaMin || 2) * 1000, MAXC = +C.maxCaracteres || 320;
  var SK = "mc_voz_" + (O.slug || "web");
  var T = EN ? {
    on: "Voice on — tap to turn off", off: "Turn on voice", escuchar: "Listen", leyendo: "Reading aloud…",
    pausar: "Pause", seguir: "Resume", detener: "Stop", sinVoz: "Your device has no English voice available. You can keep reading the replies.",
    limite: "You've reached the voice limit for this visit. The chat keeps working in text, or write to us on WhatsApp.",
    espera: "One moment…", resto: "The full answer is in the chat.", activada: "Voice on. I'll read the replies aloud."
  } : {
    on: "Voz activada · toca para desactivarla", off: "Activar la voz", escuchar: "Escuchar", leyendo: "Leyendo en voz alta…",
    pausar: "Pausar", seguir: "Seguir", detener: "Detener", sinVoz: "Tu dispositivo no tiene una voz en español disponible. Puedes seguir leyendo las respuestas.",
    limite: "Ya usaste la voz las veces disponibles en esta visita. El chat sigue funcionando por escrito, o escríbenos por WhatsApp.",
    espera: "Un momento…", resto: "Tienes la respuesta completa por escrito.", activada: "Voz activada. Te leeré las respuestas."
  };

  // ---------- Elección de voz (solo voces del propio dispositivo) ----------
  var ORDEN = {
    "es-VE": ["es-VE", "es-US", "es-MX", "es-419", "es-CO", "es-AR", "es-CL", "es-PE", "es", "es-ES"],
    "es-ES": ["es-ES", "es", "es-US", "es-MX", "es-419"],
    "en-GB": ["en-GB", "en-IE", "en-AU", "en-US", "en"],
    "en-US": ["en-US", "en-CA", "en-GB", "en"]
  };
  function normal(l) { return String(l || "").replace("_", "-").toLowerCase(); }
  function elegir() {
    var vs = (S.getVoices() || []).filter(function (v) { return v.localService !== false; });
    var lista = ORDEN[IDIOMA] || [IDIOMA, IDIOMA.split("-")[0]];
    for (var i = 0; i < lista.length; i++) {
      var want = normal(lista[i]);
      var v = vs.filter(function (x) { var l = normal(x.lang); return want.indexOf("-") > 0 ? l === want : l.split("-")[0] === want; });
      if (v.length) return v.filter(function (x) { return x.default; })[0] || v[0];
    }
    return null;
  }
  var voz = null, listo = false;
  function cargarVoces(cb) {
    voz = elegir();
    if (voz || listo) { listo = true; cb(); return; }
    var hecho = false;
    function fin() { if (hecho) return; hecho = true; listo = true; voz = elegir(); cb(); }
    S.addEventListener("voiceschanged", fin, { once: true });
    setTimeout(fin, 1500);   // algunos navegadores nunca avisan
  }

  // ---------- Texto pensado para el oído ----------
  var MON = EN ? { usd: " dollars", eur: " euros", bs: " bolivars" } : { usd: " dólares", eur: " euros", bs: " bolívares" };
  function limpiar(t) {
    t = String(t || "");
    t = t.replace(/https?:\/\/\S+|www\.\S+/gi, " ")                               // sin enlaces
      .replace(/[*_#`>~|]+/g, " ")                                              // sin markdown
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, " ")  // sin emojis
      .replace(/(\d)\s*\+\s*(IVA|VAT)/gi, EN ? "$1 plus VAT" : "$1 más IVA").replace(/\+\s*(IVA|VAT)/gi, EN ? "plus VAT" : "más IVA")
      .replace(/US?\$\s?(\d[\d.,]*)/g, "$1" + MON.usd).replace(/\$\s?(\d[\d.,]*)/g, "$1" + MON.usd)
      .replace(/(\d[\d.,]*)\s?\$/g, "$1" + MON.usd)
      .replace(/€\s?(\d[\d.,]*)/g, "$1" + MON.eur).replace(/(\d[\d.,]*)\s?€/g, "$1" + MON.eur)
      .replace(/\bBs\.?\s?(\d[\d.,]*)/g, "$1" + MON.bs).replace(/(\d[\d.,]*)\s?Bs\b\.?/g, "$1" + MON.bs)
      .replace(/24\s*\/\s*7/g, EN ? "24 hours a day" : "las 24 horas").replace(/\s*\/\s*/g, EN ? " or " : " o ")
      .replace(/(\d),(\d{2})(?!\d)/g, EN ? "$1.$2" : "$1,$2")
      .replace(/([!?.,;:])\1+/g, "$1").replace(/[·•]/g, ", ").replace(/\s+/g, " ").trim();
    return t;
  }
  function frases(t) {
    t = t.replace(/(\d)\.(\d)/g, "$1\u00a7$2");   // los decimales no cortan la frase
    return (t.match(/[^.!?¡¿]+[.!?]+|[^.!?]+$/g) || [t]).map(function (s) { return s.replace(/\u00a7/g, ".").trim(); }).filter(Boolean);
  }
  function paraHablar(texto) {
    var fr = frases(limpiar(texto)), out = [], n = 0;
    for (var i = 0; i < fr.length && out.length < 3; i++) {
      if (n + fr[i].length > MAXC && out.length) break;
      out.push(fr[i]); n += fr[i].length;
    }
    if (!out.length) return [];
    if (out.length < fr.length) out.push(T.resto);
    // trozos cortos: algunos navegadores cortan frases largas
    var trozos = [];
    out.forEach(function (f) {
      while (f.length > 180) { var k = f.lastIndexOf(",", 180); if (k < 60) k = f.lastIndexOf(" ", 180); trozos.push(f.slice(0, k + 1)); f = f.slice(k + 1).trim(); }
      if (f) trozos.push(f);
    });
    return trozos;
  }

  // ---------- Estado, límites y controles ----------
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  var activa = ss(SK) === "1", usados = +(ss(SK + "_n") || 0), ultima = 0, hablando = false, pausado = false;
  var panel = document.querySelector(".mca-panel"), log = panel && panel.querySelector(".mca-log"),
      form = panel && panel.querySelector(".mca-form"), bot = panel && panel.querySelector(".mca-voz");
  if (!panel || !log || !bot) return;

  var css = document.createElement("style");
  css.textContent = ".mca-voz[aria-pressed=true]{color:#17140c!important;background:linear-gradient(135deg,#d9b44a,#b8892a)!important;border-color:transparent!important}" +
    ".mca-esc{display:inline-flex;align-items:center;gap:5px;margin-top:8px;min-height:32px;padding:4px 12px;border-radius:999px;border:1px solid rgba(201,162,39,.55);background:none;color:inherit;font:inherit;font-size:.8rem;cursor:pointer}" +
    ".mca-esc:hover,.mca-esc:focus-visible{border-color:#d9b44a;outline:none;box-shadow:0 0 0 2px rgba(217,180,74,.45)}" +
    ".mca-vbar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-top:1px solid rgba(201,162,39,.25);font-size:.82rem}" +
    ".mca-vbar[hidden]{display:none}.mca-vbar span{flex:1;min-width:0}" +
    ".mca-vbar button{min-height:36px;min-width:44px;padding:6px 12px;border-radius:999px;border:1px solid rgba(201,162,39,.55);background:none;color:inherit;font:inherit;font-size:.8rem;cursor:pointer}" +
    ".mca-vbar button:focus-visible{outline:2px solid #d9b44a;outline-offset:2px}" +
    ".mca-vbar .mca-stop{background:#d9b44a;color:#17140c;border-color:transparent;font-weight:700}";
  document.head.appendChild(css);

  var barra = document.createElement("div"); barra.className = "mca-vbar"; barra.hidden = true; barra.setAttribute("role", "status");
  var bTxt = document.createElement("span"); bTxt.textContent = T.leyendo;
  var bPausa = document.createElement("button"); bPausa.type = "button"; bPausa.textContent = T.pausar;
  var bStop = document.createElement("button"); bStop.type = "button"; bStop.className = "mca-stop"; bStop.textContent = "■ " + T.detener; bStop.setAttribute("aria-label", T.detener);
  // Pausar/seguir falla en Chrome de Android: allí solo se ofrece Detener
  var puedePausar = !/Android/i.test(navigator.userAgent) && typeof S.pause === "function";
  if (puedePausar) barra.appendChild(bTxt), barra.appendChild(bPausa); else barra.appendChild(bTxt);
  barra.appendChild(bStop);
  panel.insertBefore(barra, form);

  function pintarBoton() {
    bot.setAttribute("aria-pressed", activa ? "true" : "false");
    bot.setAttribute("aria-label", activa ? T.on : T.off);
    bot.title = activa ? T.on : T.off;
  }
  function aviso(txt) {
    var m = document.createElement("div"); m.className = "mca-m mca-a mca-nota-voz"; m.textContent = txt;
    log.appendChild(m); log.scrollTop = log.scrollHeight;
  }
  function parar() {
    hablando = false; pausado = false;
    try { S.cancel(); } catch (e) {}
    barra.hidden = true; bPausa.textContent = T.pausar;
  }
  function hablar(texto, manual) {
    if (!voz) { aviso(T.sinVoz); return; }
    var ahora = Date.now();
    if (manual && ahora - ultima < PAUSA) return;
    if (usados >= MAXR) { aviso(T.limite); return; }
    var trozos = paraHablar(texto); if (!trozos.length) return;
    parar();
    ultima = ahora; usados++; ss(SK + "_n", String(usados));
    hablando = true; barra.hidden = false;
    trozos.forEach(function (tr, i) {
      var u = new SpeechSynthesisUtterance(tr);
      u.voice = voz; u.lang = voz.lang; u.rate = VEL; u.pitch = 1;
      if (i === trozos.length - 1) u.onend = u.onerror = function () { if (hablando) parar(); };
      S.speak(u);
    });
  }
  function ponerEscuchar(m) {
    if (!m || m.querySelector(".mca-esc") || m.classList.contains("mca-nota-voz")) return;
    var texto = m.getAttribute("data-texto") || m.childNodes[0] && m.childNodes[0].textContent || m.textContent;
    var b = document.createElement("button"); b.type = "button"; b.className = "mca-esc";
    b.innerHTML = '<span aria-hidden="true">🔊</span> ' + T.escuchar;
    b.setAttribute("aria-label", T.escuchar + ": " + String(texto).slice(0, 60));
    b.addEventListener("click", function () { hablar(texto, true); });
    m.appendChild(document.createElement("br")); m.appendChild(b);
  }
  function marcarTodas() { [].forEach.call(log.querySelectorAll(".mca-m.mca-a"), ponerEscuchar); }

  bPausa.addEventListener("click", function () {
    if (!hablando) return;
    if (pausado) { S.resume(); pausado = false; bPausa.textContent = T.pausar; bTxt.textContent = T.leyendo; }
    else { S.pause(); pausado = true; bPausa.textContent = T.seguir; bTxt.textContent = "⏸"; }
  });
  bStop.addEventListener("click", parar);
  document.addEventListener("mca:parar", parar);
  addEventListener("pagehide", parar);
  document.addEventListener("visibilitychange", function () { if (document.hidden) parar(); });
  document.addEventListener("mca:respuesta", function (e) {
    var d = e.detail || {}; if (d.el) { d.el.setAttribute("data-texto", d.texto || ""); if (activa) ponerEscuchar(d.el); }
    if (activa && d.texto) hablar(d.texto, false);
  });

  window.MCVoz = {
    alternar: function () {
      cargarVoces(function () {
        if (!voz) { activa = false; ss(SK, "0"); pintarBoton(); aviso(T.sinVoz); return; }
        activa = !activa; ss(SK, activa ? "1" : "0"); pintarBoton();
        if (activa) { marcarTodas(); if (C.saludo) hablar(C.saludo, true); else aviso(T.activada); }
        else { parar(); [].forEach.call(log.querySelectorAll(".mca-esc"), function (b) { if (b.previousSibling && b.previousSibling.nodeName === "BR") b.previousSibling.remove(); b.remove(); }); }
      });
    },
    preparar: function () { cargarVoces(function () { if (activa && voz) marcarTodas(); else if (activa) { activa = false; ss(SK, "0"); } pintarBoton(); }); },
    parar: parar
  };
  pintarBoton();
})();
