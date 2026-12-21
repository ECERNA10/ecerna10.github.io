/*
  GALERÍA DE FOTOS Y VIDEOS
  Para publicar algo nuevo:
    1) Sube la foto a la carpeta galeria/fotos (de preferencia de unos 1800 px de ancho).
    2) Copia una línea de ejemplo, pégala arriba de la lista y cambia los datos.
  Lo que está más arriba aparece primero. "titulo_en" es el título en inglés (opcional).

  "cat" es la categoría del filtro: "campo", "muestras", "paisajes" o "viajes".

  FOTO:          { tipo: "foto",  cat: "campo", archivo: "galeria/fotos/NOMBRE.jpg", titulo: "...", titulo_en: "...", lugar: "...", fecha: "2026" },
  VIDEO YOUTUBE: { tipo: "video", cat: "campo", youtube: "CODIGO_DEL_VIDEO", titulo: "...", titulo_en: "...", lugar: "...", fecha: "2026" },
  VIDEO PROPIO:  { tipo: "video", cat: "campo", archivo: "galeria/videos/NOMBRE.mp4", titulo: "...", titulo_en: "...", lugar: "...", fecha: "2026" },

  El CODIGO_DEL_VIDEO de YouTube es lo que va después de "v=" en el enlace
  (https://www.youtube.com/watch?v=ABC123xyz  ->  "ABC123xyz").
  Para videos largos usa YouTube: GitHub acepta archivos de hasta 100 MB.
  Consejo: no publiques fotos con datos o planos de la empresa donde trabajas.
*/
const GALERIA = [
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/geiser-2024-09.jpg", titulo: "Junto a un géiser durante la transecta de pórfidos de cobre", titulo_en: "Beside a geyser on the porphyry copper field trip", lugar: "Sur del Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/afloramiento-alterado-2024-05.jpg", titulo: "Afloramiento con alteración hidrotermal", titulo_en: "Hydrothermally altered outcrop", lugar: "Perú", fecha: "Mayo 2024" },
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/campo-alteracion-2026-08.jpg", titulo: "Recorrido de mapeo entre afloramientos alterados", titulo_en: "Mapping traverse across altered outcrops", lugar: "Andes centrales, Perú", fecha: "Agosto 2026" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/seg-uni-geiser-2024-09.jpg", titulo: "SEG Student Chapter UNI en la transecta de pórfidos de cobre", titulo_en: "SEG Student Chapter UNI on the porphyry copper field trip", lugar: "Sur del Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/brecha-2024-09.jpg", titulo: "Muestra de brecha con clastos bandeados", titulo_en: "Breccia sample with banded clasts", lugar: "Sur del Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/visita-tajo-2024-09.jpg", titulo: "Visita técnica a un tajo abierto de pórfido de cobre", titulo_en: "Technical visit to a porphyry copper open pit", lugar: "Sur del Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/martillo-laguna-2025-12.jpg", titulo: "Martillo de geólogo sobre el afloramiento, con laguna glaciar al fondo", titulo_en: "Rock hammer on the outcrop, with a glacial lake below", lugar: "Andes centrales, Perú", fecha: "Diciembre 2025" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/oxidos-cobre-2024-07.jpg", titulo: "Muestra con óxidos de cobre", titulo_en: "Sample with copper oxides", lugar: "Perú", fecha: "Julio 2024" },
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/eli-campo-nevada-2026-01.jpg", titulo: "Listo para salir al campo después de una nevada", titulo_en: "Ready for fieldwork after a snowfall", lugar: "Andes centrales, Perú", fecha: "Enero 2026" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/laguna-glaciar-2025-12.jpg", titulo: "Laguna glaciar al pie de la cordillera nevada", titulo_en: "Glacial lake beneath the snow-capped range", lugar: "Andes centrales, Perú", fecha: "Diciembre 2025" },
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/recorrido-sur-2024-09.jpg", titulo: "Recorrido de campo al pie de una meseta", titulo_en: "Field traverse below a mesa", lugar: "Sur del Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/cartografia-gps-2025-08.jpg", titulo: "Cartografía geológica con GPS y plano topográfico", titulo_en: "Geological mapping with GPS and topographic base map", lugar: "Perú", fecha: "Agosto 2025" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/parada-transecta-2024-09.jpg", titulo: "Parada de la transecta: explicación geológica en campo", titulo_en: "Field trip stop: geological explanation on site", lugar: "Sur del Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/laguna-reflejo-2026-08.jpg", titulo: "Laguna altoandina y cumbres nevadas", titulo_en: "High Andean lake and snowy peaks", lugar: "Andes centrales, Perú", fecha: "Agosto 2026" },
  { tipo: "foto", cat: "campo", archivo: "galeria/fotos/listo-campo-2024-05.jpg", titulo: "Equipado para una jornada de mapeo", titulo_en: "Geared up for a day of mapping", lugar: "Perú", fecha: "Mayo 2024" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/machu-picchu-2024-09.jpg", titulo: "Machu Picchu", titulo_en: "Machu Picchu", lugar: "Cusco, Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/ladera-nevada-2026-08.jpg", titulo: "Ladera de detritos y cumbres nevadas", titulo_en: "Scree slope and snowy summits", lugar: "Andes centrales, Perú", fecha: "Agosto 2026" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/visita-tajo-selfie-2024-09.jpg", titulo: "En la visita técnica al tajo", titulo_en: "On the open pit technical visit", lugar: "Sur del Perú", fecha: "Septiembre 2024" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/campamento-2025-04.jpg", titulo: "Campamento junto a restos arqueológicos en la sierra", titulo_en: "Camping by archaeological remains in the highlands", lugar: "Perú", fecha: "Abril 2025" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/laguna-turquesa-2025-12.jpg", titulo: "Laguna turquesa bajo un cielo despejado", titulo_en: "Turquoise lake under clear skies", lugar: "Andes centrales, Perú", fecha: "Diciembre 2025" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/amanecer-carpa-2025-04.jpg", titulo: "Amanecer desde la carpa", titulo_en: "Sunrise from the tent", lugar: "Perú", fecha: "Abril 2025" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/laguna-nevada-2025-10.jpg", titulo: "Mañana nevada junto a la laguna", titulo_en: "Snowy morning by the lake", lugar: "Andes centrales, Perú", fecha: "Octubre 2025" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/cerro-nevado-2025-11.jpg", titulo: "Cerro cubierto de nieve bajo cielo de tormenta", titulo_en: "Snow-covered hill under a stormy sky", lugar: "Andes centrales, Perú", fecha: "Noviembre 2025" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/camino-nevada-2026-02.jpg", titulo: "Camino al campo en temporada de nevadas", titulo_en: "On the road to the field in the snow season", lugar: "Andes centrales, Perú", fecha: "Febrero 2026" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/altiplanicie-nevada-2024-06.jpg", titulo: "Altiplanicie nevada", titulo_en: "Snow-covered high plateau", lugar: "Perú", fecha: "Junio 2024" },
  { tipo: "foto", cat: "paisajes", archivo: "galeria/fotos/camino-tormenta-2024-05.jpg", titulo: "Camino de campo bajo nubes de tormenta", titulo_en: "Field road under storm clouds", lugar: "Perú", fecha: "Mayo 2024" },
  { tipo: "foto", cat: "viajes", archivo: "galeria/fotos/descanso-valle-2024-12.jpg", titulo: "Descanso en un valle interandino", titulo_en: "A break in an inter-Andean valley", lugar: "Perú", fecha: "Diciembre 2024" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/venilla-b-antapaccay.jpg", titulo: "Venilla tipo B de calcopirita y bornita que corta y reabre una venilla tipo A", titulo_en: "B-type chalcopyrite-bornite veinlet cutting and reopening an A-type veinlet", lugar: "Antapaccay, Perú", fecha: "Colección CIDM-UNI" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/venilla-bmq-toromocho.jpg", titulo: "Venilla bandeada de cuarzo y molibdenita (BMQ)", titulo_en: "Banded quartz-molybdenite (BMQ) veinlet", lugar: "Toromocho, Perú", fecha: "Colección CIDM-UNI" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/venilla-dq-toromocho.jpg", titulo: "Venilla de cuarzo profundo (DQ) cortada por una venilla tipo B", titulo_en: "Deep quartz (DQ) veinlet cut by a B-type veinlet", lugar: "Toromocho, Perú", fecha: "Colección CIDM-UNI" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/venillas-a-chuquicamata.jpg", titulo: "Venillas tipo A en roca con alteración potásica", titulo_en: "A-type veinlets in potassically altered rock", lugar: "Chuquicamata, Chile", fecha: "Colección CIDM-UNI" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/venilla-d-chuquicamata.jpg", titulo: "Venilla tipo D con cuarzo, turmalina, pirita y sericita", titulo_en: "D-type veinlet with quartz, tourmaline, pyrite and sericite", lugar: "Chuquicamata, Chile", fecha: "Colección CIDM-UNI" },
  { tipo: "foto", cat: "muestras", archivo: "galeria/fotos/venillas-a-antapaccay.jpg", titulo: "Stockwork de venillas irregulares de cuarzo tipo A", titulo_en: "Stockwork of irregular A-type quartz veinlets", lugar: "Antapaccay, Perú", fecha: "Colección CIDM-UNI" },
];
