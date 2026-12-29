# Registro de cambios de mesacreativaccs.com

Lista de lo que vamos cambiando en la web, del más nuevo al más antiguo.
Cada línea dice qué se hizo, qué archivos tocó y su **código de cambio** (commit).

## Si algo deja de funcionar

**Lo más fácil:** dile a Claude «revierte el cambio de …» (por ejemplo, «el de los bolívares»).
Con el código de esta lista sabe exactamente qué deshacer.

**Hacerlo tú en GitHub:**
1. Abre `https://github.com/mesacreativa3-hub/demo-servicios-web-y-apps/commit/CÓDIGO` (cambia CÓDIGO por el de la lista). Verás en rojo lo que se quitó y en verde lo que se añadió.
2. Para recuperar un archivo como estaba antes, toca los tres puntos «…» del archivo › «View file» y, arriba a la izquierda, cambia al cambio anterior. Copia el contenido y pégalo en el editor del archivo actual.
3. También tienes copia de los archivos de antes en tu ordenador: `E:\CLAUDE APP Y LANDING\LANDING PAGE MESA CREATIVA\Demo servicios WEB y Apps\Respaldos` (un .zip por cambio, con la fecha en el nombre).

Los cambios en la base de datos (Supabase) se apuntan aquí también, con el archivo de `docs/supabase` que los explica.

---

## 29 de diciembre de 2026

