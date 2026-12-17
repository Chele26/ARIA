/*
 * Configuración de la landing.
 * API_URL: dejar vacío mientras no exista el panel de Apps Script.
 * Cuando esté publicado, pegar aquí la URL del Web App (termina en /exec).
 * La landing pedirá GET {API_URL}?accion=contenido y espera el mismo
 * formato que data/contenido.js. Si falla, usa data/contenido.js.
 */
window.ARIADENT_CONFIG = {
  API_URL: "",
  TIEMPO_ESPERA_MS: 4000,
  IDIOMA_POR_DEFECTO: "es"
};
