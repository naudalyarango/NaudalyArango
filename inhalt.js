/* =====================================================================
   inhalt.js — el ÚNICO archivo con todo lo que depende de tus datos.
   ("inhalt" significa "contenido" en alemán; el nombre se queda así
   porque index.html y app.js lo cargan con ese nombre.)

   Cómo usarlo:
   1. Pon los interruptores de "interruptores" en true o false.
   2. Cambia los textos de los bloques de abajo.
   3. Recarga la página. No hay build ni hay que reiniciar nada.

   "SUPUESTO"  = algo que la página afirma sin que tú lo hayas confirmado.
                 Revísalo y corrígelo si no es cierto.
   "PENDIENTE" = falta un dato tuyo. El interruptor correspondiente debe
                 seguir en false hasta que lo completes.
   La lista completa está en LEEME.md.

   Lo que NO está aquí, sino fijo en index.html: las cinco frases de la
   bitácora, las tarjetas con cifras y sus fuentes, los títulos de las
   secciones y la segunda versión de la primera pantalla (pase de abordar).
   ===================================================================== */

window.INHALT = {

  /* ---------- Marca --------------------------------------------------- */
  marca: {
    nombre: "Naudaly Arango",
    /* PENDIENTE: usar "Psicología" en el nombre de la oferta supone título
       y tarjeta profesional. Si aún no tienes la tarjeta, cambia este texto.
       Aparece en el título de la página, en el encabezado y sobre la frase
       principal. */
    descripcion: "Psicología para quienes vuelan",
    linea: "Psicología • Aviación"          // tal como está en tu bio de Instagram
  },

  /* ---------- Contacto ------------------------------------------------ */
  contacto: {
    instagramUsuario: "nanysarango",
    instagramEnlace: "https://ig.me/m/nanysarango",
    perfilInstagram: "https://www.instagram.com/nanysarango/",
    /* SUPUESTO: añade el mensaje ya escrito al enlace de Instagram como
       ?text=. Meta no lo documenta: puede funcionar o ignorarse. Por eso el
       mensaje siempre se copia además al portapapeles. Pruébalo en un
       celular real; si molesta, ponlo en false. */
    instagramConTexto: true,
    /* PENDIENTE: número de WhatsApp con indicativo del país, por ejemplo
       "573001234567". Apenas haya un número aquí, todos los botones y el
       check-in llevan a WhatsApp (con el mensaje ya escrito) en vez de
       Instagram. */
    whatsapp: "",
    mensajeInicial: "Hola Naudaly, vengo de tu página. Me gustaría tener una primera conversación contigo."
  },

  /* ---------- Interruptores ------------------------------------------- */
  interruptores: {
    /* Estilo de toda la página:
       "1" = crema, dorado y letra con serifa (styles.css)
       "2" = azul cielo, coral y letra gruesa (estilo2.css)
       "3" = colores como el 1 (crema, dorado, azul noche), pero con otra
             letra, alineado a la izquierda y un avión en el cielo (estilo3.css)
       Para comparar sin cambiar nada: ?estilo=1, ?estilo=2 o ?estilo=3
       al final de la dirección. */
    estilo: "1",

    /* Primera pantalla: "ventana" (ventanilla de cabina) o "pase"
       (pase de abordar). Para comparar: ?hero=pase en la dirección. */
    heroVariante: "ventana",

    /* PENDIENTE: título + tarjeta profesional. Activa la línea debajo de tu
       nombre Y la tarjeta con la cifra sobre depresión en pilotos. */
    tituloConfirmado: false,
    experienciaAviacion: false,   // PENDIENTE: ¿trabajas o trabajaste en aviación?
    independiente: false,         // PENDIENTE: "no trabajo para ninguna aerolínea ni autoridad"
    precios: false,               // PENDIENTE: tarifas
    testimonios: false,           // PENDIENTE: testimonios reales con permiso
    avisoLegal: false,            // PENDIENTE: aviso de tratamiento de datos (Ley 1581)
    ciencia: true,                // sección con cifras y sus fuentes
    paraQuien: true,              // sección "Para quién es y para quién no"
    lineaCrisis: true             // aviso con líneas de emergencia (SUPUESTO: visitantes en Colombia)
  },

  /* ---------- Botones -------------------------------------------------- */
  botones: {
    /* A dónde llevan los botones principales:
       "directo" = un toque y se abre el chat (Instagram o WhatsApp).
       "checkin" = primero las tres preguntas del final de la página.
       El check-in se queda en los dos casos, como ayuda para quien no sabe
       qué escribir. */
    destino: "directo",
    /* Enlace pequeño debajo del botón de la primera pantalla (solo con "directo") */
    ayuda: "¿No sabes qué escribir? Te ayudo en tres toques",
    principal: "Quiero mi primera conversación",
    /* SUPUESTO: la primera conversación es gratis */
    nota: "Sin costo y sin compromiso."
  },

  /* ---------- Primera pantalla ---------------------------------------- */
  hero: {
    /* SUPUESTO: atiendes a cabina de pasajeros, cabina de mando y demás roles a bordo */
    bajada: "Un espacio para tripulantes de cabina, pilotos y quien vive entre vuelos. Para hablar de lo que no cabe en el briefing.",
    /* SUPUESTO: gratis y en línea. Va justo debajo del botón; la página
       añade el canal ("Me escribes por Instagram." o WhatsApp). */
    nota: "Sin costo y en línea.",
    /* SUPUESTO: unos 20 minutos */
    sellos: [
      "Unos 20 minutos",
      "Tú decides qué cuentas",
      "Sin compromiso"
    ]
  },

  /* ---------- Cómo es una conversación contigo ------------------------ */
  conversacion: [
    { icono: "sonrisa", titulo: "Sin sonrisa obligatoria",
      texto: "No tienes que estar bien, ni amable, ni fuerte. Llega como estés." },
    { icono: "corazon", titulo: "Sin juicio",
      texto: "Nada de lo que cuentes te hace menos profesional. Solo demuestra que eres una persona." },
    /* SUPUESTO: horarios flexibles, también a horas poco comunes */
    { icono: "reloj", titulo: "A tu horario, no al mío",
      texto: "Nos acomodamos a tu programación: entre vuelos, en una pernocta o en tu día libre." },
    { icono: "candado", titulo: "Tú llevas el control",
      texto: "Tú decides qué cuentas, cuánto y hasta dónde. Nadie te va a apurar." }
  ],

  /* ---------- Sobre ti -------------------------------------------------- */
  sobreMi: {
    foto: "img/naudaly-retrato.jpg",   // PENDIENTE: es un recorte de Instagram, cámbialo por la foto original
    saludo: "Soy Naudaly Arango",
    /* Solo lo que se ve en tu Instagram: bio "Psicología • Aviación" y que
       explicas psicología en reels. Aquí van tus estudios, certificados y
       por qué elegirte a ti. */
    parrafos: [
      "Soy psicóloga, apasionada por comprender el comportamiento humano, las emociones y los procesos que nos permiten adaptarnos y transformarnos.",
      "He encontrado en la aviación un campo fascinante para conectar la psicología con el factor humano, especialmente en el bienestar emocional, la gestión de la fatiga, la adaptación a las exigencias del entorno aeronáutico y la salud mental de quienes hacen posible cada vuelo.",
      "Mi propósito es acercar la psicología al mundo de la aviación, promoviendo una cultura de bienestar, autocuidado y conciencia emocional, donde cuidar de las personas también sea parte fundamental de la seguridad aérea.",
      "Creo en una psicología cercana, humana y consciente, que permita comprendernos mejor para vivir, trabajar y volar con mayor bienestar."
    ],
    /* Aparece solo con tituloConfirmado: true. PENDIENTE: tu número real */
    titulo: "Psicóloga · Tarjeta profesional N.º 000000",
    /* Aparece solo con experienciaAviacion: true. PENDIENTE: escríbelo con tu historia real */
    experiencia: "Conozco tu mundo desde adentro: sé lo que es un turno que empieza a las 3 a. m. y una maleta que nunca se termina de desempacar."
  },

  /* ---------- Para quién es y para quién no --------------------------- */
  paraQuien: {
    /* SUPUESTO: a quién atiendes */
    si: [
      "Vuelas: en cabina de pasajeros, en cabina de mando o en otro rol a bordo.",
      "Algo te pesa, aunque todavía no sepas ponerle nombre.",
      "Prefieres empezar con una conversación corta antes de decidir cualquier otra cosa."
    ],
    /* SUPUESTO: las líneas de emergencia y que no expides certificados */
    no: [
      "Estás en una emergencia o en riesgo ahora mismo. Para eso están la Línea 123 y la Línea 106.",
      "Necesitas un certificado médico aeronáutico o una evaluación para tu aerolínea."
    ],
    cierre: "¿No sabes si es para ti? Eso también se resuelve en la primera conversación."
  },

  /* ---------- Cómo funciona -------------------------------------------- */
  pasos: [
    { titulo: "Me escribes",
      texto: "Con un “hola” basta. Y si no sabes qué decir, respondes tres preguntas y la página arma el mensaje por ti." },
    /* SUPUESTO: gratis, en línea, unos 20 minutos */
    { titulo: "Primera conversación",
      texto: "Unos 20 minutos, en línea y sin costo. Me cuentas qué estás viviendo y vemos si te puedo acompañar." },
    /* SUPUESTO: después hay sesiones pagas */
    { titulo: "Decides cómo seguir",
      texto: "Si te sirve, acordamos cómo seguir, a tu ritmo. Si no, no pasa nada: no quedas con ningún compromiso." }
  ],

  /* ---------- Check-in: tres preguntas que arman el mensaje ------------
     "texto" es lo que ve el visitante, "frase" es lo que va en el mensaje.
     "frase" vacía = esa respuesta no entra en el mensaje.
     SUPUESTO: las palabras de tripulación (programación, pernocta) y que
     los horarios son un deseo, no una promesa. */
  checkin: {
    saludo: "Hola Naudaly, vengo de tu página.",
    cierre: "Me gustaría tener una primera conversación contigo.",
    privacidad: "Tus respuestas no se guardan ni se envían a ningún lado: solo arman tu mensaje.",
    rol: {
      pregunta: "Primero, ¿quién eres a bordo?",
      opciones: [
        { texto: "Tripulante de cabina", frase: "Soy tripulante de cabina." },
        { texto: "Piloto", frase: "Soy piloto." },
        { texto: "Otro rol en aviación", frase: "Trabajo en aviación." },
        { texto: "Prefiero no decirlo", frase: "" }
      ]
    },
    peso: {
      pregunta: "¿Qué te pesa hoy?",
      ayuda: "Marca todo lo que aplique. No es un diagnóstico: es un punto de partida.",
      introduccion: "Hoy me pesa:",
      opciones: [
        { texto: "Duermo cuando puedo, no cuando lo necesito.", frase: "el sueño" },
        { texto: "Aterrizo, pero mi cabeza sigue en el aire.", frase: "que no logro desconectarme" },
        { texto: "Sonrío en cabina aunque por dentro no pueda más.", frase: "el cansancio de sonreír siempre" },
        { texto: "Me he perdido fechas que no vuelven.", frase: "lo que me pierdo en casa" },
        { texto: "En el hotel, a solas, todo pesa más.", frase: "la soledad en las pernoctas" },
        { texto: "Mi relación vive entre husos horarios.", frase: "mi relación a distancia" },
        { texto: "Me da miedo decir cómo estoy, por lo que pase con mi licencia.", frase: "el miedo a decir cómo estoy por mi licencia" },
        { texto: "Ya no disfruto volar como antes.", frase: "que ya no disfruto volar como antes" }
      ]
    },
    horario: {
      pregunta: "¿Cuándo te queda mejor hablar?",
      opciones: [
        { texto: "Entre semana", frase: "Me queda mejor entre semana." },
        { texto: "Fines de semana", frase: "Me queda mejor el fin de semana." },
        { texto: "Depende de mi programación", frase: "Mis horarios dependen de la programación." },
        { texto: "Cualquier día me sirve", frase: "" }
      ]
    }
  },

  /* ---------- Tarifas (apagado hasta que pongas tus precios) ---------- */
  precios: {
    titulo: "Tarifas claras, sin letra menuda",
    nota: "La primera conversación no tiene costo.",
    planes: [
      { nombre: "Sesión individual", precio: "$ 000.000 COP", detalle: "50 minutos · en línea" },
      { nombre: "Paquete de 4 sesiones", precio: "$ 000.000 COP", detalle: "Para usar según tu programación" }
    ]
  },

  /* ---------- Testimonios (apagado hasta que haya reales) --------------
     Solo frases reales y con permiso por escrito, por ejemplo:
     { texto: "…", quien: "Tripulante de cabina, 6 años volando" }        */
  testimonios: [],

  /* ---------- Preguntas frecuentes ------------------------------------- */
  preguntas: [
    { p: "¿Tengo que estar muy mal para escribirte?",
      r: "No. No hace falta tocar fondo para pedir una conversación. Si algo te pesa, aunque no sepas ponerle nombre, ya es motivo suficiente." },
    /* SUPUESTO: en línea y con horarios flexibles */
    { p: "No tengo horarios fijos. ¿Cómo hacemos?",
      r: "Como todo en tu vida: según la programación. Nos vemos en línea y buscamos el espacio que te sirva, también si esta semana estás en tres ciudades distintas." },
    /* La página no promete confidencialidad mientras no estén confirmados
       tu título y tu independencia. Escribe aquí tu propia frase cuando lo
       estén. El extra aparece solo con independiente: true. */
    { p: "¿Lo que hablemos queda entre nosotros?",
      r: "Tú decides qué cuentas y hasta dónde. Y antes de contarme nada, puedes preguntarme todo lo que necesites saber sobre cómo manejo lo que hablamos.",
      extraSiIndependiente: "No trabajo para ninguna aerolínea ni para la autoridad aeronáutica." },
    { p: "Soy piloto y me preocupa mi certificado médico.",
      r: "Es un miedo muy común y no te hace menos profesional. Si quieres, empezamos justamente por ahí: por lo que te da miedo decir en voz alta. Y antes de contarme nada, pregúntame lo que necesites saber." },
    /* SUPUESTO: primera conversación gratis, después sesiones pagas.
       Con precios: true aparece además la sección "Tarifas". */
    { p: "¿Cuánto cuesta?",
      r: "La primera conversación no tiene costo. Después, si decides seguir, te cuento las opciones con total claridad antes de empezar." },
    /* SUPUESTO: tú misma respondes los mensajes */
    { p: "¿Y si no sé qué decir?",
      r: "No pasa nada. Responde las tres preguntas del check-in y la página arma el mensaje por ti. Yo sigo desde ahí." }
  ],

  /* ---------- Aviso de emergencia ---------------------------------------
     SUPUESTO: tus visitantes están sobre todo en Colombia. Confirma que
     estas líneas sirven en tu ciudad. */
  crisis: {
    texto: "Si estás en crisis o en peligro ahora mismo, no esperes mi respuesta: llama a la Línea 123 (emergencias) o a la Línea 106 (orientación en salud mental, gratis, 24 horas)."
  },

  /* ---------- Pie de página --------------------------------------------- */
  legal: {
    /* Aparece solo con avisoLegal: true. Con una dirección en "enlace" el
       texto se vuelve enlace; vacío, se queda como texto. */
    texto: "Tratamiento de datos personales conforme a la Ley 1581 de 2012.",
    enlace: ""
  }
};
