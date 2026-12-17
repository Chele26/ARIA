# AriaDent: landing page

Sitio estático (HTML, CSS y JavaScript, sin dependencias). Se sube tal cual a cualquier hosting.

## Estructura

```
index.html                 Página
assets/css/estilos.css     Estilos (colores y tipografías del manual de marca)
assets/js/config.js        URL del panel de Apps Script (vacía por ahora)
assets/js/app.js           Pinta promociones, tratamientos, paquetes y galería; idioma ES/EN
data/contenido.js          Contenido editable (respaldo cuando el panel no responde)
assets/img/marca/          Logo, isotipo, wordmark y favicon en SVG (extraídos del manual)
assets/img/clinica/        Fotos de la clínica, renombradas y optimizadas
```

## Qué edita el panel (Apps Script)

El panel debe devolver en `GET {API_URL}?accion=contenido` un JSON con la misma
forma que `data/contenido.js`:

- `clinica`: datos de contacto, dirección y horario
- `promociones[]`: titulo, descripcion, precio, precio_antes, vigencia, imagen, activo
- `servicios[]`: nombre, detalle, activo
- `paquetes_extranjeros[]`: nombre, duracion, ideal, incluye[], precio, destacado, activo
- `galeria[]`: imagen, texto, activo (también alimenta la cinta de fotos)
- `faq[]`: pregunta, respuesta, activo

Los campos `*_en` son opcionales (versión en inglés). `activo: false` oculta sin borrar.
`precio: null` muestra "Precio a consultar".

Cuando el panel esté publicado, pegar la URL del Web App en `assets/js/config.js`.
Si el panel falla o tarda más de 4 s, la página usa `data/contenido.js`.

## Datos pendientes de confirmar con la clínica

- Dirección exacta y enlace de Google Maps (`clinica.direccion`, `clinica.mapa_url`)
- Horario de atención
- Lista final de tratamientos
- Precios de promociones y paquetes
