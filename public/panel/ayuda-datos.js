/* Manual de uso del panel de Mesa Creativa.
   ⚠️ REGLA: cada vez que se añade o cambia algo del panel, se actualiza este archivo en la MISMA subida:
   1) la sección de esa pantalla (pasos y dudas), y 2) una entrada nueva ARRIBA en «novedades».
   Palabras sencillas, frases cortas, sin tecnicismos. Marcas que se sustituyen según el país:
   {cel} → móvil / celular · {Cel} → Móvil / Celular · {mon} → € / $ · {gestor} → gestor / contador
   Un paso o una duda con p:"ES" o p:"VE" solo se muestra en ese país. */
window.AYUDA = {
  novedades: [
    { fecha: "2026-12-24", ir: "catalogo", p: "VE", titulo: "Precios también en bolívares",
      texto: "En «Catálogo» puedes activar «Mostrar precios en bolívares». Tu web muestra debajo de cada precio en dólares su equivalente con la tasa BCV del día, y el total del pedido también sale en bolívares." },
    { fecha: "2026-12-14", ir: "ayuda", titulo: "Asistente más cómodo en el móvil",
      texto: "En el móvil, el chat del asistente deja ahora casi todo el espacio para leer las respuestas: las preguntas sugeridas van en una sola fila que se desliza con el dedo." },
    { fecha: "2026-12-11", ir: "ayuda", titulo: "Este manual de ayuda",
      texto: "Ahora tienes una guía con todo lo que puedes hacer en el panel. Toca «? Ayuda» en cualquier pantalla y te lleva directo a la explicación de esa pantalla." },
    { fecha: "2026-12-11", ir: "caja", titulo: "Cierre de caja",
      texto: "Apunta al cerrar lo que entró y lo que salió, y mira cuánto ganas hoy, esta semana, este mes y este año. Envíalo por WhatsApp o descárgalo en Excel." },
    { fecha: "2026-12-09", ir: "proveedores", titulo: "Tus proveedores",
      texto: "Guarda a tus proveedores, llámalos con un toque, marca lo que se está acabando y envíales el pedido por WhatsApp ya escrito." },
    { fecha: "2026-12-09", ir: "primeros", titulo: "Una sola clave para todo",
      texto: "Entras una vez y puedes pasar de una pantalla a otra sin volver a escribir tu correo y contraseña." }
  ],

  secciones: [
    { id: "primeros", icono: "👋", titulo: "Primeros pasos",
      para: "Cómo entrar a tu panel, moverte entre pantallas y tenerlo a mano en tu {cel}.",
      pasos: [
        "Abre la dirección de tu panel y escribe tu correo y tu contraseña. Toca «Entrar».",
        "Arriba tienes las pestañas: Catálogo, Pedidos, Reservas, Asistente IA, Resumen, Caja, Novedades, Proveedores y Ayuda. Toca una para cambiar de pantalla.",
        "No hace falta volver a entrar al cambiar de pestaña: tu sesión se mantiene.",
        "Si tienes más de un negocio, elige cuál quieres ver en la lista «Negocio».",
        "Para salir, toca «Salir» arriba a la derecha. Hazlo siempre si usas un {cel} o una computadora que no es tuya."
      ],
      dudas: [
        ["¿Cómo lo pongo como una app en mi {cel}?", "En Android, abre el panel en Chrome, toca los tres puntos ⋮ y elige «Añadir a pantalla de inicio». En iPhone, ábrelo en Safari, toca el botón Compartir (el cuadrado con la flecha) y elige «Añadir a pantalla de inicio». Te queda un icono como cualquier app."],
        ["Olvidé mi contraseña.", "Escríbenos por WhatsApp a Mesa Creativa y te ayudamos a crear una nueva."],
        ["Me dice «Tu sesión venció».", "Es normal pasado un tiempo. Vuelve a escribir tu correo y contraseña."],
        ["¿Quién ve estos datos?", "Solo tú y las personas a las que des acceso. Tus clientes solo ven tu web."],
        ["Tengo negocios en España y en Venezuela.", "El panel te muestra los negocios del país desde el que entraste. Para ver los del otro país, entra desde su web o escríbenos."]
      ] },

    { id: "catalogo", icono: "🍽️", titulo: "Catálogo (tu carta)",
      para: "Cambiar precios, fotos y platos de tu carta. Lo que cambies se ve en tu web al momento.",
      pasos: [
        "**Cambiar un precio:** toca el precio del plato, escribe el nuevo y toca fuera del recuadro. Verás «✅ Guardado».",
        "**Marcar un plato agotado:** toca «Disponible» y cambia a «Agotado». En tu web aparece como no disponible. Tócalo otra vez cuando vuelva a haber.",
        "**Destacar un plato:** toca «★ Recomendado». Sale resaltado en tu web.",
        "**Cambiar la foto o los textos:** toca «Editar». Elige «📷 Tomar foto con la cámara» o «🖼️ Elegir de la galería». Si no te gusta, toca «↺ Repetir la foto». Al terminar, toca «Guardar».",
        "**Añadir un plato nuevo:** toca «+ Nuevo producto», rellena nombre, descripción, precio y categoría, añade la foto y toca «Guardar».",
        "**Borrar un plato:** entra en «Editar» y toca «Borrar producto». Si solo se acabó por hoy, mejor márcalo como «Agotado».",
        { t: "**Mostrar los precios en bolívares:** marca la casilla «Mostrar precios en bolívares» arriba de tu carta. Tú sigues escribiendo los precios en dólares; la web calcula los bolívares con la tasa BCV del día y los redondea.", p: "VE" },
        "Toca «Ver mi web» para comprobar cómo queda."
      ],
      dudas: [
        ["¿Cómo pongo los textos en inglés?", "Si tu plan tiene carta en inglés, al editar un plato verás «Nombre en inglés 🇬🇧» y «Descripción en inglés 🇬🇧». Se muestran cuando el cliente toca EN."],
        ["Quiero una categoría nueva (por ejemplo «Postres»).", "Escríbenos y la creamos. Después ya puedes añadir platos en ella."],
        ["La foto sale de lado o muy grande.", "No te preocupes: el panel la ajusta sola al guardarla. Haz la foto con buena luz y el plato centrado."],
        { p: "VE", q: "¿De dónde sale la tasa de los bolívares?", a: "Es la tasa oficial del BCV. Se actualiza sola cada día y es la misma que usa tu cierre de caja. En tu web se muestra con su fecha. Si un día el BCV no publica, se usa la última tasa disponible." },
        ["No veo el cambio en mi web.", "Recarga la página de tu web (desliza hacia abajo o toca recargar)."]
      ] },

    { id: "pedidos", icono: "🛵", titulo: "Pedidos",
      para: "Ver los pedidos que hacen tus clientes en tu web y avisarles de cómo van.",
      pasos: [
        "Cuando un cliente hace un pedido en tu web, te llega por WhatsApp y aparece aquí con su total.",
        "Arriba puedes ver: «En curso» (los que faltan por entregar), «Hoy» o «Todos».",
        "Toca el botón del pedido para avanzar su estado: Nuevo → 👨‍🍳 Preparando → ✓ Listo → 📦 Entregado.",
        "Toca «WhatsApp» para escribir al cliente. El mensaje ya va escrito según el estado (por ejemplo, «tu pedido ya está listo»).",
        "Si no puedes atenderlo, toca «Cancelar». «🗑 Eliminar» lo borra de la lista."
      ],
      dudas: [
        ["¿El cliente paga en la web?", "No. El pedido llega con el total calculado y el pago lo acuerdas tú con el cliente, como siempre."],
        ["Un cliente me pidió por teléfono.", "Apúntalo como siempre. En esta pantalla aparecen los pedidos que llegan desde tu web."]
      ] },

    { id: "reservas", icono: "📅", titulo: "Reservas",
      para: "Ver, confirmar y apuntar las reservas de tus clientes.",
      pasos: [
        "Las reservas que hacen tus clientes en tu web te llegan por WhatsApp y aparecen aquí.",
        "Arriba puedes ver: «Próximas», «Hoy» o «Todas».",
        "Toca «✓ Confirmar» y después «WhatsApp» para avisar al cliente con el mensaje ya escrito.",
        "Si el cliente no puede venir, toca «Cancelar». Si cambia de idea, toca «Reactivar».",
        "**Reservas por teléfono o en persona:** toca «+ Añadir», escribe nombre, teléfono, fecha, hora y personas, y toca «Guardar reserva». Así lo tienes todo en un solo sitio."
      ],
      dudas: [
        ["¿Puedo verlas en mi calendario?", "Sí. En el WhatsApp de cada reserva hecha en tu web viene un enlace para guardarla en tu Google Calendar con las personas y los platos encargados."],
        ["¿Qué significa cada color?", "Amarillo: pendiente de confirmar. Verde: confirmada. Rojo y tachada: cancelada."]
      ] },

    { id: "asistente", icono: "🤖", titulo: "Asistente IA",
      para: "El asistente responde a tus clientes en tu web a cualquier hora. Ya conoce tu carta y tus precios; aquí le cuentas lo demás.",
      pasos: [
        "Activa o desactiva el asistente con «Asistente activo en mi web».",
        "En «Lo que sabe tu asistente», escribe como se lo explicarías a un empleado nuevo: horario, dirección, delivery, formas de pago, promociones, alérgenos…",
        "Si no sabes por dónde empezar, toca «Usar plantilla» y rellena los huecos.",
        "Toca «Guardar». Desde ese momento responde con esa información.",
        "En «Pruébalo», haz una pregunta como lo haría un cliente (por ejemplo, «¿abren el domingo?») y toca «Preguntar» para ver qué contesta."
      ],
      dudas: [
        ["Contestó algo que no es correcto.", "Añade o corrige esa información en el texto, guarda y vuelve a probar."],
        ["¿Puede hacer reservas o pedidos?", "No los hace él. Si lo escribes en su texto, le explica al cliente cómo hacerlos en tu web."],
        ["¿Responde en inglés?", "Sí: responde en el idioma en que le escriba el cliente."]
      ] },

    { id: "resumen", icono: "📈", titulo: "Resumen",
      para: "Lo que tu web hizo por tu negocio: visitas, preguntas al asistente, pedidos y reservas.",
      pasos: [
        "Elige el periodo: «7 días», «30 días» o «Este mes».",
        "Mira las cifras principales y el gráfico de «Visitas por día».",
        "En «Lo más pedido» verás tus platos estrella.",
        "Toca «Compartir resumen por WhatsApp» para mandárselo a tu socio o a tu equipo."
      ],
      dudas: [
        ["¿Esto es lo que vendí?", "No. Este resumen habla de tu web. Lo que vendiste y lo que ganaste está en la pestaña «Caja»."]
      ] },

    { id: "caja", icono: "💰", titulo: "Caja",
      para: "Apuntar cada día lo que entró y lo que salió, y saber cuánto ganas hoy, esta semana, este mes y este año.",
      pasos: [
        "**Al cerrar el local**, ve a «Cierre del día». La fecha de hoy ya está puesta.",
        { p: "VE", t: "**Revisa la tasa del día.** Ya viene la tasa oficial del BCV, que se actualiza sola cada día. Si cobras con otra tasa, cámbiala." },
        { p: "ES", t: "En «Lo que entró», escribe lo que cobraste en efectivo, con tarjeta, por Bizum y por otros medios. Deja en blanco lo que no uses." },
        { p: "VE", t: "En «Lo que entró», escribe lo que cobraste en efectivo en dólares, Zelle, punto de venta, pago móvil y efectivo en bolívares. Los bolívares se convierten solos a dólares con la tasa del día." },
        "En «Lo que salió», toca «+ Añadir gasto» por cada pago del día: escribe el concepto o el proveedor, el tipo de gasto y el importe.",
        "Mira el «Resultado del día» y toca «✓ Cerrar caja». Si aún no has terminado, toca «Guardar sin cerrar» y ciérrala más tarde.",
        "**Una sola vez:** abre «Gastos fijos del mes» y añade el alquiler, los sueldos, la luz… El panel los reparte por días para que la ganancia sea la real.",
        "Arriba, las cuatro tarjetas te dicen cuánto ganaste hoy, esta semana, este mes y este año, y si vendes más o menos que antes.",
        "**Para enviarlo:** elige el periodo y toca «📲 WhatsApp». El mensaje ya va escrito; tú eliges a quién se lo mandas.",
        "**Para tu {gestor}:** elige el periodo y toca «📊 Excel». Se descarga un archivo con el resumen, los días y cada movimiento."
      ],
      dudas: [
        ["Se me olvidó cerrar la caja ayer.", "Cambia la fecha en «Cierre del día» al día que quieras, escribe los importes y ciérrala. Puedes corregir cualquier día."],
        ["¿Qué diferencia hay entre «Resultado de caja» y «Ganancia real»?", "El resultado de caja es lo que entró menos lo que salió ese día. La ganancia real además descuenta la parte de tus gastos fijos (alquiler, sueldos…)."],
        ["Me equivoqué en un importe.", "Elige ese día, corrige el número y toca «✓ Guardar cambios». Los resúmenes se recalculan solos."],
        { p: "VE", q: "¿Qué pasa si el BCV no publica la tasa?", a: "Se usa la última tasa conocida y te lo indica debajo. Puedes escribirla tú a mano." },
        ["¿Esto sustituye a mi {gestor}?", "No. Es para que tú sepas cómo va tu negocio. El Excel te sirve para pasárselo y que tenga tus números ordenados."],
        ["¿Quién ve mis números?", "Solo tú. Ni tus clientes ni nadie de fuera puede verlos."]
      ] },

    { id: "hoy", icono: "📣", titulo: "Novedades del día",
      para: "Publicar en tu web las fotos y los platos del día. Aparece al instante.",
      pasos: [
        "En «Fotos del día», toca una foto para tomarla con la cámara o elegirla de la galería. Puedes poner hasta 3.",
        "Escribe las novedades (por ejemplo, «Hoy hay música en vivo a las 8»), el plato del día y el postre del día.",
        "Toca «Publicar en la web». Espera a ver «✅ Publicado» antes de cerrar la página.",
        "Toca «Ver cómo queda en la web» para comprobarlo."
      ],
      dudas: [
        ["¿Se borra al día siguiente?", "Se queda hasta que publiques algo nuevo. En la web se ve la fecha de publicación."],
        ["No quiero poner foto hoy.", "Toca «Quitar foto» y publica solo los textos."]
      ] },

    { id: "proveedores", icono: "🚚", titulo: "Proveedores",
      para: "Tener a mano a tus proveedores y pedirles lo que se está acabando con un toque.",
      pasos: [
        "Toca «+ Nuevo proveedor» y escribe la empresa, la persona de contacto, qué te vende, su teléfono y su WhatsApp. Toca «Guardar».",
        "Debajo de cada proveedor, añade lo que le compras (por ejemplo, «Cerveza, caja de 24») y toca «+ Añadir».",
        "Cuando algo se esté acabando, toca «✓ Hay» para cambiarlo a «⚠ Falta» y escribe la cantidad.",
        "Toca «🛒 Pedir lo que falta por WhatsApp». El pedido ya va escrito con todo lo que marcaste.",
        "Cuando lo hayas pedido, toca «✓ Ya lo pedí» y todo vuelve a «Hay».",
        "Usa «📞 Llamar» o «💬 WhatsApp» para hablar con él en cualquier momento. Con «Por pedir» ves solo los que tienen algo pendiente."
      ],
      dudas: [
        ["¿Se relaciona con la Caja?", "Sí: al apuntar un gasto en la Caja, puedes elegir el proveedor de tu lista y se guarda como gasto de proveedores."],
        ["¿El proveedor ve mi lista?", "No. Solo recibe el mensaje de WhatsApp que tú le envías."]
      ] }
  ]
};
