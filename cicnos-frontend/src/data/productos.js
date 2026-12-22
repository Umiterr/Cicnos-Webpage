// Número de WhatsApp con lada, solo dígitos. Vacío: WhatsApp pide elegir el contacto.
export const TEL = ''
// Mientras las fotos sean de muestra, el pie de página lo dice. Cámbialo a false con las fotos reales.
export const MUESTRA = true
export const OTRA = 'Otra medida'

// Para agregar un producto: copia un renglón, dale un id propio (minúsculas, sin acentos ni espacios)
// y pon sus fotos en public/img/ como <id>-440.webp (440 × 322 px) y <id>-640.webp (640 × 469 px).
// Para quitarlo: borra su renglón. Lo demás (tarjeta, hoja, mensaje de WhatsApp) sale de aquí.
export const CAT = [
  { id: 'decoracion', nom: 'Decoración', des: 'El toque personalizado que necesita tu hogar.', prods: [
    { id: 'cuadros', nom: 'Cuadros', des: 'Tu foto o ilustración, lista para la pared.', ops: ['15 × 15 cm', '40 × 30 cm', '50 × 50 cm', '80 × 70 cm', '1 × 1 m', '1.5 × 1 m', '2 × 1 m'] },
    { id: 'almohadas', nom: 'Almohadas', des: 'Para la sala, la cama o un regalo.', ops: ['30 × 20 cm', '40 × 30 cm', '50 × 50 cm', 'Funda para cama'] },
    { id: 'mantas', nom: 'Mantas decorativas', des: 'Tamaño estándar para sillón o cama.', ops: ['1.40 × 1 m'] },
    { id: 'sobrecamas', nom: 'Sobrecamas', des: 'También caminos de cama.', ops: ['Single', 'Queen', 'King', 'Camino de cama'] },
    { id: 'tapiz', nom: 'Tapiz para muebles', des: 'Renueva tus muebles con tu propio estampado.', ops: ['Bancos', 'Sillones', 'Sillas de oficina'] },
    { id: 'manteles', nom: 'Manteles y cortinas', des: 'Manteles divertidos para fiestas y cortinas originales.', ops: ['Mantel', 'Cortina'] },
    { id: 'bodas', nom: 'Bodas', des: 'Textiles para la mesa y recuerdos.', ops: ['Camino de mesa', 'Servilleta', 'Cubresilla', 'Recuerdos de boda'] },
  ] },
  { id: 'moda', nom: 'Moda', des: 'Tela impresa para que confecciones tus prendas, y piezas listas con tu diseño.', prods: [
    { id: 'playeras', nom: 'Playeras', des: 'Área de impresión de 45 × 30 cm.', ops: ['Impresión de 45 × 30 cm'] },
    { id: 'mascadas', nom: 'Mascadas', des: 'Con tu ilustración o estampado.', ops: ['30 cm × 1 m', '50 × 50 cm', '80 × 80 cm'] },
    { id: 'mandiles', nom: 'Mandiles', des: 'Solo logotipo o impresión completa.', ops: ['Con logotipo', 'Impresión completa'] },
    { id: 'metro', nom: 'Tela impresa', des: 'Por metro cuadrado, para confeccionar tus prendas.', ops: ['Por metro cuadrado'] },
    { id: 'patron', nom: 'Impresión por patrón', des: 'Tu diseño colocado en tu propio patrón.', ops: ['Con mi patrón'] },
    { id: 'camisas', nom: 'Detalles para camisas', des: 'Impresión para las piezas que resaltan.', ops: ['Bolsa', 'Cuello', 'Puños', 'Área de botones'] },
  ] },
  { id: 'publicidad', nom: 'Publicidad', des: 'Recursos en tela para que tu imagen destaque en expos y promociones.', prods: [
    { id: 'banderas', nom: 'Banderas', des: 'Tipo vela, tipo banner y estandartes.', ops: ['Vela, 2.5 m', 'Vela, 3 m', 'Tipo banner', 'Estandarte'] },
    { id: 'pared', nom: 'Pared gráfica', des: 'El fondo de tu stand o evento.', ops: ['2.5 × 2.5 m', '2.5 × 3 m'] },
    { id: 'corporativos', nom: 'Artículos corporativos', des: 'Textiles con tu logotipo para eventos e inauguraciones.', ops: ['Mantel con logotipo', 'Camino de mesa con logotipo', 'Banda de decán', 'Cinta de inauguración'] },
    { id: 'promocionales', nom: 'Artículos promocionales', des: 'Detalles con tu marca para regalar.', ops: ['Mouse pad', 'Cinta para gafete', 'Portavasos', 'Taza', 'Almohada'] },
    { id: 'oficinas', nom: 'Decoración para oficinas', des: 'Cuadros y tapiz con tu imagen corporativa.', ops: ['Cuadro decorativo', 'Cuadro institucional', 'Tapiz para muebles'] },
  ] },
]

// Telas de la portada: public/img/<img>-620.webp (620 × 756 px) y <img>-820.webp (820 × 1000 px).
export const LAMINAS = [
  { img: 'h-perro', t: 'Tu mascota', d: 'en un cuadro, una playera o una almohada', alt: 'Tela colgada con el retrato pintado de un perro gris' },
  { img: 'h-collage', t: 'Tus recuerdos', d: 'reunidos en una manta', alt: 'Tela colgada con un collage de retratos y paisajes' },
  { img: 'h-flor', t: 'Tu estampado', d: 'en cortinas, manteles o tela por metro', alt: 'Tela colgada con buganvilias pintadas' },
  { img: 'h-mar', t: 'Tu ilustración', d: 'en una mascada o una taza', alt: 'Tela colgada con flamencos al atardecer' },
]

export const PRODS = CAT.flatMap((c) => c.prods)
export const nombreDe = (id) => PRODS.find((p) => p.id === id)?.nom ?? id
export const juego = (n, a, b) => ({ src: `/img/${n}-${a}.webp`, srcSet: `/img/${n}-${a}.webp ${a}w, /img/${n}-${b}.webp ${b}w` })
