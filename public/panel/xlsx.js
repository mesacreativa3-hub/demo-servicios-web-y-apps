/* Generador mínimo de archivos Excel (.xlsx) en el navegador, sin librerías externas.
   Uso: XLSX.descargar("archivo.xlsx", [{nombre:"Hoja", anchos:[12,20], filas:[[celda,…],…]}, …])
   Celda: texto, número, null, o {v:valor, t:"fecha"|"dinero"|"titulo"|"cabecera"|"total"}.
   Las fechas se pasan como "AAAA-MM-DD" con t:"fecha". */
(function () {
  "use strict";
  var CRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  var enc = new TextEncoder();
  function u16(a, v) { a.push(v & 255, (v >>> 8) & 255); }
  function u32(a, v) { a.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255); }

  function zip(files) {                                  // ZIP sin compresión (método «stored»)
    var partes = [], central = [], off = 0, d = new Date();
    var hora = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    var dia = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var nom = enc.encode(f.nombre), dat = enc.encode(f.texto), c = crc32(dat), h = [];
      u32(h, 0x04034b50); u16(h, 20); u16(h, 0x0800); u16(h, 0); u16(h, hora); u16(h, dia);
      u32(h, c); u32(h, dat.length); u32(h, dat.length); u16(h, nom.length); u16(h, 0);
      partes.push(new Uint8Array(h), nom, dat);
      var e = [];
      u32(e, 0x02014b50); u16(e, 20); u16(e, 20); u16(e, 0x0800); u16(e, 0); u16(e, hora); u16(e, dia);
      u32(e, c); u32(e, dat.length); u32(e, dat.length); u16(e, nom.length); u16(e, 0); u16(e, 0); u16(e, 0); u16(e, 0); u32(e, 0); u32(e, off);
      central.push(new Uint8Array(e), nom);
      off += h.length + nom.length + dat.length;
    });
    var tam = central.reduce(function (s, x) { return s + x.length; }, 0), fin = [];
    u32(fin, 0x06054b50); u16(fin, 0); u16(fin, 0); u16(fin, files.length); u16(fin, files.length); u32(fin, tam); u32(fin, off); u16(fin, 0);
    return new Blob(partes.concat(central, [new Uint8Array(fin)]), { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  function x(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ""); }
  function col(i) { var s = ""; i++; while (i) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; } return s; }
  function serial(iso) { var p = iso.split("-"); return (Date.UTC(+p[0], +p[1] - 1, +p[2]) - Date.UTC(1899, 11, 30)) / 86400000; }
  // Estilos: 0 normal · 1 cabecera · 2 dinero · 3 fecha · 4 título · 5 total (dinero en negrita) · 6 texto en negrita
  var EST = { cabecera: 1, dinero: 2, fecha: 3, titulo: 4, total: 5, negrita: 6 };

  function hoja(h) {
    var filas = h.filas.map(function (fila, r) {
      return '<row r="' + (r + 1) + '">' + fila.map(function (c, i) {
        if (c == null || c === "") return "";
        var o = (typeof c === "object") ? c : { v: c }, ref = col(i) + (r + 1), s = EST[o.t] || 0;
        if (o.t === "fecha" && /^\d{4}-\d{2}-\d{2}$/.test(o.v)) return '<c r="' + ref + '" s="3"><v>' + serial(o.v) + "</v></c>";
        if (typeof o.v === "number" && isFinite(o.v)) return '<c r="' + ref + '"' + (s ? ' s="' + s + '"' : "") + "><v>" + o.v + "</v></c>";
        return '<c r="' + ref + '" t="inlineStr"' + (s ? ' s="' + s + '"' : "") + '><is><t xml:space="preserve">' + x(o.v) + "</t></is></c>";
      }).join("") + "</row>";
    }).join("");
    var anchos = (h.anchos || []).map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join("");
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      (h.fijarFila ? '<sheetViews><sheetView workbookViewId="0"><pane ySplit="' + h.fijarFila + '" topLeftCell="A' + (h.fijarFila + 1) + '" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' : "") +
      (anchos ? "<cols>" + anchos + "</cols>" : "") + "<sheetData>" + filas + "</sheetData></worksheet>";
  }

  function libro(hojas) {
    var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      hojas.map(function (h, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join("") + "</Types>";
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
    var wb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
      hojas.map(function (h, i) { return '<sheet name="' + x(h.nombre.slice(0, 31)) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join("") + "</sheets></workbook>";
    var wbr = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      hojas.map(function (h, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join("") +
      '<Relationship Id="rId' + (hojas.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
    var st = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.00"/><numFmt numFmtId="165" formatCode="dd/mm/yyyy"/></numFmts>' +
      '<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font></fonts>' +
      '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF3E7C3"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
      '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
      '<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
      '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
      '<xf numFmtId="164" fontId="1" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>' +
      '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    var files = [{ nombre: "[Content_Types].xml", texto: ct }, { nombre: "_rels/.rels", texto: rels }, { nombre: "xl/workbook.xml", texto: wb },
      { nombre: "xl/_rels/workbook.xml.rels", texto: wbr }, { nombre: "xl/styles.xml", texto: st }];
    hojas.forEach(function (h, i) { files.push({ nombre: "xl/worksheets/sheet" + (i + 1) + ".xml", texto: hoja(h) }); });
    return zip(files);
  }

  window.XLSX = {
    libro: libro,
    descargar: function (nombre, hojas) {
      var url = URL.createObjectURL(libro(hojas)), a = document.createElement("a");
      a.href = url; a.download = nombre; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
    }
  };
})();
