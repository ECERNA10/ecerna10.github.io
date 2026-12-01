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
  { tipo: "foto", archivo: "galeria/fotos/campo-alteracion-2026-08.jpg", titulo: "Recorrido de mapeo entre afloramientos alterados", titulo_en: "Mapping traverse across altered outcrops", lugar: "Andes centrales, Perú", fecha: "Agosto 2026" },
  { tipo: "foto", archivo: "galeria/fotos/eli-campo-nevada-2026-01.jpg", titulo: "Listo para salir al campo después de una nevada", titulo_en: "Ready for fieldwork after a snowfall", lugar: "Andes centrales, Perú", fecha: "Enero 2026" },
  { tipo: "foto", archivo: "galeria/fotos/martillo-laguna-2025-12.jpg", titulo: "Martillo de geólogo sobre el afloramiento, con laguna glaciar al fondo", titulo_en: "Rock hammer on the outcrop, with a glacial lake below", lugar: "Andes centrales, Perú", fecha: "Diciembre 2025" },
  { tipo: "foto", archivo: "galeria/fotos/cartografia-gps-2025-08.jpg", titulo: "Cartografía geológica con GPS y plano topográfico", titulo_en: "Geological mapping with GPS and topographic base map", lugar: "Perú", fecha: "Agosto 2025" },
  { tipo: "foto", archivo: "galeria/fotos/laguna-glaciar-2025-12.jpg", titulo: "Laguna glaciar al pie de la cordillera nevada", titulo_en: "Glacial lake beneath the snow-capped range", lugar: "Andes centrales, Perú", fecha: "Diciembre 2025" },
  { tipo: "foto", archivo: "galeria/fotos/laguna-reflejo-2026-08.jpg", titulo: "Laguna altoandina y cumbres nevadas", titulo_en: "High Andean lake and snowy peaks", lugar: "Andes centrales, Perú", fecha: "Agosto 2026" },
  { tipo: "foto", archivo: "galeria/fotos/ladera-nevada-2026-08.jpg", titulo: "Ladera de detritos y cumbres nevadas", titulo_en: "Scree slope and snowy summits", lugar: "Andes centrales, Perú", fecha: "Agosto 2026" },
  { tipo: "foto", archivo: "galeria/fotos/laguna-turquesa-2025-12.jpg", titulo: "Laguna turquesa bajo un cielo despejado", titulo_en: "Turquoise lake under clear skies", lugar: "Andes centrales, Perú", fecha: "Diciembre 2025" },
  { tipo: "foto", archivo: "galeria/fotos/camino-nevada-2026-02.jpg", titulo: "Camino al campo en temporada de nevadas", titulo_en: "On the road to the field in the snow season", lugar: "Andes centrales, Perú", fecha: "Febrero 2026" },
];