- **Traducción al inglés de los avisos para el dueño en las tres demos** (`demo-es.html`, `demo-premium.html`, `demo-pro.html`): las claves del diccionario no llevaban `?pais=ES` / `?pais=VE` en el enlace y por eso «¿Eres el dueño?…» de Carta y de Novedades salía en español con `?lang=en`. Ahora coinciden y el enlace traducido conserva el país (`40f410b`). Respaldo: `2026-12-29 traduccion avisos dueno demos.zip`.
- **Novedades del día en la demo de Venezuela** (Casa Araguaney, `public/demo-pro.html`, `#hoy`): nueva sección igual a la de La Encina, que lee la fila `demo` de la tabla `hoy` (la que edita el panel de Novedades); enlace «Hoy» en el menú, aviso para el dueño con `?pais=VE` y textos en inglés (`a842470`).
- **Las 9 animaciones en las presentaciones de Enrique (`/presentacion/`, `5951099`) y Alexander (`/presentacion/alexander/`, `bd135fe`)**: pedido, catálogo, foto, asistente IA, reservas con Google Calendar, caja, resumen, novedades y proveedores, idénticas a las de Aníbal; solo cambian el nombre y el teléfono de cada representante. Respaldo de los tres archivos: `2026-12-29 novedades demo venezuela y animaciones enrique alexander.zip`.
- **Animaciones de Resumen y Novedades en la presentación de Aníbal** (`#anim-resumen`, `#anim-novedades`), 12 s cada una. Resumen: las 6 cifras de los últimos 30 días, las visitas por día, lo más pedido y «Compartir resumen por WhatsApp» con el mismo texto que envía el panel. Novedades: foto del plato con la cámara, novedades, plato y postre del día, «Publicar en la web» y cómo se ve en la web. En la sección «Pequeñas herramientas» las tres animaciones (Resumen, Novedades, Proveedores) quedan en fila bajo su tarjeta en ordenador, en 2 + 1 en tableta y una debajo de otra en móvil. Arreglo: la foto de `#anim-foto` tiene altura máxima para que el botón «Guardar» no se corte en ordenador. Archivo: `public/presentacion/anibal/index.html` (`997f895`). Respaldo: `2026-12-29 animaciones resumen novedades anibal.zip`.
- **Platos en la animación de reservas** (presentación de Aníbal, `#anim-reservas`): el cliente escribe en «Comentario (opcional)» los platos que quieren comer («2 cachapas con queso de mano y tequeños para compartir»); ese comentario aparece en el WhatsApp de la reserva y resaltado en la descripción del evento de Google Calendar, igual que en la web real. Nombre y teléfono pasan a una fila para que quepa. Archivo: `public/presentacion/anibal/index.html` (`e5e16ce`). Respaldo: `2026-12-29 animacion reservas platos anibal.zip`.
- **Animación de reservas con Google Calendar** (presentación de Aníbal, `#anim-reservas`, ahora 15 s y 5 pasos): tras reservar en la web, al restaurante le llega el WhatsApp con la reserva y el enlace «📅 Agendar en Google Calendar»; con un toque queda el evento «Reserva: Carlos Pérez (4 pers.)» de 20:00 a 22:00; después se confirma en el panel y sale el WhatsApp de confirmación al cliente. «+ Añadir» queda como nota en el paso del panel. Archivo: `public/presentacion/anibal/index.html` (`6a1fbac`). Respaldo: `2026-12-29 animacion reservas calendario anibal.zip`.
- **Animaciones de reservas, caja y proveedores en la presentación de Aníbal** (`#anim-reservas`, `#anim-caja`, `#anim-proveedores`), 12 s en bucle cada una y con los textos reales del panel. Reservas: el cliente reserva en la web, llega como pendiente, se confirma con un toque, sale el WhatsApp de confirmación y se apunta una reserva por teléfono con «+ Añadir». Caja: se apunta lo que entró (dólares, Zelle y pago móvil pasado a dólares con la tasa del día), un gasto, se cierra con resultado +$195, se ven hoy, semana, mes y año y se envía por WhatsApp al socio. Proveedores: se marca lo que falta, «Pedir lo que falta por WhatsApp», mensaje con cantidades y «Ya lo pedí». Archivo: `public/presentacion/anibal/index.html` (`1bd45db`). Respaldo: `2026-12-29 animaciones reservas caja proveedores anibal.zip`.
- **Cuarta animación (asistente IA) en la presentación de Aníbal** (`#anim-asistente`, en «Un empleado que responde las 24 horas»), 12 s en bucle: el dueño escribe en «Mi asistente IA» el delivery y las formas de pago y guarda; un cliente pregunta «¿Tienen delivery?», el asistente responde con esos datos (con 🔊) y el cliente sigue por WhatsApp con «Tengo una consulta: ¿Tienen delivery?». El arranque de todas las animaciones espera a que cargue la página. Archivo: `public/presentacion/anibal/index.html` (`30e114e`). Respaldo: `2026-12-29 animacion asistente anibal.zip`.
- **Enlaces directos a cada animación** en la presentación de Aníbal: `#anim-pedido`, `#anim-catalogo` y `#anim-foto` (bajan justo a la animación, sin taparla la barra de arriba). Archivo: `public/presentacion/anibal/index.html` (`2f657e4`). Respaldo: `2026-12-29 anclas animaciones anibal.zip`.
- **Tercera animación (foto del plato) en la presentación de Aníbal:** en el catálogo, bajo los pasos, 11 s en bucle: tocas la foto del producto, eliges «📷 Tomar foto con la cámara», haces la foto, el panel la prepara y la ajusta, guardas («✅ Guardado») y la carta ya la muestra. Archivo: `public/presentacion/anibal/index.html` (`8fa67ae`). Respaldo: `2026-12-29 animacion foto anibal.zip`.
- **Segunda animación (catálogo) en la presentación de Aníbal:** en «Cambia un precio en 5 segundos», 11 s en bucle: cambias el precio en el panel y sale «✅ Guardado», la carta lo muestra al momento con los bolívares, lo marcas «Agotado» y sale de la carta. Archivo: `public/presentacion/anibal/index.html` (`3fe7dee`). Respaldo: `2026-12-29 animacion catalogo anibal.zip`.
- **Asistente en el móvil: el panel se coloca encima del teclado** y se encoge para que siempre se vea la caja de escribir; en el móvil ya no abre el teclado solo al abrir el chat, así se ven el saludo y las preguntas sugeridas. Afecta a todas las páginas con asistente. Archivo: `public/asistente/asistente.js` (`70c896b`). Respaldo: `2026-12-29 asistente teclado movil.zip`.
- **Primera animación explicativa (el pedido) en la presentación de Aníbal, como prueba:** 11 s en bucle, en «🛵 Pedidos»: el cliente añade un plato, la bolsa «Tu restaurante» aparece en «Ver pedido», envía el pedido, llega por WhatsApp con el total y queda en el panel pasando a «Preparando». Solo se mueve a la vista; fija si se piden menos animaciones. Archivo: `public/presentacion/anibal/index.html` (`cfa7582`, corregida con la bolsa en `6707bb2`). Respaldos: `2026-12-29 animacion pedido anibal.zip` y `2026-12-29 animacion pedido bolsa anibal.zip`.
- **Extra opcional «Pedidos desde la mesa con QR» en el plan Web Pro:** Venezuela desde +$150 (hasta 15 mesas, +$5 por mesa) · +$10/mes; España desde +390 € (hasta 15 mesas, +10 € por mesa) · +19 €/mes; plazo según el número de mesas. Aparece en la tarjeta Web Pro de las dos landings (y en el detalle de España) y en las tres presentaciones. Archivos: `public/index.html`, `public/mesa-creativa.html`, `public/es.html` (`c95e75b`), `public/presentacion/index.html` (`0510263`), `public/presentacion/anibal/index.html` (`0a15e02`), `public/presentacion/alexander/index.html` (`b4b59d9`). Respaldo: `2026-12-29 pedidos en mesa QR.zip`.
- **Mano con el móvil y el QR en la carta de las tres demos** (solo en pantallas de 1020 px o más): el móvil muestra la carta del propio restaurante y el QR abre esa demo en el teléfono. Archivos: `public/demo-pro.html`, `public/demo-es.html`, `public/demo-premium.html` (`c95e75b`) e imágenes nuevas `public/media/mano-qr-araguaney-180/360.webp` y `mano-qr-encina-180/360.webp` (`8208fbd`). Respaldo: `2026-12-29 mano QR demos.zip`.
- **Pedido de prueba al WhatsApp propio** en las tres demos: tras simular el pedido, el visitante puede escribir su número y recibir la orden completa en su WhatsApp, como le llegaría al restaurante (no se guarda nada ni le llega a nadie más). El mensaje en pantalla se ve como burbuja de WhatsApp. Las tres presentaciones lo anuncian en «Míralo funcionando». Archivos: `public/demo-pro.html`, `public/demo-es.html`, `public/demo-premium.html` (`6714785`), `public/demo/demo-comun.js` (`16fe21f`), `public/presentacion/index.html` (`8f6d815`), `public/presentacion/anibal/index.html` (`81b1561`), `public/presentacion/alexander/index.html` (`eca43bd`). Respaldo: `2026-12-29 pedido whatsapp propio.zip`.
- **Bolsa con el nombre del restaurante en el botón «Ver pedido»** de las tres demos (Casa Araguaney, La Encina y La Encina Premium): nombre en dos líneas, número de platos en la esquina y un pequeño salto al añadir un plato. En el móvil, mientras hay pedido, «Pregúntale a la IA» se reduce al robot para que no choquen. Archivos: `public/demo-pro.html`, `public/demo-es.html`, `public/demo-premium.html`. Código: `3fa2c09`. Respaldo: `2026-12-29 bolsa pedido demos.zip`.

