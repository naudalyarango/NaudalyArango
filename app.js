/* =====================================================================
   app.js — füllt die Seite aus inhalt.js und steuert Himmel, Rollo,
   Check-in und Knöpfe. Keine Abhängigkeiten.

   Adress-Parameter zum Vorführen:
     ?hora=3.75   Uhrzeit vorgeben: 3.75 = 3:45 Uhr, auch als 03:45
     ?hero=pase   zweite Fassung des ersten Bildschirms (Bordkarte)
     ?captura=1   ohne Einblend-Animationen (für Bildschirmfotos)
     ?estilo=1    Optik: 1 = Creme und Serife, 2 = Himmel und Grotesk, 3 = ruhig mit Flugzeug (liest index.html)
   ===================================================================== */
(function () {
  "use strict";

  var C = window.INHALT || {};
  var I = C.interruptores || {};
  var parametros = new URLSearchParams(location.search);
  var captura = parametros.has("captura");
  var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var raiz = document.documentElement;
  if (captura) raiz.setAttribute("data-captura", "");

  function $(id) { return document.getElementById(id); }
  function crear(etiqueta, clase, texto) {
    var e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto != null) e.textContent = texto;
    return e;
  }

  /* ---------- Icons im Stil ihrer Highlight-Cover (Goldlinie) ---------- */
  var ICONOS = {
    sonrisa: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c.9 1.4 2.1 2.1 3.5 2.1s2.6-.7 3.500-2.1"/><path d="M9 10h.01M15 10h.01"/>',
    corazon: '<path d="M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',
    reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500V12l3 2"/>',
    candado: '<rect x="5.500" y="10.500" width="13" height="9" rx="2.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/><path d="M12 14.200v1.800"/>'
  };
  function icono(nombre) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONOS[nombre] || ICONOS.corazon) + "</svg>";
  }

  /* =====================================================================
     Kontakt: Die Hauptknöpfe führen zum Check-in am Seitenende. Von dort
     (und über die Links "Escríbeme directo") geht es zu Instagram, oder
     zu WhatsApp, sobald in inhalt.js eine Nummer steht.
     ===================================================================== */
  var contacto = C.contacto || {};
  var numero = String(contacto.whatsapp || "").replace(/\D/g, "");
  var usaWhatsApp = /^\d{8,15}$/.test(numero);
  if (contacto.whatsapp && !usaWhatsApp && window.console) console.warn("inhalt.js: contacto.whatsapp ist keine gültige Nummer (8 bis 15 Ziffern mit Ländervorwahl). Die Seite bleibt bei Instagram.");
  var mensajeBase = contacto.mensajeInicial || "Hola Naudaly, vengo de tu página.";
  var usuario = contacto.instagramUsuario || "nanysarango";

  function enlaceContacto(mensaje) {
    if (usaWhatsApp) return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje || mensajeBase);
    var base = contacto.instagramEnlace || "https://ig.me/m/" + usuario;
    return mensaje && contacto.instagramConTexto ? base + "?text=" + encodeURIComponent(mensaje) : base;
  }
  function pintarContacto() {
    document.querySelectorAll("[data-cta]").forEach(function (a) { a.href = enlaceContacto(); });
    var directo = (C.botones || {}).destino !== "checkin";
    var B = C.botones || {};
    if (B.principal) document.querySelectorAll("[data-boton]").forEach(function (n) { n.textContent = B.principal; });
    if (B.nota) document.querySelectorAll("[data-boton-nota]").forEach(function (n) { n.textContent = B.nota; });
    var canal = usaWhatsApp ? "WhatsApp" : "Instagram";
    var nota = (C.hero && C.hero.nota ? C.hero.nota + " " : "") + (directo ? "Te lleva a mi chat de " + canal + "." : "Me escribes por " + canal + ".");
    $("hero-nota").textContent = nota;
    if (directo) {
      // Ein Tipp bis in den Chat; der Check-in bleibt als Hilfe am Seitenende
      document.querySelectorAll("[data-principal]").forEach(function (a) {
        a.href = enlaceContacto(mensajeBase); a.target = "_blank"; a.rel = "noopener";
      });
      var ayuda = $("hero-ayuda");
      if (B.ayuda) { ayuda.querySelector("a").textContent = B.ayuda; ayuda.hidden = false; }
      $("final-directo").hidden = false;
      $("final-nota").hidden = true;
      $("final-bajada").textContent = $("final-bajada").getAttribute("data-directo");
    }
    if (contacto.perfilInstagram) {
      $("sobre-instagram").href = contacto.perfilInstagram;
      $("pie-instagram").href = contacto.perfilInstagram;
    }
    $("pie-instagram").textContent = "@" + usuario;

    var M = C.marca || {};
    if (M.descripcion) {
      document.title = (M.nombre || "Naudaly Arango") + " · " + M.descripcion;
      var og = document.querySelector('meta[property="og:title"]');
      if (og) og.setAttribute("content", document.title);
      document.querySelectorAll("[data-marca-descripcion]").forEach(function (n) { n.textContent = M.descripcion; });
    }
    if (M.linea) document.querySelectorAll("[data-marca-linea]").forEach(function (n) { n.textContent = M.linea; });
  }

  /* =====================================================================
     Inhalte aus inhalt.js
     ===================================================================== */
  function pintarContenido() {
    // Erster Bildschirm: Unterzeile und Siegel
    if (C.hero && C.hero.bajada) $("hero-bajada").textContent = C.hero.bajada;
    var sellos = $("sellos");
    ((C.hero && C.hero.sellos) || []).forEach(function (t) { sellos.appendChild(crear("li", "", t)); });

    // Was ein Gespräch sein soll
    var medallones = $("medallones");
    (C.conversacion || []).forEach(function (m) {
      var art = crear("article", "medallon aparece");
      var ic = crear("div", "medallon__icono");
      ic.innerHTML = icono(m.icono);
      var caja = crear("div");
      caja.appendChild(crear("h3", "", m.titulo));
      caja.appendChild(crear("p", "", m.texto));
      art.appendChild(ic); art.appendChild(caja);
      medallones.appendChild(art);
    });

    // Über sie
    var s = C.sobreMi || {};
    if (s.foto) $("sobre-foto").src = s.foto;
    $("sobre-saludo").textContent = s.saludo || "";
    if (I.tituloConfirmado && s.titulo) { $("sobre-titulo").textContent = s.titulo; $("sobre-titulo").hidden = false; }
    var parrafos = (s.parrafos || []).slice();
    if (I.experienciaAviacion && s.experiencia) parrafos.splice(1, 0, s.experiencia);
    parrafos.forEach(function (t) { $("sobre-parrafos").appendChild(crear("p", "", t)); });

    // Für wen es ist
    var Q = C.paraQuien || {};
    if (I.paraQuien !== false && (Q.si || []).length) {
      Q.si.forEach(function (t) { $("encaje-si").appendChild(crear("li", "", t)); });
      (Q.no || []).forEach(function (t) { $("encaje-no").appendChild(crear("li", "", t)); });
      $("encaje-cierre").textContent = Q.cierre || "";
    } else { $("para-quien").hidden = true; }

    // Stimmen
    if (I.testimonios && (C.testimonios || []).length) {
      C.testimonios.forEach(function (t) {
        var b = crear("blockquote", "testimonio");
        b.appendChild(crear("p", "", "“" + t.texto + "”"));
        b.appendChild(crear("footer", "", t.quien || ""));
        $("testimonios-lista").appendChild(b);
      });
      $("testimonios").hidden = false;
    }

    // Ablauf
    (C.pasos || []).forEach(function (p, i) {
      var li = crear("li", "paso aparece");
      li.appendChild(crear("span", "paso__numero", String(i + 1)));
      if (p.fase) li.appendChild(crear("span", "paso__fase", p.fase));
      li.appendChild(crear("h3", "", p.titulo));
      li.appendChild(crear("p", "", p.texto));
      $("pasos-lista").appendChild(li);
    });

    // Preise
    var pr = C.precios || {};
    if (I.precios && (pr.planes || []).length) {
      $("precios-titulo").textContent = pr.titulo || "Tarifas";
      pr.planes.forEach(function (pl) {
        var d = crear("article", "plan");
        d.appendChild(crear("h3", "", pl.nombre));
        d.appendChild(crear("p", "plan__precio", pl.precio));
        d.appendChild(crear("p", "plan__detalle", pl.detalle));
        $("precios-lista").appendChild(d);
      });
      $("precios-nota").textContent = pr.nota || "";
      $("precios").hidden = false;
    }

    // Fragen
    (C.preguntas || []).forEach(function (q, i) {
      var d = crear("details", "pregunta");
      if (i === 0) d.open = true;
      d.appendChild(crear("summary", "", q.p));
      var r = q.r + (I.independiente && q.extraSiIndependiente ? " " + q.extraSiIndependiente : "");
      d.appendChild(crear("p", "", r));
      $("preguntas-lista").appendChild(d);
    });

    // Zahlen: ganzer Abschnitt per Schalter; die Karte zur Depression nur mit bestätigtem Titel
    if (I.ciencia === false) $("ciencia").hidden = true;
    if (!I.tituloConfirmado) document.querySelectorAll("[data-solo-titulo]").forEach(function (n) { n.parentNode.removeChild(n); });

    // Notfall-Hinweis
    if (I.lineaCrisis && C.crisis && C.crisis.texto) { $("crisis").textContent = C.crisis.texto; $("crisis").hidden = false; }

    // Fußzeile
    if (I.avisoLegal && C.legal && C.legal.texto) {
      var enlace = C.legal.enlace && C.legal.enlace !== "#" ? C.legal.enlace : "";
      var a = crear(enlace ? "a" : "span", "", C.legal.texto);
      if (enlace) a.href = enlace;
      $("pie-legal").appendChild(a); $("pie-legal").hidden = false;
    }
    $("anio").textContent = String(new Date().getFullYear());
  }

  /* =====================================================================
     Himmel nach Ortszeit des Besuchers
     ===================================================================== */
  function horaForzada() {
    var h = parametros.get("hora");
    if (!h) return null;
    var m = /^(\d{1,2})[:h](\d{2})$/.exec(h);   // 03:45 oder 3h45; mit Punkt oder Komma ist es eine Dezimalzahl
    var n = m ? parseInt(m[1], 10) + parseInt(m[2], 10) / 60 : parseFloat(h.replace(",", "."));
    return isFinite(n) && n >= 0 && n < 24 ? n : null;
  }
  var forzada = horaForzada();

  function ahora() {
    var d = new Date();
    if (forzada != null) { d.setHours(Math.floor(forzada), Math.round((forzada % 1) * 60), 0, 0); }
    return d;
  }
  function faseDe(h) {
    if (h < 5) return "noche";
    if (h < 8) return "amanecer";
    if (h < 17) return "dia";
    if (h < 19.5) return "atardecer";
    return "noche";
  }
  var FRASES = {
    noche: "Si a esta hora sigues sin dormir, quédate un momento.",
    amanecer: "¿Tu día empieza o apenas termina?",
    dia: "Esa es la hora de tu celular. ¿Y la de tu cuerpo?",
    atardecer: "¿Despegas, aterrizas o por fin llegas a casa?"
  };
  var TEMAS = {
    "2": { noche: "#04071A", amanecer: "#171E5C", dia: "#0C3FA6", atardecer: "#121647" },
    "3": { noche: "#121A33", amanecer: "#F6EFE6", dia: "#F6EFE6", atardecer: "#F6EFE6" }
  }[raiz.getAttribute("data-estilo")] || { noche: "#1B2445", amanecer: "#FBF6EF", dia: "#FBF7F1", atardecer: "#FAF3EA" };

  function pintarHora() {
    var d = ahora();
    var fase = faseDe(d.getHours() + d.getMinutes() / 60);
    raiz.setAttribute("data-fase", fase);
    var texto;
    try { texto = d.toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit" }); }
    catch (e) { texto = d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }
    document.querySelectorAll("[data-reloj]").forEach(function (n) { n.textContent = texto; });
    $("hora-frase").textContent = FRASES[fase];
    var tema = document.querySelector('meta[name="theme-color"]');
    if (tema) tema.setAttribute("content", TEMAS[fase]);
  }

  function sembrarEstrellas(caja, cuantas, semilla) {
    // Fester Zufall, damit der Himmel bei jedem Laden gleich aussieht
    var x = semilla;
    function azar() { x = (x * 9301 + 49297) % 233280; return x / 233280; }
    for (var i = 0; i < cuantas; i++) {
      var e = document.createElement("i");
      var t = azar() < 0.18 ? 3 : azar() < 0.5 ? 2 : 1.4;
      e.style.cssText = "left:" + (azar() * 100).toFixed(1) + "%;top:" + (azar() * 100).toFixed(1) + "%;width:" + t + "px;height:" + t + "px;animation-delay:-" + (azar() * 4).toFixed(2) + "s;opacity:" + (0.5 + azar() * 0.5).toFixed(2);
      caja.appendChild(e);
    }
  }

  /* ---------- Rollo: geht beim Laden auf, Tippen schließt/öffnet ---------- */
  function prepararVentana() {
    var v = $("ventana");
    if (!v) return;
    if (captura || sinMovimiento) v.classList.add("esta-abierta");
    else setTimeout(function () { v.classList.add("esta-abierta"); }, 450);
    v.addEventListener("click", function () { v.classList.toggle("esta-abierta"); });
  }

  /* ---------- Zweite Fassung des ersten Bildschirms ---------- */
  function prepararHero() {
    var variante = parametros.get("hero") || I.heroVariante || "ventana";
    if (variante === "pase") {
      raiz.setAttribute("data-hero", "pase");
      $("pase").hidden = false;
    }
  }

  /* =====================================================================
     Check-in: drei Fragen → fertige Nachricht → Instagram oder WhatsApp.
     Nichts wird gespeichert oder gesendet, bevor der Besucher es selbst tut.
     ===================================================================== */
  function prepararCheckin() {
    var form = $("check-in");
    var K = C.checkin || {};
    if (!form) return;
    var orden = ["rol", "peso", "horario"].filter(function (k) { return K[k] && (K[k].opciones || []).length; });
    var cajas = {}, estado = { rol: null, peso: [], horario: null }, actual = 0;
    var boton = $("cta-check"), resultado;
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    $("checkin-privacidad").textContent = K.privacidad || "";

    orden.forEach(function (clave) {
      var d = K[clave], varias = clave === "peso";
      var fs = crear("fieldset", "checkin__paso");
      var lg = crear("legend", "", d.pregunta); lg.tabIndex = -1;
      fs.appendChild(lg);
      if (d.ayuda) fs.appendChild(crear("p", "checkin__ayuda", d.ayuda));
      var ul = crear("ul", "tarjeta-check__lista");
      d.opciones.forEach(function (o, i) {
        var li = crear("li"), lab = crear("label"), inp = document.createElement("input");
        inp.type = varias ? "checkbox" : "radio"; inp.name = "checkin-" + clave; inp.value = String(i);
        lab.appendChild(inp);
        lab.appendChild(crear("span", "casilla" + (varias ? "" : " casilla--redonda")));
        lab.appendChild(crear("span", "", o.texto));
        li.appendChild(lab); ul.appendChild(li);
        inp.addEventListener("change", function () { leer(clave, fs); });
        // Eine Antwort antippen bringt gleich die nächste Frage. Mit der Tastatur
        // (Klick ohne Zeiger, detail = 0) bleibt man stehen und geht mit "Seguir" weiter.
        if (!varias) lab.addEventListener("click", function (e) {
          if (e.target === inp && e.detail === 0) return;
          var aqui = actual;
          setTimeout(function () { if (actual === aqui) ir(aqui + 1, true); }, 240);
        });
      });
      fs.appendChild(ul);
      if (varias) {
        var pie = crear("div", "tarjeta-check__pie");
        resultado = crear("p", "tarjeta-check__resultado"); resultado.setAttribute("aria-live", "polite");
        var seguir = crear("button", "boton boton--principal boton--ancho", "Seguir"); seguir.type = "button"; seguir.id = "checkin-seguir";
        seguir.addEventListener("click", function () { ir(actual + 1, true); });
        pie.appendChild(resultado); pie.appendChild(seguir); fs.appendChild(pie);
      }
      $("checkin-pasos").appendChild(fs); cajas[clave] = fs;
    });

    function leer(clave, fs) {
      var marcadas = Array.prototype.slice.call(fs.querySelectorAll("input:checked")).map(function (c) { return parseInt(c.value, 10); });
      estado[clave] = clave === "peso" ? marcadas : (marcadas.length ? marcadas[0] : null);
      if (clave === "peso") pintarResultado();
    }
    function pintarResultado() {
      if (!resultado) return;
      var n = estado.peso.length;
      resultado.textContent =
        n === 0 ? "Marca lo que quieras. O nada, y sigue."
        : n <= 2 ? "Con una basta para empezar a hablar."
        : n <= 4 ? "Es mucho para cargarlo en silencio. No tienes por qué."
        : "Es mucho peso para una sola maleta. Hablemos.";
    }
    function mensaje() {
      var partes = [K.saludo || "Hola Naudaly, vengo de tu página."];
      function frase(clave) {
        var o = estado[clave] != null && K[clave] ? K[clave].opciones[estado[clave]] : null;
        if (o && o.frase) partes.push(o.frase);
      }
      frase("rol");
      if (estado.peso.length) partes.push((K.peso.introduccion || "Hoy me pesa:") + " " + estado.peso.map(function (i) { return K.peso.opciones[i].frase; }).join("; ") + ".");
      frase("horario");
      partes.push(K.cierre || "Me gustaría tener una primera conversación contigo.");
      return partes.join(" ");
    }
    function pintarMensaje() {
      var texto = mensaje();
      $("mensaje-texto").textContent = texto;
      boton.href = enlaceContacto(texto);
      $("cta-check-texto").textContent = usaWhatsApp ? "Enviar por WhatsApp" : "Copiar y abrir Instagram";
      $("checkin-nota").textContent = usaWhatsApp
        ? "Se abre WhatsApp con tu mensaje ya escrito. Solo falta enviarlo."
        : "Tu mensaje queda copiado. Si no aparece escrito en el chat de @" + usuario + ", pégalo y envíalo.";
    }
    function ir(n, porUsuario) {
      actual = Math.max(0, Math.min(orden.length, n));
      var fin = actual === orden.length;
      orden.forEach(function (k, i) { cajas[k].hidden = i !== actual; });
      $("checkin-listo").hidden = !fin;
      $("checkin-paso").textContent = fin ? "Listo" : "Paso " + (actual + 1) + " de " + orden.length;
      $("checkin-avance").style.width = (fin ? 100 : Math.round((actual + 1) / (orden.length + 1) * 100)) + "%";
      $("checkin-atras").hidden = actual === 0;
      $("checkin-saltar").hidden = fin || orden[actual] === "peso";
      if (fin) pintarMensaje();
      if (!porUsuario) return;
      var arriba = form.getBoundingClientRect().top;
      if (arriba < 0) window.scrollBy(0, arriba - 16);
      (fin ? $("checkin-listo-titulo") : cajas[orden[actual]].querySelector("legend")).focus({ preventScroll: true });
    }

    $("checkin-atras").addEventListener("click", function () { ir(actual - 1, true); });
    $("checkin-saltar").addEventListener("click", function () { ir(actual + 1, true); });
    boton.addEventListener("click", function () {
      if (usaWhatsApp) return;           // WhatsApp trägt den Text schon im Link
      copiar(mensaje());
      $("mensaje-copiar").hidden = false;
    });
    $("mensaje-copiar").addEventListener("click", function () { copiar(mensaje()); });
    pintarResultado();
    ir(0, false);
  }

  /* Kopieren: zuerst der alte Weg, weil er sofort und noch im Tipp des
     Besuchers läuft (auch wenn gleich danach Instagram aufgeht), dann die
     neue Schnittstelle. Klappt keins von beiden, sagt die Seite es. */
  function copiar(texto) {
    var antes = document.activeElement, hecho = false;
    var t = document.createElement("textarea");
    t.value = texto; t.setAttribute("readonly", "");
    t.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    document.body.appendChild(t);
    try { t.focus({ preventScroll: true }); t.select(); t.setSelectionRange(0, texto.length); hecho = document.execCommand("copy"); } catch (e) { hecho = false; }
    document.body.removeChild(t);
    if (antes && antes.focus) { try { antes.focus({ preventScroll: true }); } catch (e) { /* egal */ } }
    function listo() { avisar("Mensaje copiado."); }
    function nada() { avisar("No se pudo copiar. Mantén presionado el mensaje para copiarlo."); }
    if (hecho) { listo(); return; }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(listo, nada);
    else nada();
  }
  var relojAviso;
  function avisar(texto) {
    var a = $("aviso");
    a.textContent = texto; a.classList.add("esta-visible");
    clearTimeout(relojAviso);
    relojAviso = setTimeout(function () { a.classList.remove("esta-visible"); }, 3200);
  }

  /* =====================================================================
     Scrollen: Flugroute, fester Knopf, Einblenden
     ===================================================================== */
  function prepararScroll() {
    var linea = $("ruta-linea"), fijo = $("fijo");
    var ctaHero = $("cta-hero"), checkin = $("check-in"), finalDirecto = $("final-directo");
    var pendiente = false;

    function enPantalla(el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; }
    function medir() {
      pendiente = false;
      var alto = document.documentElement.scrollHeight - window.innerHeight;
      linea.style.transform = "scaleX(" + (alto > 0 ? Math.min(1, window.scrollY / alto) : 0) + ")";
      // Der feste Knopf erscheint, sobald der Knopf oben weg ist, und macht Platz, wo schon einer steht
      var mostrar = ctaHero.getBoundingClientRect().bottom < 0 && !enPantalla(checkin) && !(!finalDirecto.hidden && enPantalla(finalDirecto));
      fijo.classList.toggle("esta-visible", mostrar);
      fijo.setAttribute("aria-hidden", mostrar ? "false" : "true");
      fijo.querySelector("a").tabIndex = mostrar ? 0 : -1;
    }
    window.addEventListener("scroll", function () { if (!pendiente) { pendiente = true; requestAnimationFrame(medir); } }, { passive: true });
    window.addEventListener("resize", medir);
    medir();

    var elementos = document.querySelectorAll(".bitacora__lista li, .cifra, .aparece, .bitacora__cierre, .sobre__foto, .encaje__tarjeta");
    if (captura || sinMovimiento || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".aparece").forEach(function (el) { el.classList.remove("aparece"); });
      return;
    }
    var ojo = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("esta-dentro"); ojo.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    elementos.forEach(function (el, i) {
      el.classList.add("aparece");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      ojo.observe(el);
    });
  }

  /* ---------- Start ---------- */
  prepararHero();
  pintarHora();
  setInterval(pintarHora, 30000);
  sembrarEstrellas($("estrellas"), 42, 7);
  sembrarEstrellas($("final-estrellas"), 70, 23);
  pintarContenido();
  pintarContacto();
  prepararVentana();
  prepararCheckin();
  prepararScroll();
})();
