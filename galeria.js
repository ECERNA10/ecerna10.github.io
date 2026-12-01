/*
  GALERÍA DE FOTOS Y VIDEOS
  Para publicar algo nuevo, copia una línea de ejemplo, pégala arriba de la lista y cambia los datos.
  Lo que está más arriba aparece primero. "titulo_en" es el título en inglés (opcional).

  FOTO:          { tipo: "foto",  archivo: "galeria/fotos/NOMBRE.jpg", titulo: "...", titulo_en: "...", lugar: "...", fecha: "2026" },
  VIDEO YOUTUBE: { tipo: "video", youtube: "CODIGO_DEL_VIDEO", titulo: "...", titulo_en: "...", lugar: "...", fecha: "2026" },
  VIDEO PROPIO:  { tipo: "video", archivo: "galeria/videos/NOMBRE.mp4", titulo: "...", titulo_en: "...", lugar: "...", fecha: "2026" },

  El CODIGO_DEL_VIDEO de YouTube es lo que va después de "v=" en el enlace
  (https://www.youtube.com/watch?v=ABC123xyz  ->  "ABC123xyz").
  Para videos largos usa YouTube: GitHub acepta archivos de hasta 100 MB.
  Consejo: no publiques fotos de instalaciones o datos de la empresa donde trabajas.
*/
const GALERIA = [
  { tipo: "foto", archivo: "galeria/fotos/ejemplo-1.svg", titulo: "Ejemplo: cartografía geológica", titulo_en: "Example: geological mapping", lugar: "Andes centrales", fecha: "2026" },
  { tipo: "foto", archivo: "galeria/fotos/ejemplo-2.svg", titulo: "Ejemplo: afloramiento", titulo_en: "Example: outcrop", lugar: "Junín, Perú", fecha: "2026" },
  { tipo: "foto", archivo: "galeria/fotos/ejemplo-3.svg", titulo: "Ejemplo: trabajo de campo", titulo_en: "Example: fieldwork", lugar: "Perú", fecha: "2026" },
];
