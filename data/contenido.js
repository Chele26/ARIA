/*
 * AriaDent: contenido editable de la landing.
 * --------------------------------------------------------------
 * Hoy este archivo es la fuente de datos. Cuando exista el panel en
 * Apps Script, la landing leerá el mismo formato JSON desde la URL
 * configurada en assets/js/config.js, y este archivo quedará como respaldo
 * si el panel no responde.
 *
 * Reglas del formato:
 *  - Los campos *_en son opcionales. Si faltan, se muestra el texto en español.
 *  - "activo": false oculta el elemento sin borrarlo.
 *  - "precio": null muestra "Precio a consultar".
 *  - Las imágenes pueden ser rutas locales (assets/img/...) o URLs públicas.
 */
window.ARIADENT_CONTENIDO = {
  clinica: {
    nombre: "AriaDent",
    descriptor: "Odontología Estética",
    doctora: "Dra. Stephanie Landaverde",
    titulo_doctora: "Doctora en cirugía dental",
    titulo_doctora_en: "Doctor of Dental Surgery",
    whatsapp: "50375894645",
    telefono_visible: "+503 7589 4645",
    instagram: "ariadentsv",
    correo: "clinicadra.landaverde08@gmail.com",
    // PENDIENTE: confirmar con la clínica
    direccion: "San Salvador, El Salvador",
    mapa_url: "",
    horario: [
      { dias: "Lunes a viernes", dias_en: "Monday to Friday", horas: "8:00 a. m. – 5:00 p. m." },
      { dias: "Sábado", dias_en: "Saturday", horas: "8:00 a. m. – 12:00 m." }
    ]
  },

  promociones: [
    {
      id: "promo-limpieza",
      activo: true,
      titulo: "Limpieza dental + evaluación",
      titulo_en: "Cleaning + check-up",
      descripcion: "Profilaxis completa y revisión con plan de tratamiento por escrito.",
      descripcion_en: "Full prophylaxis and exam with a written treatment plan.",
      precio: 35,
      precio_antes: 50,
      vigencia: "Hasta el 31 de enero",
      vigencia_en: "Until January 31",
      imagen: "assets/img/clinica/consultorio-unidad-dental-2.jpg"
    },
    {
      id: "promo-blanqueamiento",
      activo: true,
      titulo: "Blanqueamiento en consultorio",
      titulo_en: "In-office whitening",
      descripcion: "Una sesión con evaluación previa de sensibilidad.",
      descripcion_en: "One session with a prior sensitivity check.",
      precio: null,
      precio_antes: null,
      vigencia: "Cupos limitados en diciembre",
      vigencia_en: "Limited spots in December",
      imagen: "assets/img/clinica/consultorio-pared-ola.jpg"
    }
  ],

  servicios: [
    { activo: true, nombre: "Limpieza y profilaxis", nombre_en: "Cleaning & prophylaxis", detalle: "Remoción de sarro y pulido. La base de cualquier tratamiento estético.", detalle_en: "Tartar removal and polishing, the starting point for any cosmetic work." },
    { activo: true, nombre: "Blanqueamiento dental", nombre_en: "Teeth whitening", detalle: "En consultorio o con guardas para casa, según tu sensibilidad.", detalle_en: "In-office or take-home trays, depending on your sensitivity." },
    { activo: true, nombre: "Resinas estéticas", nombre_en: "Composite fillings", detalle: "Restauraciones del color de tu diente, sin metal.", detalle_en: "Tooth-colored, metal-free restorations." },
    { activo: true, nombre: "Carillas y diseño de sonrisa", nombre_en: "Veneers & smile design", detalle: "Planificamos forma, proporción y tono antes de tocar un diente.", detalle_en: "Shape, proportion and shade are planned before any tooth is touched." },
    { activo: true, nombre: "Cirugía oral y extracciones", nombre_en: "Oral surgery & extractions", detalle: "Incluye cordales, con indicaciones claras para la recuperación.", detalle_en: "Including wisdom teeth, with clear recovery instructions." },
    { activo: true, nombre: "Coronas y prótesis", nombre_en: "Crowns & prosthetics", detalle: "Para recuperar función y estética en piezas dañadas o perdidas.", detalle_en: "Restore function and appearance to damaged or missing teeth." }
  ],

  paquetes_extranjeros: [
    {
      id: "paquete-express",
      activo: true,
      nombre: "Sonrisa express",
      nombre_en: "Express smile",
      duracion: "2 a 3 días",
      duracion_en: "2 to 3 days",
      ideal: "Para una visita corta a El Salvador.",
      ideal_en: "For a short visit to El Salvador.",
      incluye: ["Evaluación y radiografías", "Limpieza profunda", "Blanqueamiento en consultorio", "Kit de cuidado para el viaje"],
      incluye_en: ["Exam and X-rays", "Deep cleaning", "In-office whitening", "Travel care kit"],
      precio: null,
      destacado: false
    },
    {
      id: "paquete-diseno",
      activo: true,
      nombre: "Diseño de sonrisa",
      nombre_en: "Smile design",
      duracion: "5 a 7 días",
      duracion_en: "5 to 7 days",
      ideal: "Para quien quiere un cambio visible antes de regresar.",
      ideal_en: "For a visible change before you fly home.",
      incluye: ["Planificación digital por videollamada", "Carillas de resina o porcelana", "Limpieza y blanqueamiento", "Control final antes del vuelo"],
      incluye_en: ["Digital planning by video call", "Composite or porcelain veneers", "Cleaning and whitening", "Final check before your flight"],
      precio: null,
      destacado: true
    },
    {
      id: "paquete-rehabilitacion",
      activo: true,
      nombre: "Rehabilitación completa",
      nombre_en: "Full rehabilitation",
      duracion: "Plan en 2 visitas",
      duracion_en: "Two-visit plan",
      ideal: "Para tratamientos que requieren cicatrización entre citas.",
      ideal_en: "For treatments that need healing time between visits.",
      incluye: ["Plan y presupuesto cerrados antes de viajar", "Cirugía, coronas o prótesis", "Citas agrupadas por visita", "Seguimiento por WhatsApp entre viajes"],
      incluye_en: ["Fixed plan and quote before you travel", "Surgery, crowns or prosthetics", "Appointments grouped per visit", "WhatsApp follow-up between trips"],
      precio: null,
      destacado: false
    }
  ],

  faq: [
    {
      activo: true,
      pregunta: "¿Cuántos días necesito quedarme?",
      pregunta_en: "How many days do I need to stay?",
      respuesta: "Depende del tratamiento. Una limpieza con blanqueamiento cabe en 2 o 3 días; un diseño de sonrisa suele tomar de 5 a 7. Te lo confirmamos después de la videollamada.",
      respuesta_en: "It depends on the treatment. Cleaning plus whitening fits in 2 to 3 days; a smile design usually takes 5 to 7. We confirm it after the video call."
    },
    {
      activo: true,
      pregunta: "¿Qué necesito enviar antes de viajar?",
      pregunta_en: "What should I send before I travel?",
      respuesta: "Fotos de tu sonrisa de frente y de perfil, y radiografías recientes si las tienes. Con eso preparamos la videollamada.",
      respuesta_en: "Front and side photos of your smile, plus recent X-rays if you have them. We use them to prepare the video call."
    },
    {
      activo: true,
      pregunta: "¿Cómo se paga?",
      pregunta_en: "How do I pay?",
      respuesta: "En dólares. Al cerrar tu plan te confirmamos las formas de pago y si se requiere un anticipo para reservar tus fechas.",
      respuesta_en: "In US dollars. When your plan is set we confirm payment methods and whether a deposit is needed to hold your dates."
    },
    {
      activo: true,
      pregunta: "¿Y si necesito un ajuste cuando ya regresé?",
      pregunta_en: "What if I need an adjustment after I'm back home?",
      respuesta: "Seguimos en contacto por WhatsApp. Revisamos fotos o videollamada y te decimos si se resuelve a distancia o en tu próxima visita.",
      respuesta_en: "We stay in touch on WhatsApp. We review photos or do a video call and tell you whether it can be handled remotely or on your next visit."
    },
    {
      activo: true,
      pregunta: "¿Me ayudan con hospedaje y transporte?",
      pregunta_en: "Can you help with lodging and transport?",
      respuesta: "Te compartimos opciones de hospedaje cerca de la clínica y te orientamos para moverte durante tu estadía.",
      respuesta_en: "We share lodging options near the clinic and help you plan how to get around during your stay."
    }
  ],

  galeria: [
    { activo: true, imagen: "assets/img/clinica/consultorio-panoramica-1.jpg", texto: "Consultorio principal", texto_en: "Main treatment room" },
    { activo: true, imagen: "assets/img/clinica/consultorio-vertical-1.jpg", texto: "Unidad dental", texto_en: "Dental unit" },
    { activo: true, imagen: "assets/img/clinica/pasillo-principal-2.jpg", texto: "Pasillo de acceso", texto_en: "Entrance hallway" },
    { activo: true, imagen: "assets/img/clinica/esterilizacion-instrumental-1.jpg", texto: "Instrumental esterilizado por paciente", texto_en: "Instruments sterilized per patient" },
    { activo: true, imagen: "assets/img/clinica/consultorio-gabinetes-1.jpg", texto: "Área de trabajo", texto_en: "Work area" },
    { activo: true, imagen: "assets/img/clinica/acceso-cuadros-bailarina.jpg", texto: "Recepción", texto_en: "Reception" },
    { activo: true, imagen: "assets/img/clinica/consultorio-unidad-dental-1.jpg", texto: "Sillón y lámpara", texto_en: "Chair and light" }
  ]
};