## 24 de diciembre de 2026

- **Descripción más corta en la landing de España** (147 caracteres), para que Google no corte «Desde 290 € + IVA». También cambia la que se ve al compartir el enlace. Archivo: `public/es.html`. Código: `491cf4a`. Respaldo: `2026-12-24 descripcion espana.zip`.
- **Limpieza de código tras la auditoría:** quitadas unas 150 reglas de estilo que no usaba ninguna página (unos 13 KB menos), sin cambios visibles. En las tres demos, la letra de los títulos ya no hace «saltar» la portada al cargar y las fotos de los platos llevan su tamaño. Archivos: `public/index.html`, `public/mesa-creativa.html`, `public/es.html`, `public/demo-pro.html`, `public/demo-es.html`, `public/demo-premium.html`, `public/cookies.html`, `public/privacidad.html`. Código: `4fcb5d6`. Respaldo: `2026-12-24 limpieza codigo.zip`.
- **Favicon nuevo y cabecera «MC + Mesa Creativa»** en las landings de Venezuela y España: favicon oscuro con las letras M y C más grandes, y en la cabecera el icono junto al nombre. Las presentaciones usan un favicon dorado propio (`favicon-guia.png`) para distinguirlas. Archivos: `public/favicon.png`, `public/favicon-guia.png` (nuevo), `public/index.html`, `public/mesa-creativa.html`, `public/es.html`, `public/presentacion/index.html`, `public/presentacion/anibal/index.html`, `public/presentacion/alexander/index.html`. Códigos: `e9a6ac5`, `86dc125`, `b692566`, `4138a86`. Respaldo: `2026-12-24 favicon y cabecera.zip`.
- **Símbolo de moneda en el precio del Catálogo** (panel): «$» delante del número en Venezuela y «€» detrás en España. El dueño sigue escribiendo solo el número. Archivo: `public/admin-catalogo.html`. Código: `01fa10e`. Respaldo: `2026-12-24 simbolo moneda catalogo.zip`.
- **Cada panel muestra solo los negocios de su país.** Si entras desde una web o demo de Venezuela no ves los de España, y al revés. Los enlaces de las demos y de las landings llevan `?pais=VE` o `?pais=ES`.
  Archivos: `public/panel/panel.js`, `public/admin-catalogo.html`, `public/admin-reservas.html`, `public/admin-hoy.html`, `public/demo-pro.html`, `public/demo-es.html`, `public/demo-premium.html`, `public/index.html`, `public/mesa-creativa.html`, `public/es.html`, `public/panel/ayuda-datos.js` (una duda nueva en «Primeros pasos»). Códigos: `ff1a44e`, `a6239e2`. Respaldo: `2026-12-24 panel por pais.zip`.
