/* Añade a cada pantalla del panel: la pestaña «Ayuda» (con aviso «Nuevo» si hay mejoras sin ver)
   y un enlace «? Ayuda» junto a «Salir» que lleva a la explicación de esa pantalla.
   Necesita /panel/ayuda-datos.js cargado antes. */
(function () {
  "use strict";
  var A = window.AYUDA || { novedades: [] };
  var ult = A.novedades.length ? A.novedades[0].fecha : "";
  var visto = ""; try { visto = localStorage.getItem("mc_ayuda_visto") || ""; } catch (e) {}
  var hayNuevo = ult && ult > visto;
  var m = location.pathname.match(/admin-([a-z]+)/), id = m ? m[1] : "";
  if (id === "ayuda") return;

  var css = document.createElement("style");
  css.textContent = ".paneles a.ayuda-tab{border-style:dashed}.ayuda-nuevo{display:inline-block;margin-left:5px;padding:0 6px;border-radius:999px;background:#c9a227;color:#17140c;font-size:.68rem;font-weight:700;vertical-align:1px}" +
    ".top .ayuda-link{margin-left:auto;margin-right:14px;text-decoration:none;white-space:nowrap}.top .ayuda-link:hover{text-decoration:underline}";
  document.head.appendChild(css);

  function poner() {
    var nav = document.querySelector("nav.paneles");
    if (nav && !nav.querySelector(".ayuda-tab")) {
      var a = document.createElement("a");
      a.href = "/admin-ayuda.html"; a.className = "ayuda-tab";
      a.innerHTML = "❓ Ayuda" + (hayNuevo ? '<span class="ayuda-nuevo">Nuevo</span>' : "");
      nav.appendChild(a);
    }
    var out = document.getElementById("b-out");
    if (out && out.parentNode && !out.parentNode.querySelector(".ayuda-link")) {
      var l = document.createElement("a");
      l.href = "/admin-ayuda.html" + (id ? "#" + id : ""); l.className = "link ayuda-link";
      l.textContent = "? Ayuda"; l.setAttribute("aria-label", "Ayuda de esta pantalla");
      out.parentNode.insertBefore(l, out);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
})();
