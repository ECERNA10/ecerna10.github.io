/*
  GALERÍA DE FOTOS Y VIDEOS
  Para publicar algo nuevo, copia una línea de ejemplo, pégala arriba de la lista y cambia los datos.
  Lo que está más arriba aparece primero.

  FOTO:            { tipo: "foto",  archivo: "galeria/fotos/NOMBRE.jpg", titulo: "...", lugar: "...", fecha: "2026-12" },
  VIDEO YOUTUBE:   { tipo: "video", youtube: "CODIGO_DEL_VIDEO", titulo: "...", lugar: "...", fecha: "2026-12" },
  VIDEO PROPIO:    { tipo: "video", archivo: "galeria/videos/NOMBRE.mp4", titulo: "...", lugar: "...", fecha: "2026-12" },

  El CODIGO_DEL_VIDEO de YouTube es lo que va después de "v=" en el enlace
  (https://www.youtube.com/watch?v=ABC123xyz  ->  "ABC123xyz").
  Para videos largos usa YouTube: GitHub acepta archivos de hasta 100 MB.
*/
const GALERIA = [
  { tipo: "foto", archivo: "galeria/fotos/ejemplo-1.svg", titulo: "Ejemplo: mapeo geológico de superficie", lugar: "Domo de Yauli, Junín", fecha: "2026" },
  { tipo: "foto", archivo: "galeria/fotos/ejemplo-2.svg", titulo: "Ejemplo: logueo de testigos de perforación", lugar: "San Cristóbal-Carahuacra", fecha: "2026" },
  { tipo: "foto", archivo: "galeria/fotos/ejemplo-3.svg", titulo: "Ejemplo: plataforma de perforación", lugar: "Proyecto Lidia", fecha: "2026" },
];