- **Subtítulo «Así funciona tu aplicación web» en la cabecera** de las tres presentaciones. Códigos: `e6a96be`, `2acd44e`, `7ef2594`.
- **Precios en bolívares en las presentaciones** (paso 5 del catálogo y tarjeta de Casa Araguaney). Códigos: `b165c92`, `aae6db3`, `7aa63a3`.
- **Casilla de bolívares debajo del selector de negocio** en el panel de Catálogo. Código: `948471b`.
- **Precios en bolívares con la tasa BCV del día** en la demo de Casa Araguaney, casilla en el panel y ayuda. Códigos: `4eaa33e`, `55fe7f7`, `1a8f09d`.
  Base de datos: columna `precio_bs` en `negocios` y funciones `tasa_publica` y `guardar_precio_bs` (explicado en `docs/supabase/precio-bs.sql`). Para desactivarlo sin tocar código basta con desmarcar la casilla en el panel.
- **Sección «Míralo funcionando»** con la demo de Casa Araguaney en las tres presentaciones. Código: `f6469d8`.
- **Apellidos de Aníbal Sánchez y Alexander Ojeda** en sus presentaciones. Código: `1759bd0`.
- **Apellido de Enrique Guerra** en su presentación. Código: `9cb9966`.
- **Presentaciones de Aníbal y Alexander** y nuevo botón de WhatsApp con el nombre debajo. Código: `31195f1`.

