/* =========================================================
   AriaDent: lógica de la landing
   1. Carga el contenido (panel Apps Script o data/contenido.js)
   2. Pinta paquetes, promociones, tratamientos, galería y preguntas
   3. Animaciones: sonrisa del hero, revelado al scroll, ruta del viaje
   4. Idioma ES/EN, menú móvil, visor de fotos, enlaces de WhatsApp
   ========================================================= */
(function () {
  "use strict";

  var CONFIG = window.ARIADENT_CONFIG || {};
  var LOCAL = window.ARIADENT_CONTENIDO || {};
  var datos = LOCAL;
  var idioma = leerIdioma();
  var SIN_MOVIMIENTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";

  /* ---------- Textos ----------
     El español se toma del HTML (data-i18n). Aquí van el inglés
     y los textos que solo usa JavaScript. */
  var TEXTOS = {
    es: {
      promos_vacio: "Este mes no hay promociones activas. Escríbenos y te contamos los precios regulares.",
      promo_cta: "Apartar esta promoción", promo_consultar: "Precio a consultar", promo_antes: "Antes",
      paq_destacado: "El más solicitado", paq_consultar: "Precio a consultar", paq_desde: "Desde",
      paq_cta: "Consultar este paquete", ampliar: "Ampliar foto",
      wa_general: "Hola, me interesa hacer un tratamiento en AriaDent. Les envío una foto de mi sonrisa.",
      wa_promo: "Hola, me interesa la promoción: ",
      wa_paquete: "Hola, vivo fuera de El Salvador y me interesa el paquete: "
    },
    en: {
      saltar: "Skip to content",
      nav_paquetes: "Packages", nav_viaje: "Your trip", nav_tratamientos: "Treatments",
      nav_clinica: "The clinic", nav_preguntas: "FAQ", nav_cta: "Plan my trip", abrir_menu: "Open menu",
      hero_lugar: "Dental tourism in San Salvador",
      hero_titulo: "Fly to El Salvador. Fly home with a new smile.",
      hero_bajada: "We plan your treatment over video call, fix the quote before you buy your ticket and group your appointments into the days you're in the country.",
      cta_planear: "Plan my dental trip", cta_paquetes: "See packages",
      g1: "You pay in US dollars", g2: "Fixed quote before you travel", g3: "WhatsApp follow-up back home",
      sonrisa_alt: "A musical staff bends into a smile. A sad yellow tooth lands on it, gets whitened and smiles.",
      repetir: "Replay animation",
      porque_titulo: "Why get your treatment here",
      porque_bajada: "El Salvador is a short flight from many US cities. Combine your appointment with family, the beach or a few days off.",
      pq1_t: "We use the US dollar", pq1_d: "No currency exchange and no surprises on your statement.",
      pq2_t: "A plan before the ticket", pq2_d: "You travel knowing what we'll do, how many days it takes and what it costs.",
      pq3_t: "Grouped appointments", pq3_d: "We build the clinic's schedule around your flight dates.",
      pq4_t: "Beaches and volcanoes nearby", pq4_d: "The coast and colonial towns are about an hour from the clinic.",
      paq_titulo: "Dental tourism packages",
      paq_bajada: "Pick one as a starting point. After the video call we adjust it to what you actually need.",
      viaje_titulo: "What a week with us looks like",
      viaje_bajada: "Example based on the Smile design package. Dates adjust to your flight.",
      cta_fechas: "Check my dates",
      d1_n: "Day 1", d1_t: "You arrive", d1_d: "Land and settle in. If you arrive early, the exam can be the same day.",
      d2_n: "Day 2", d2_t: "Exam and cleaning", d2_d: "X-rays and confirmation of the plan from the video call.",
      d3_n: "Days 3 and 4", d3_t: "Treatment", d3_d: "Veneers, composites or whitening, depending on your plan.",
      d5_n: "Day 5", d5_t: "Day off", d5_d: "Beach time in La Libertad or an afternoon in Suchitoto.",
      d6_n: "Day 6", d6_t: "Final check and flight", d6_d: "We review everything before you leave. We stay in touch on WhatsApp.",
      promos_titulo: "This month's offers",
      promos_bajada: "Also for people living in El Salvador. Message us to reserve your appointment.",
      trat_titulo: "Treatments",
      trat_bajada: "Every first visit starts with an exam. You leave with a written plan and the cost of each stage.",
      tono_label: "Slide to see how the shade changes with whitening", tono_actual: "Shade",
      tono_nota: "Illustration only. Results depend on each case and are defined at the exam.",
      cli_titulo: "The clinic",
      cli_bajada: "A small, quiet space with instruments sterilized for every patient.",
      doc_titulo: "Dentistry and the cello",
      doc_p1: "AriaDent brings together Dr. Stephanie Landaverde's two crafts. Aria comes from music; Dent, from dentistry. The symbol joins an A with a bass clef, the clef used to read the cello she plays.",
      doc_p2: "From music she brings a simple idea: a smile works when its parts are in proportion. That's why every treatment starts with measuring and planning.",
      faq_titulo: "Questions before you travel",
      con_titulo: "Start with a photo of your smile",
      con_bajada: "Message us on WhatsApp with a front-facing photo and we'll suggest a time for the video call.",
      dato_correo: "Email", dato_dir: "Address", dato_horario: "Hours",
      pie: "Dental tourism and cosmetic dentistry in El Salvador.", cerrar: "Close", ampliar: "Enlarge photo",
      promos_vacio: "No offers running this month. Message us for regular prices.",
      promo_cta: "Reserve this offer", promo_consultar: "Ask for price", promo_antes: "Was",
      paq_destacado: "Most requested", paq_consultar: "Ask for price", paq_desde: "From",
      paq_cta: "Ask about this package",
      wa_general: "Hi, I'm interested in treatment at AriaDent. I'll send a photo of my smile.",
      wa_promo: "Hi, I'm interested in the offer: ",
      wa_paquete: "Hi, I live outside El Salvador and I'm interested in the package: "
    }
  };

  /* ---------- Utilidades ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function t(clave) { return (TEXTOS[idioma] && TEXTOS[idioma][clave]) || TEXTOS.es[clave] || ""; }
  function campo(obj, nombre) {
    if (!obj) return "";
    if (idioma === "en" && obj[nombre + "_en"]) return obj[nombre + "_en"];
    return obj[nombre] == null ? "" : obj[nombre];
  }
  function activos(lista) { return (lista || []).filter(function (x) { return x && x.activo !== false; }); }
  function esc(txt) {
    return String(txt == null ? "" : txt)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function dinero(n) {
    var v = Number(n);
    if (!isFinite(v)) return "";
    return "$" + (v % 1 === 0 ? v.toFixed(0) : v.toFixed(2));
  }
  function enlaceWa(mensaje) {
    var num = String((datos.clinica && datos.clinica.whatsapp) || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(mensaje);
  }
  function leerIdioma() {
    var url = new URLSearchParams(location.search).get("lang");
    if (url === "en" || url === "es") return url;
    try { var g = localStorage.getItem("ariadent_idioma"); if (g) return g; } catch (e) {}
    return CONFIG.IDIOMA_POR_DEFECTO || "es";
  }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function limitar(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function suave(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function rebote(p) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); }
  function el(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* ---------- Carga de contenido ---------- */
  function cargar() {
    if (!CONFIG.API_URL) return Promise.resolve(LOCAL);
    var url = CONFIG.API_URL + (CONFIG.API_URL.indexOf("?") > -1 ? "&" : "?") + "accion=contenido";
    var tiempo = new Promise(function (_, rechazar) {
      setTimeout(function () { rechazar(new Error("tiempo")); }, CONFIG.TIEMPO_ESPERA_MS || 4000);
    });
    var pedido = fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
    return Promise.race([pedido, tiempo])
      .then(function (remoto) { return (remoto && remoto.clinica) ? remoto : LOCAL; })
      .catch(function () { return LOCAL; });
  }

  /* =========================================================
     Render del contenido editable
     ========================================================= */
  function pintarPaquetes() {
    $("#listaPaquetes").innerHTML = activos(datos.paquetes_extranjeros).map(function (p) {
      var nombre = campo(p, "nombre");
      var incluye = (idioma === "en" && p.incluye_en && p.incluye_en.length) ? p.incluye_en : (p.incluye || []);
      var precio = (p.precio == null || p.precio === "") ? t("paq_consultar") : t("paq_desde") + " " + dinero(p.precio);
      var destacado = !!p.destacado;
      return '<article class="paquete' + (destacado ? " paquete--destacado" : "") + '">' +
        (destacado ? '<p class="paquete__marca">' + esc(t("paq_destacado")) + "</p>" : "") +
        "<h3>" + esc(nombre) + "</h3>" +
        '<p class="paquete__duracion">' + esc(campo(p, "duracion")) + "</p>" +
        '<p class="paquete__ideal">' + esc(campo(p, "ideal")) + "</p>" +
        "<ul>" + incluye.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" +
        '<div class="paquete__pie"><p class="paquete__precio">' + esc(precio) + "</p>" +
          '<a class="boton ' + (destacado ? "boton--primario" : "boton--linea-clara") +
          '" target="_blank" rel="noopener" href="' + esc(enlaceWa(t("wa_paquete") + nombre)) + '">' +
          esc(t("paq_cta")) + "</a></div>" +
      "</article>";
    }).join("");
  }

  function pintarPromos() {
    var cont = $("#listaPromos");
    var lista = activos(datos.promociones);
    if (!lista.length) { cont.innerHTML = '<p class="vacio">' + esc(t("promos_vacio")) + "</p>"; return; }
    cont.innerHTML = lista.map(function (p) {
      var titulo = campo(p, "titulo");
      var precio = (p.precio == null || p.precio === "")
        ? "<em>" + esc(t("promo_consultar")) + "</em>"
        : "<strong>" + esc(dinero(p.precio)) + "</strong>" +
          (p.precio_antes ? "<s>" + esc(t("promo_antes")) + " " + esc(dinero(p.precio_antes)) + "</s>" : "");
      var img = p.imagen ? '<div class="promo__img"><img src="' + esc(p.imagen) + '" alt="" loading="lazy"></div>' : "";
      return '<article class="promo"' + (p.imagen ? "" : ' style="grid-template-columns:1fr"') + ">" + img +
        '<div class="promo__cuerpo">' +
          (campo(p, "vigencia") ? '<p class="promo__vigencia">' + esc(campo(p, "vigencia")) + "</p>" : "") +
          "<h3>" + esc(titulo) + "</h3>" +
          '<p class="promo__desc">' + esc(campo(p, "descripcion")) + "</p>" +
          '<div class="promo__precio">' + precio + "</div>" +
          '<a class="boton boton--primario" target="_blank" rel="noopener" href="' +
            esc(enlaceWa(t("wa_promo") + titulo)) + '">' + esc(t("promo_cta")) + "</a>" +
        "</div></article>";
    }).join("");
  }

  function pintarServicios() {
    $("#listaServicios").innerHTML = activos(datos.servicios).map(function (s) {
      return "<li><h3>" + esc(campo(s, "nombre")) + "</h3><p>" + esc(campo(s, "detalle")) + "</p></li>";
    }).join("");
  }

  function pintarGaleria() {
    $("#galeria").innerHTML = activos(datos.galeria).map(function (g, i) {
      // Bloques de 7 fotos: grande, alta, 2 normales, 2 normales, ancha
      var r = i % 7;
      var clase = r === 0 ? " galeria__item--grande" : r === 1 ? " galeria__item--alto" : r === 6 ? " galeria__item--ancho" : "";
      var texto = campo(g, "texto");
      return '<button type="button" class="galeria__item' + clase + '" data-i="' + i + '" aria-label="' +
        esc(t("ampliar") + ": " + texto) + '"><figure>' +
        '<img src="' + esc(g.imagen) + '" alt="' + esc(texto) + '" loading="lazy">' +
        (texto ? "<figcaption>" + esc(texto) + "</figcaption>" : "") +
        "</figure></button>";
    }).join("");
    $("#galeria").setAttribute("data-revelar", "escalonado");
  }

  function pintarCinta() {
    var fotos = activos(datos.galeria);
    var html = fotos.map(function (g) {
      return '<img src="' + esc(g.imagen) + '" alt="" loading="lazy">';
    }).join("");
    $("#cinta").innerHTML = html + html.replace(/<img /g, '<img aria-hidden="true" '); // doble para el bucle
  }

  function pintarFaq() {
    $("#listaFaq").innerHTML = activos(datos.faq).map(function (f) {
      return '<details class="faq__item"><summary>' + esc(campo(f, "pregunta")) +
        '<span class="faq__icono" aria-hidden="true"></span></summary>' +
        '<div class="faq__respuesta"><p>' + esc(campo(f, "respuesta")) + "</p></div></details>";
    }).join("");
    $("#listaFaq").setAttribute("data-revelar", "escalonado");
  }

  function pintarClinica() {
    var c = datos.clinica || {};
    $$("[data-campo]").forEach(function (n) {
      var v = campo(c, n.getAttribute("data-campo"));
      if (v) n.textContent = v;
    });
    if (c.correo) $("#enlaceCorreo").href = "mailto:" + c.correo;
    if (c.instagram) $("#enlaceIg").href = "https://www.instagram.com/" + c.instagram;
    if (c.mapa_url) {
      $("#direccion").innerHTML = '<a href="' + esc(c.mapa_url) + '" target="_blank" rel="noopener">' + esc(c.direccion) + "</a>";
    }
    $("#horario").innerHTML = (c.horario || []).map(function (h) {
      return "<span>" + esc(campo(h, "dias")) + ": " + esc(h.horas) + "</span>";
    }).join("");
    $$("[data-wa]").forEach(function (a) { a.href = enlaceWa(t("wa_general")); });
  }

  /* =========================================================
     Idioma
     ========================================================= */
  function capturarEspanol() {
    $$("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (!TEXTOS.es[k]) TEXTOS.es[k] = n.textContent.trim();
    });
  }

  function aplicarIdioma() {
    document.documentElement.lang = idioma;
    $$("[data-i18n]").forEach(function (n) {
      var txt = t(n.getAttribute("data-i18n"));
      if (n.hasAttribute("data-dividir")) dividirPalabras(n, txt);
      else n.textContent = txt;
    });
    $$("[data-idioma]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-idioma") === idioma));
    });
    $(".wa-flotante").setAttribute("aria-label", t("cta_planear"));
  }

  function dividirPalabras(n, txt) {
    n.setAttribute("aria-label", txt);
    n.innerHTML = txt.split(" ").map(function (w, i) {
      return '<span class="palabra" aria-hidden="true"><span style="--i:' + i + '">' + esc(w) + "</span></span>";
    }).join(" ");
  }

  function pintarTodo() {
    aplicarIdioma();
    pintarClinica();
    pintarPaquetes();
    pintarPromos();
    pintarServicios();
    pintarGaleria();
    pintarCinta();
    pintarFaq();
    observarRevelado();
    if (window.__rutaRecalcular) window.__rutaRecalcular();
  }

  /* =========================================================
     Revelado al scroll
     ========================================================= */
  var observador = null;
  function observarRevelado() {
    var nodos = $$("[data-revelar]");
    nodos.forEach(function (n) {
      if (n.getAttribute("data-revelar") === "escalonado") {
        Array.prototype.forEach.call(n.children, function (h, i) { h.style.setProperty("--i", i); });
      }
    });
    if (SIN_MOVIMIENTO || !("IntersectionObserver" in window)) {
      nodos.forEach(function (n) { n.classList.add("visible"); });
      return;
    }
    if (!observador) {
      observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          var n = e.target;
          n.classList.add("visible");
          observador.unobserve(n);
          // Quita el retraso escalonado cuando termina, para que el hover responda al instante
          if (n.getAttribute("data-revelar") === "escalonado") {
            setTimeout(function () {
              Array.prototype.forEach.call(n.children, function (h) { h.style.setProperty("--i", 0); });
            }, 1600);
          }
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: .08 });
    }
    nodos.forEach(function (n) { if (!n.classList.contains("visible")) observador.observe(n); });
  }

  /* =========================================================
     Hero: el pentagrama se curva en sonrisa y cae un diente
     que pasa de amarillo y triste a blanco y feliz
     ========================================================= */
  function iniciarSonrisa() {
    var svg = $("#sonrisa");
    if (!svg) return;
    var gLineas = $("#lineas"), gEscena = $("#dientes"), gClip = $("#dientesClip");
    var clave = $("#sonrisaClave"), barrido = $("#barrido"), gDestellos = $("#destellos");
    var repetir = $("#repetir");

    var N = 5, CX = 300;
    var lineas = [];
    for (var i = 0; i < N; i++) { var lp = el("path", {}); gLineas.appendChild(lp); lineas.push(lp); }

    /* ----- Personaje: diente dibujado desde cero ----- */
    var CUERPO = "M-80,-38 C-98,-96 -52,-122 -20,-102 C-8,-94 8,-94 20,-102 C52,-122 98,-96 80,-38 " +
      "C72,-4 70,32 58,62 C50,86 44,96 32,96 C18,96 16,78 12,64 C8,50 -8,50 -12,64 " +
      "C-16,78 -18,96 -32,96 C-44,96 -50,86 -58,62 C-70,32 -72,-4 -80,-38Z";
    var ESCALA = 1.15, BASE_X = CX, BASE_Y = 222; // centro del diente sobre la sonrisa

    var gMov = el("g", {});              // posición (caída, salto, flotación)
    var gForma = el("g", {});            // estiramiento y aplastamiento
    gMov.appendChild(gForma); gEscena.appendChild(gMov);

    var sombra = el("ellipse", { cx: 0, cy: 104, rx: 58, ry: 7, "class": "diente-sombra" });
    var cuerpo = el("path", { d: CUERPO, "class": "diente-cuerpo" });
    var brillo = el("path", { d: "M-58,-62 C-62,-86 -40,-98 -24,-90", "class": "diente-brillo" });
    var manchas = [[-44, 30, 9, 6], [40, 44, 7, 5], [-8, 70, 6, 4], [50, -50, 6, 4]].map(function (m) {
      return el("ellipse", { cx: m[0], cy: m[1], rx: m[2], ry: m[3], "class": "diente-mancha" });
    });
    var cejaI = el("path", { "class": "diente-trazo" }), cejaD = el("path", { "class": "diente-trazo" });
    function ojo(x) {
      var g = el("g", { transform: "translate(" + x + ",-26)" });
      var mira = el("g", {});
      var pupila = el("ellipse", { cx: 0, cy: 0, rx: 9, ry: 12, "class": "diente-ojo" });
      var luz = el("circle", { cx: 3, cy: -4, r: 3.4, "class": "diente-luz" });
      mira.appendChild(pupila); mira.appendChild(luz); g.appendChild(mira);
      return { g: g, mira: mira };
    }
    var ojoI = ojo(-30), ojoD = ojo(30);
    var mejillaI = el("ellipse", { cx: -52, cy: 2, rx: 12, ry: 7, "class": "diente-mejilla" });
    var mejillaD = el("ellipse", { cx: 52, cy: 2, rx: 12, ry: 7, "class": "diente-mejilla" });
    var boca = el("path", { "class": "diente-trazo" });
    var bocaAbierta = el("path", { "class": "diente-boca" });
    var lagrima = el("path", { d: "M0,-7 C4,-1 6,3 6,6 A6,6 0 0 1 -6,6 C-6,3 -4,-1 0,-7Z", "class": "diente-lagrima" });

    [sombra, cuerpo, brillo].concat(manchas, [cejaI, cejaD, ojoI.g, ojoD.g, mejillaI, mejillaD, boca, bocaAbierta, lagrima])
      .forEach(function (n) { gForma.appendChild(n); });
    var copia = el("path", { d: CUERPO }); gClip.appendChild(copia);

    var AMARILLO = [233, 211, 150], BLANCO = [255, 255, 255];
    function mezcla(c1, c2, p) {
      return "rgb(" + c1.map(function (v, k) { return Math.round(lerp(v, c2[k], p)); }).join(",") + ")";
    }

    // f: 0 = triste y amarillo, 1 = feliz y blanco
    function cara(f, parpadeo) {
      cuerpo.style.fill = mezcla(AMARILLO, BLANCO, limitar(f * 1.3, 0, 1));
      manchas.forEach(function (m) { m.style.opacity = (1 - f) * .55; });
      brillo.style.opacity = f;
      // Cejas: caídas hacia afuera (triste) → arqueadas (feliz)
      var yIn = lerp(-58, -54, f), yOut = lerp(-46, -54, f), arco = lerp(0, -7, f);
      cejaI.setAttribute("d", "M-44," + yOut + " Q-32," + (Math.min(yIn, yOut) + arco - 2) + " -18," + yIn);
      cejaD.setAttribute("d", "M44," + yOut + " Q32," + (Math.min(yIn, yOut) + arco - 2) + " 18," + yIn);
      // Ojos: medio cerrados (triste) → abiertos; parpadeo encima
      var abierto = lerp(.55, 1, f) * (1 - parpadeo * .9);
      [ojoI, ojoD].forEach(function (o) {
        o.g.setAttribute("transform", o.g.getAttribute("transform").replace(/ scale\([^)]*\)/, "") + " scale(1," + abierto.toFixed(3) + ")");
      });
      // Boca: arco hacia abajo → sonrisa; aparece abierta cuando está feliz
      var c = lerp(-10, 26, f);
      boca.setAttribute("d", "M-18,12 Q0," + (12 + c) + " 18,12");
      boca.style.opacity = f > .75 ? 0 : 1;
      bocaAbierta.setAttribute("d", "M-20,8 Q0,10 20,8 Q18,34 0,36 Q-18,34 -20,8Z");
      bocaAbierta.style.opacity = limitar((f - .7) / .3, 0, 1);
      mejillaI.style.opacity = mejillaD.style.opacity = f;
    }

    var posLagrima = 0;
    function lagrimaEn(f, t) {
      posLagrima = (t % 1600) / 1600;
      lagrima.setAttribute("transform", "translate(-36," + lerp(-8, 34, posLagrima) + ") scale(" + lerp(.6, 1, Math.min(posLagrima * 3, 1)) + ")");
      lagrima.style.opacity = (1 - f) * (posLagrima < .85 ? 1 : (1 - posLagrima) / .15);
    }

    var mirar = { x: 0, y: 0, ox: 0, oy: 0 };
    function colocar(y, sx, sy, rot) {
      var tr = "translate(" + BASE_X + "," + y.toFixed(2) + ") rotate(" + (rot || 0).toFixed(2) + ") scale(" + ESCALA + ")";
      gMov.setAttribute("transform", tr);
      gForma.setAttribute("transform", "translate(0,96) scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ") translate(0,-96)");
      copia.setAttribute("transform", tr + " translate(0,96) scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ") translate(0,-96)");
      mirar.ox = lerp(mirar.ox, mirar.x, .12); mirar.oy = lerp(mirar.oy, mirar.y, .12);
      [ojoI, ojoD].forEach(function (o) { o.mira.setAttribute("transform", "translate(" + mirar.ox.toFixed(2) + "," + mirar.oy.toFixed(2) + ")"); });
    }

    /* ----- Destellos ----- */
    var ESTRELLA = "M0,-12 C1.5,-3 3,-1.5 12,0 C3,1.5 1.5,3 0,12 C-1.5,3 -3,1.5 -12,0 C-3,-1.5 -1.5,-3 0,-12Z";
    var destellos = [[176, 108, 1.5], [430, 126, 1.1], [456, 250, .8], [146, 262, .7]].map(function (pd) {
      var g = el("g", { transform: "translate(" + pd[0] + "," + pd[1] + ") scale(" + pd[2] + ")" });
      var st = el("path", { d: ESTRELLA }); st.style.opacity = 0;
      g.appendChild(st); gDestellos.appendChild(g); return st;
    });

    /* ----- Líneas del pentagrama ----- */
    var vibracion = [0, 0, 0, 0, 0], faseVib = 0;
    function geometria(i, p) {
      var x0 = lerp(118, 52, p), x1 = lerp(572, 548, p);
      var y = lerp(208 + i * 22, 222 + i * 26, p);
      return { x0: x0, x1: x1, y: y, cx: CX, cy: y + 200 * p };
    }
    function dibujarLineas(p) {
      for (var i = 0; i < N; i++) {
        var g = geometria(i, p);
        var v = vibracion[i] * Math.sin(faseVib * 1.9 + i * 1.3);
        lineas[i].setAttribute("d", "M" + g.x0 + "," + g.y + " Q" + g.cx + "," + (g.cy + v) + " " + g.x1 + "," + g.y);
      }
    }
    function pulsar(fuerza) { for (var i = 0; i < N; i++) vibracion[i] = Math.max(vibracion[i], fuerza * (1 - i * .12)); }

    /* ----- Línea de tiempo (ms) ----- */
    var T_TRAZO = 900, T_INI_CURVA = 1050, T_CURVA = 1300;
    var T_CAIDA = 2150, D_CAIDA = 650;
    var T_BRILLO = 3900, D_BRILLO = 1100, D_CARA = 800;
    var T_FIN = T_BRILLO + D_BRILLO + 200;

    var inicio = 0, raf = 0, terminado = false, largos = [];
    var golpe = false, saltoHasta = 0, proxParpadeo = 0, parpadeoIni = -1;

    function parpadeo(ahora) {
      if (ahora > proxParpadeo && parpadeoIni < 0) { parpadeoIni = ahora; }
      if (parpadeoIni < 0) return 0;
      var p = (ahora - parpadeoIni) / 180;
      if (p >= 1) { parpadeoIni = -1; proxParpadeo = ahora + 2600 + Math.random() * 2400; return 0; }
      return Math.sin(p * Math.PI);
    }

    function cuadro(ahora) {
      var t0 = ahora - inicio;
      faseVib = ahora / 1000 * 6;
      vibracion = vibracion.map(function (v) { return v * .94; });

      // 1 y 2. Trazo y curvatura del pentagrama
      var pTrazo = limitar(t0 / T_TRAZO, 0, 1);
      var pCurva = suave(limitar((t0 - T_INI_CURVA) / T_CURVA, 0, 1));
      dibujarLineas(pCurva);
      if (!largos.length) largos = lineas.map(function (l) { return l.getTotalLength(); });
      lineas.forEach(function (l, i) {
        var len = largos[i] + 80;
        l.style.strokeDasharray = len;
        l.style.strokeDashoffset = len * (1 - suave(limitar(pTrazo * 1.15 - i * .04, 0, 1)));
      });
      clave.style.opacity = String(1 - limitar(pCurva * 2, 0, 1));
      clave.style.transform = "translateX(" + (-30 * pCurva) + "px)";

      // 3. Caída del diente con aplastamiento al tocar las líneas
      var pc = limitar((t0 - T_CAIDA) / D_CAIDA, 0, 1);
      var y = BASE_Y, sx = 1, sy = 1;
      if (t0 < T_CAIDA) { y = -260; }
      else if (pc < 1) { y = lerp(-260, BASE_Y, pc * pc); sy = 1 + pc * .12; sx = 1 - pc * .08; }
      else {
        if (!golpe) { golpe = true; pulsar(9); }
        var pa = limitar((t0 - T_CAIDA - D_CAIDA) / 520, 0, 1); // rebote amortiguado
        var amort = Math.exp(-pa * 5) * Math.cos(pa * 14);
        sy = 1 - .18 * amort; sx = 1 + .14 * amort;
      }

      // 4. Tristeza → blanqueamiento → felicidad
      var f = suave(limitar((t0 - T_BRILLO - 250) / D_CARA, 0, 1));
      var pBrillo = limitar((t0 - T_BRILLO) / D_BRILLO, 0, 1);
      barrido.setAttribute("x", lerp(140, 520, suave(pBrillo)));
      barrido.style.opacity = pBrillo > 0 && pBrillo < 1 ? 1 : 0;
      // Saltito de alegría
      var pj = limitar((t0 - T_BRILLO - 650) / 600, 0, 1);
      if (pj > 0 && pj < 1) { y -= Math.sin(pj * Math.PI) * 34; sy *= 1 + Math.sin(pj * Math.PI) * .05; }
      if (pj >= 1 && !terminado && t0 > T_FIN) { pulsar(6); }

      cara(f, 0);
      lagrimaEn(f, t0);
      colocar(y, sx, sy, f < 1 ? lerp(-4, 0, f) * (t0 > T_CAIDA + D_CAIDA ? 1 : 0) : 0);

      if (t0 > T_FIN && !terminado) {
        terminado = true;
        destellos.forEach(function (st, k) { st.style.animation = "destello 2.8s " + (k * .3) + "s ease-in-out infinite"; });
        repetir.classList.add("visible");
        proxParpadeo = ahora + 1200;
      }
      raf = requestAnimationFrame(terminado ? reposo : cuadro);
    }

    // Reposo: flota, parpadea, sigue el puntero con la mirada
    function reposo(ahora) {
      faseVib = ahora / 1000 * 6;
      vibracion = vibracion.map(function (v) { return v * .955; });
      dibujarLineas(1);
      var y = BASE_Y + Math.sin(ahora / 900) * 4, sx = 1, sy = 1;
      if (ahora < saltoHasta) {
        var p = 1 - (saltoHasta - ahora) / 620;
        y -= Math.sin(p * Math.PI) * 40; sy = 1 + Math.sin(p * Math.PI) * .07; sx = 1 - Math.sin(p * Math.PI) * .04;
      }
      cara(1, parpadeo(ahora));
      lagrima.style.opacity = 0;
      colocar(y, sx, sy, Math.sin(ahora / 1300) * 1.5);
      raf = requestAnimationFrame(reposo);
    }

    function arrancar() {
      cancelAnimationFrame(raf);
      terminado = false; golpe = false; largos = [];
      destellos.forEach(function (st) { st.style.animation = "none"; st.style.opacity = 0; });
      repetir.classList.remove("visible");
      inicio = performance.now();
      raf = requestAnimationFrame(cuadro);
    }

    svg.addEventListener("pointermove", function (e) {
      var r = svg.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width * 600, py = (e.clientY - r.top) / r.height * 520;
      var dx = px - BASE_X, dy = py - (BASE_Y - 24), d = Math.hypot(dx, dy) || 1;
      mirar.x = dx / d * Math.min(4, d / 30); mirar.y = dy / d * Math.min(4, d / 30);
      if (!terminado || SIN_MOVIMIENTO) return;
      for (var i = 0; i < N; i++) {
        var g = geometria(i, 1);
        if (Math.abs(py - (g.y + g.cy) / 2) < 14) vibracion[i] = Math.max(vibracion[i], 7);
      }
    });
    svg.addEventListener("pointerleave", function () { mirar.x = mirar.y = 0; });
    gMov.addEventListener("click", function () {
      if (!terminado || SIN_MOVIMIENTO) return;
      saltoHasta = performance.now() + 620; pulsar(8);
    });
    repetir.addEventListener("click", arrancar);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        if (!terminado) return;
        cancelAnimationFrame(raf);
        if (e[0].isIntersecting) raf = requestAnimationFrame(reposo);
      }).observe(svg);
    }

    if (SIN_MOVIMIENTO) {
      dibujarLineas(1);
      clave.style.opacity = 0;
      cara(1, 0); lagrima.style.opacity = 0; barrido.style.opacity = 0;
      colocar(BASE_Y, 1, 1, 0);
      destellos.forEach(function (st) { st.style.opacity = 1; });
      return;
    }
    arrancar();
  }

  /* =========================================================
     Ruta del viaje: el avión avanza con el scroll
     ========================================================= */
  function iniciarRuta() {
    var ruta = $("#ruta"), svg = $("#rutaSvg");
    if (!ruta) return;
    var fondo = $("#rutaFondo"), linea = $("#rutaLinea"), avion = $("#avion");
    var dias = $$(".ruta__dias li", ruta);
    var L = 0, marcas = [];

    function recalcular() {
      var ancho = svg.getBoundingClientRect().width, alto = ruta.offsetHeight;
      svg.setAttribute("viewBox", "0 0 " + ancho + " " + alto);
      var izq = ancho * .22, der = ancho * .78;
      var pts = dias.map(function (li, i) { return { x: i % 2 ? der : izq, y: li.offsetTop + 34 }; });
      pts.unshift({ x: ancho / 2, y: 0 });
      var d = "M" + pts[0].x + "," + pts[0].y;
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
        d += " C" + a.x + "," + my + " " + b.x + "," + my + " " + b.x + "," + b.y;
      }
      fondo.setAttribute("d", d); linea.setAttribute("d", d);
      L = linea.getTotalLength();
      linea.style.strokeDasharray = L;
      // Longitud del trazo en la que se alcanza cada día
      marcas = pts.slice(1).map(function (p) {
        var lo = 0, hi = L;
        for (var k = 0; k < 24; k++) { var m = (lo + hi) / 2; if (linea.getPointAtLength(m).y < p.y) lo = m; else hi = m; }
        return lo;
      });
      actualizar();
    }

    function actualizar() {
      if (!L) return;
      var r = ruta.getBoundingClientRect();
      var p = limitar((window.innerHeight * .55 - r.top) / r.height, 0, 1);
      if (SIN_MOVIMIENTO) p = 1;
      var largo = L * p;
      linea.style.strokeDashoffset = L - largo;
      var a = linea.getPointAtLength(largo), b = linea.getPointAtLength(Math.min(L, largo + 1));
      var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90;
      avion.setAttribute("transform", "translate(" + a.x + "," + a.y + ") rotate(" + ang + ")");
      dias.forEach(function (li, i) { li.classList.toggle("alcanzado", largo >= marcas[i] - 2); });
    }

    window.__rutaRecalcular = recalcular;
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", recalcular);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(recalcular);
    recalcular();
  }

  /* =========================================================
     Guía de tono (blanqueamiento)
     ========================================================= */
  function iniciarTono() {
    var svg = $("#tonoDientes"), rango = $("#tonoRango"), nombre = $("#tonoNombre");
    if (!svg) return;
    var TONOS = [
      ["A4", "#d6bc8a"], ["A3.5", "#dfc796"], ["A3", "#e6d1a5"], ["A2", "#ecdab4"],
      ["A1", "#f1e4c6"], ["B1", "#f5ecd8"], ["BL2", "#f9f5ea"], ["BL1", "#ffffff"]
    ];
    var ANCHOS = [34, 40, 48, 48, 40, 34], x = 160 - (244 + 15) / 2, paths = [];
    ANCHOS.forEach(function (w) {
      var h = w * 1.5, cx = x + w / 2, r = w * .2;
      var d = "M" + (cx - w / 2) + "," + (14 + r) + " Q" + (cx - w / 2) + ",14 " + (cx - w / 2 + r) + ",14 H" + (cx + w / 2 - r) +
        " Q" + (cx + w / 2) + ",14 " + (cx + w / 2) + "," + (14 + r) + " V" + (14 + h * .58) +
        " Q" + (cx + w / 2) + "," + (14 + h) + " " + cx + "," + (14 + h) + " Q" + (cx - w / 2) + "," + (14 + h) + " " + (cx - w / 2) + "," + (14 + h * .58) + " Z";
      var p = el("path", { d: d }); svg.appendChild(p); paths.push(p);
      x += w + 3;
    });
    function pintar() {
      var tono = TONOS[Number(rango.value)];
      paths.forEach(function (p) { p.style.fill = tono[1]; });
      nombre.textContent = tono[0];
    }
    rango.addEventListener("input", pintar);
    pintar();
  }

  /* =========================================================
     Interacciones generales
     ========================================================= */
  function iniciarIdioma() {
    $$("[data-idioma]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (idioma === b.getAttribute("data-idioma")) return;
        idioma = b.getAttribute("data-idioma");
        try { localStorage.setItem("ariadent_idioma", idioma); } catch (e) {}
        pintarTodo();
        document.body.classList.add("titulo-listo");
      });
    });
  }

  function iniciarMenu() {
    var boton = $("#menuBoton"), menu = $("#menu");
    function cerrar() { menu.classList.remove("abierto"); boton.setAttribute("aria-expanded", "false"); }
    boton.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", String(abierto));
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", cerrar); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });

    // Resalta la sección activa
    if (!("IntersectionObserver" in window)) return;
    var enlaces = $$('a[href^="#"]', menu);
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        enlaces.forEach(function (a) { a.classList.toggle("activo", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    enlaces.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) obs.observe(s); });
  }

  function iniciarScroll() {
    var cab = $("#cabecera"), barra = $("#progreso"), wa = $(".wa-flotante"), hero = $("#inicio");
    var ultimo = 0, pendiente = false;
    function revisar() {
      pendiente = false;
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      cab.classList.toggle("es-fija", y > 8);
      cab.classList.toggle("oculta", y > 600 && y > ultimo && !$("#menu").classList.contains("abierto"));
      barra.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      wa.classList.toggle("visible", y > hero.offsetHeight * .5);
      ultimo = y;
    }
    window.addEventListener("scroll", function () {
      if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); }
    }, { passive: true });
    revisar();
  }

  function iniciarFaq() {
    // Abre y cierra con altura animada
    $("#listaFaq").addEventListener("click", function (e) {
      var sum = e.target.closest("summary");
      if (!sum || SIN_MOVIMIENTO) return;
      e.preventDefault();
      var det = sum.parentNode, cuerpo = $(".faq__respuesta", det);
      if (det.open) {
        cuerpo.style.height = cuerpo.scrollHeight + "px";
        requestAnimationFrame(function () { cuerpo.style.height = "0px"; });
        cuerpo.addEventListener("transitionend", function fin() {
          det.open = false; cuerpo.style.height = ""; cuerpo.removeEventListener("transitionend", fin);
        });
      } else {
        det.open = true;
        cuerpo.style.height = "0px";
        requestAnimationFrame(function () { cuerpo.style.height = cuerpo.scrollHeight + "px"; });
        cuerpo.addEventListener("transitionend", function fin() {
          cuerpo.style.height = "auto"; cuerpo.removeEventListener("transitionend", fin);
        });
      }
    });
  }

  function iniciarVisor() {
    var visor = $("#visor"), img = $("#visorImg"), texto = $("#visorTexto");
    if (!visor || typeof visor.showModal !== "function") return;
    $("#galeria").addEventListener("click", function (e) {
      var item = e.target.closest(".galeria__item");
      if (!item) return;
      var g = activos(datos.galeria)[Number(item.getAttribute("data-i"))];
      if (!g) return;
      img.src = g.imagen; img.alt = campo(g, "texto"); texto.textContent = campo(g, "texto");
      visor.showModal();
    });
    $("#visorCerrar").addEventListener("click", function () { visor.close(); });
    visor.addEventListener("click", function (e) { if (e.target === visor) visor.close(); });
  }

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    $("#anio").textContent = "© " + new Date().getFullYear();
    capturarEspanol();
    pintarTodo();
    iniciarIdioma();
    iniciarMenu();
    iniciarScroll();
    iniciarFaq();
    iniciarVisor();
    iniciarTono();
    iniciarRuta();
    iniciarSonrisa();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.body.classList.add("titulo-listo"); });
    });
    if (CONFIG.API_URL) cargar().then(function (d) { datos = d; pintarTodo(); });
  });
})();
