/* Mesa Creativa · aviso de cookies y Google Analytics (GA4).
 *
 * - Google Analytics NO se carga hasta que el visitante pulsa «Aceptar».
 * - «Aceptar» y «Rechazar» tienen el mismo peso visual.
 * - Cualquier enlace o botón con [data-cookies] vuelve a abrir el aviso
 *   para cambiar la elección; al retirar el consentimiento se borran las
 *   cookies de Analytics y se recarga la página sin medición.
 * - Solo se envía el nombre del evento, la página y el plan pulsado:
 *   nunca nombres, teléfonos, direcciones ni mensajes.
 */
(function () {
  "use strict";
  var GA_ID = "G-11Y0K5X19W";
  var KEY = "mc_cookies";            // "si" | "no"
  var EN = (window.LANG === "en") || /^en/i.test(document.documentElement.lang || "");
  var T = EN ? {
    txt: "We use analytics cookies (Google Analytics) to know how many people visit this site and what interests them. They are only activated if you accept.",
    mas: "Cookie policy", si: "Accept", no: "Reject", titulo: "Cookies"
  } : {
    txt: "Usamos cookies de análisis (Google Analytics) para saber cuántas personas visitan la web y qué les interesa. Solo se activan si aceptas.",
    mas: "Política de cookies", si: "Aceptar", no: "Rechazar", titulo: "Cookies"
  };

  function leer() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(KEY, v); localStorage.setItem(KEY + "_fecha", new Date().toISOString()); } catch (e) {} }

  /* --- Google Analytics, solo tras aceptar --- */
  var cargado = false;
  function cargarGA() {
    if (cargado) return; cargado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, {
      cookie_expires: 60 * 60 * 24 * 395,           // 13 meses
      allow_google_signals: false,                    // sin señales publicitarias
      allow_ad_personalization_signals: false
    });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }
  function evento(nombre, params) {
    if (!cargado || !window.gtag) return;
    window.gtag("event", nombre, params || {});
  }
  function borrarCookiesGA() {
    var dom = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (/^_ga/.test(n)) {
        ["", "; domain=" + dom, "; domain=." + dom].forEach(function (d) {
          document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }

  /* --- Clics que interesan: contactar por WhatsApp y abrir una demo --- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-wa], a[href*='wa.me/'], a[href*='api.whatsapp.com'], a.ver-demo, a[href^='/demo']");
    if (!a) return;
    if (a.matches("[data-wa], a[href*='wa.me/'], a[href*='api.whatsapp.com']")) {
      evento("contacto_whatsapp", { plan: (a.getAttribute("data-plan") || "general").slice(0, 80), pagina: location.pathname });
    } else {
      evento("ver_demo", { demo: (a.getAttribute("href") || "").replace(/\.html$/, "").slice(0, 60), pagina: location.pathname });
    }
  }, true);

  /* --- Aviso --- */
  var css = document.createElement("style");
  css.textContent =
    "#mc-cookies{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;width:min(640px,calc(100% - 24px));" +
    "background:#16130e;color:#f3ead7;border:1px solid rgba(201,162,39,.55);border-radius:16px;padding:16px 18px;box-shadow:0 18px 50px rgba(0,0,0,.5);font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}" +
    "#mc-cookies p{margin:0 0 12px}#mc-cookies a{color:#d4aa54}" +
    "#mc-cookies .mc-ck-bt{display:flex;gap:10px;flex-wrap:wrap}" +
    "#mc-cookies button{flex:1 1 140px;min-height:44px;border-radius:999px;font:600 14px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;border:1px solid #d4aa54;background:transparent;color:#f3ead7;padding:0 18px}" +
    "#mc-cookies button:hover,#mc-cookies button:focus-visible{background:rgba(212,170,84,.15);outline:2px solid #d4aa54;outline-offset:2px}" +
    "@media(max-width:900px){#mc-cookies{bottom:calc(84px + env(safe-area-inset-bottom))}}";
  document.head.appendChild(css);

  function quitar() { var b = document.getElementById("mc-cookies"); if (b) b.remove(); }
  function mostrar() {
    quitar();
    var b = document.createElement("div");
    b.id = "mc-cookies"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", T.titulo);
    var p = document.createElement("p"); p.textContent = T.txt + " ";
    var l = document.createElement("a"); l.href = "/cookies.html"; l.textContent = T.mas; p.appendChild(l);
    var bt = document.createElement("div"); bt.className = "mc-ck-bt";
    var no = document.createElement("button"); no.type = "button"; no.textContent = T.no;
    var si = document.createElement("button"); si.type = "button"; si.textContent = T.si;
    bt.appendChild(no); bt.appendChild(si);
    b.appendChild(p); b.appendChild(bt);
    document.body.appendChild(b);
    si.addEventListener("click", function () { guardar("si"); quitar(); cargarGA(); });
    no.addEventListener("click", function () {
      var antes = leer();
      guardar("no"); quitar(); borrarCookiesGA();
      if (antes === "si" || cargado) location.reload();   // detener la medición ya cargada
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-cookies]");
    if (!t) return;
    e.preventDefault(); mostrar();
  });

  function iniciar() {
    var v = leer();
    if (v === "si") cargarGA();
    else if (v !== "no") mostrar();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
  window.MCCookies = { abrir: mostrar };
})();