## 24 dic 2026 · Mejoras de Lighthouse en la página de Venezuela
- El enlace `/#paquetes` ya llega a «Planes» sin salto de diseño (las «Novedades del día» se cargan al abrir y el deslizamiento suave se activa después; se precarga la fuente Manrope).
- Platos de la carta en WebP y foto de la veterinaria en versión ligera (`media/vet-avila-460.webp`).
- Accesibilidad 100: contraste en las maquetas de móvil y en «(opcional)», orden de títulos y etiqueta `<main>`.
- Código: `5b55f4d`. Respaldo de la versión anterior: `Respaldos/2026-12-24-lighthouse-anterior.zip`.

## 24 dic 2026 · Contacto en España y logos
- En `/es`, debajo del botón «Hablemos por WhatsApp», el correo y el teléfono.
- Logo de la cabecera en versión pequeña (`media/mc-96.webp`) en las landings y las presentaciones.
- El logo del pie de las landings y el de privacidad y cookies pasa a ser «MC + Mesa Creativa», que se lee bien.
- Código: `6767828`. Respaldo de la versión anterior: `Respaldos/2026-12-24 contacto y logos - anterior.zip`.

## 24 dic 2026 · Todas las páginas con las mismas reglas
- Añadida la etiqueta `<main>` en `/es` y en las 9 páginas de administración. Sin cambios visuales.
- Presentaciones con un solo título principal; nombres de botones (mapa, asistente de IA y WhatsApp) iguales al texto visible; la galería de la demo premium ya no repite las descripciones.
- Nuevo `docs/revisar-paginas.py`: comprueba las reglas comunes en todas las páginas antes de cada subida.
- Código: `7256030`. Respaldo de la versión anterior: `Respaldos/2026-12-24 main en todas - anterior.zip`.

## 24 dic 2026 · Nombre en los campos de formulario
- Añadido `name` al campo de pregunta del asistente de IA y a los campos de Cierre de caja, Proveedores y Catálogo que no tenían ni `id` ni `name` (aviso de Chrome). Sin cambios visuales.
- Código: `4b76559`. Respaldo de la versión anterior: `Respaldos/2026-12-24 nombres de campos - anterior.zip`.

## 24 dic 2026 · Símbolo € en los gastos de Cierre de caja
- El símbolo «€» ya no se monta sobre el importe de cada gasto.
- Código: `c8a4f80`. Respaldo de la versión anterior: `Respaldos/2026-12-24 euro en gastos - anterior.zip`.

## 24 dic 2026 · Reservas del panel, accesibilidad y avisos
- **Fallo corregido:** al añadir una reserva desde el panel salía «Unexpected end of JSON input» aunque la reserva sí se guardaba.
- Si se corta la conexión, los paneles avisan en español.
- En Catálogo, las fotos se cargan al llegar a ellas. El teléfono de ejemplo de Reservas cambia según el país.
- Filtros de los paneles sin el error de accesibilidad y nuevo `favicon.ico` (quita un error 404).
- `docs/revisar-paginas.py` comprueba también el icono y los filtros.
- Código: `cb3bcaf`. Respaldo de la versión anterior: `Respaldos/2026-12-24 reservas y paneles - anterior.zip`.

## 24 dic 2026 · Píldora vacía en Casa Araguaney
- En el menú de `/demo-pro` ya no aparece una píldora vacía cuando no hay tasa BCV que mostrar.
- Código: `229acba`. Respaldo de la versión anterior: `Respaldos/2026-12-24 pildora bcv - anterior.zip`.

## 24 dic 2026 · Presentaciones de los representantes
- Enlaces a «Privacidad» y «Cookies» al final de las tres presentaciones.
- En tableta, las nueve pestañas del panel salen en tres columnas.
- `docs/revisar-paginas.py` avisa si una presentación difiere de las demás en algo que no sean los datos del representante.
- Código del commit: pendiente de anotar tras la subida. Respaldo de la versión anterior: `Respaldos/2026-12-24 presentaciones - anterior.zip`.
