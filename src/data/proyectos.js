// Proyectos de la web. Para añadir uno: crea su carpeta de fotos en
// src/assets/proyectos/<slug>/ (01.jpg, 02.jpg…) y añade una entrada aquí.
// El orden de esta lista es el orden de la portada (el primero, arriba).
// La dirección de cada proyecto es nando-go.com/<slug>/ (las mismas que en WordPress).
// `servicio` (opcional) es el servicio al que enlaza la ficha: el nombre de su archivo en src/content/servicios/.
// `tituloSeo` es el título para Google (con « · NANDO-GO» detrás, 60 caracteres como mucho);
// en la página se sigue viendo `titulo`. `descripcion` es la descripción para Google, en español.
// `alts` describe cada foto, en el mismo orden que los archivos (01.jpg, 02.jpg…).
// `intro: false` (opcional) deja el proyecto fuera de la rejilla de fotos del principio
// de la portada; sirve para los proyectos que solo tienen planos.

const fotos = import.meta.glob('../assets/proyectos/*/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

function fotosDe(slug) {
  return Object.keys(fotos)
    .filter((ruta) => ruta.includes(`/proyectos/${slug}/`))
    .sort()
    .map((ruta) => fotos[ruta]);
}

const lista = [
  {
    slug: 'casa-calle-tajo-sesena',
    carpeta: 'casa-calle-tajo-sesena',
    titulo: 'Casa en Calle Tajo',
    numero: '006',
    año: '2026',
    tituloSeo: 'Casa en Calle Tajo, obra nueva en Seseña',
    descripcion: 'Vivienda entre medianeras de 49 m² útiles en el casco antiguo de Seseña (Toledo): patio, terraza, fachadas de piedra arenisca y vigas de madera vistas.',
    alts: [
      'Patio delantero de grava y fachada principal de la casa, con piedra arenisca y un gran hueco acristalado (render)',
      'Salón bajo las vigas de madera vistas, con un sofá azul y un ventanal abierto al pueblo (render)',
      'Fachada trasera con la terraza elevada y su escalera, entre muros blancos (render)',
      'Cocina lineal con muebles blancos y de madera, y el comedor al fondo (render)',
      'Dormitorio bajo las vigas de madera, con cama de matrimonio y mesa de trabajo junto a la ventana (render)',
      'Baño con ducha de obra y mampara, paredes de piedra clara y mueble de lavabo de madera (render)',
      'Vista aérea de la casa entre medianeras: patio delantero, cubierta de teja inclinada y terraza trasera (render)',
    ],
    en: [
      'A terraced single-family house on an empty plot in the old town of Seseña, Toledo. There are caves beneath the plot, which shape the foundations.',
      'The house is compact: living room, kitchen, a bedroom with a walk-in wardrobe, bathroom and entrance hall in 49 m² of usable floor area, with a front patio and a rear terrace. The facades are clad in sandstone and, inside, exposed timber beams run under the pitched roof, with a skylight.',
    ],
    es: [
      'Una vivienda unifamiliar entre medianeras en una parcela vacía del casco antiguo de Seseña. Bajo la parcela hay cuevas, que condicionan la cimentación.',
      'La casa es compacta: salón, cocina, un dormitorio con vestidor, baño y recibidor en 49 m² útiles, con un patio delantero y una terraza trasera. Fachadas de piedra arenisca y, dentro, vigas de madera vistas bajo la cubierta inclinada, con un lucernario.',
    ],
    datos: [
      ['Year', '2026'],
      ['Location', 'Seseña, Toledo'],
      ['Type', 'New-build terraced house'],
      ['Status', 'Execution project'],
      ['Plot', '153.66 m²'],
      ['Area', '49 m² usable'],
      ['Images', 'Studio renders'],
    ],
    mapa: 'Seseña, Toledo',
    servicio: 'obra-nueva-vivienda-madrid',
  },
  {
    slug: 'vivienda-prefabricada-sesena',
    carpeta: 'vivienda-prefabricada-sesena',
    titulo: 'Vivienda prefabricada en Seseña',
    tituloCorto: 'Vivienda prefabricada',
    numero: '005',
    año: '2026',
    intro: false,
    tituloSeo: 'Vivienda prefabricada de una planta en Seseña',
    descripcion: 'Proyecto de una vivienda aislada de una planta en Seseña (Toledo) con sistema prefabricado: cuatro dormitorios, dos baños y salón con cocina de casi 33 m².',
    alts: [
      'Planta de distribución con cotas y superficies: cuatro dormitorios, dos baños y salón con cocina y comedor',
      'Sección transversal con la cubierta de teja a dos aguas, el forjado sanitario y la cimentación',
      'Alzados longitudinales norte y sur de la vivienda, de una sola planta',
      'Detalle constructivo de la envolvente, de la cubierta a la cimentación',
    ],
    en: [
      'Design for a detached, single-storey family house in Seseña, Toledo, built with a prefabricated system. The plan holds four bedrooms, two bathrooms and a living room with kitchen and dining area of almost 33 m².',
      'The set of drawings covers the floor plan with dimensions and areas, the sections, the elevations and the construction details of the envelope, from the roof down to the foundations.',
    ],
    es: [
      'Proyecto de una vivienda unifamiliar aislada, de una sola planta, resuelta con un sistema prefabricado. La planta reúne cuatro dormitorios, dos baños y un salón con cocina y comedor de casi 33 m².',
      'El juego de planos recoge la planta de distribución con cotas y superficies, las secciones, los alzados y los detalles constructivos de la envolvente, de la cubierta a la cimentación.',
    ],
    datos: [
      ['Year', '2026'],
      ['Location', 'Seseña, Toledo'],
      ['Type', 'Detached single-storey house'],
      ['System', 'Prefabricated'],
      ['Status', 'Project'],
      ['Images', 'Project drawings'],
    ],
    mapa: 'Seseña, Toledo',
    servicio: 'obra-nueva-vivienda-madrid',
  },
  {
    slug: 'oficina-en-amparo',
    carpeta: 'oficina-en-amparo',
    titulo: 'Oficina en Amparo',
    numero: '004',
    año: '2025',
    tituloSeo: 'Oficina en Amparo, reforma de local en Madrid',
    descripcion: 'Reforma de un local de 36 m² a pie de calle en Madrid convertido en oficina: mobiliario a medida, techo metálico suspendido y suelo de terrazo azul.',
    alts: [
      'Fachada del local en la calle del Amparo, con las puertas metálicas cerradas',
      'Fachada del local con las puertas abiertas y la nueva carpintería de vidrio',
      'Entrada a la oficina desde la calle, con el suelo de terrazo azul al fondo',
      'Interior de la oficina: mesas a medida en ángulo, techo metálico suspendido y suelo de terrazo azul',
      'Puesto de trabajo junto al hueco de fachada, con cortinas azules y luz lineal en el techo',
      'Detalle del techo metálico suspendido con la luz lineal y la cortina azul',
      'Zona del fondo con la pequeña cocina, banquetas azules y paso al baño',
      'Axonometría del mobiliario a medida de la oficina',
      'Planta del local, estrecho y profundo, con la zona de trabajo en azul',
      'Planta de detalle de la zona de trabajo con las mesas en ángulo',
    ],
    en: [
      'This project transforms a small street-level premises in a traditional Madrid building into a compact, fully functional office. With only 36 m² arranged as a narrow, deep sequence of rooms, the challenge was to make every metre count without losing a sense of openness and light.',
      'The space is organised as a linear sequence: the workspace opens onto the street, while the rear rooms hold the service areas, a kitchenette and a bathroom. In the office, custom-built furniture runs along the walls: angled desks fold around the workstations, and shelves with integrated lighting and low storage units keep everything within reach while leaving the circulation clear.',
      'A suspended metal ceiling with linear lighting runs the length of the room, lowering the scale of the space and spreading light evenly. Underfoot, a blue terrazzo floor ties the project together, echoed in the curtains and furniture. The original facade opening is kept and fitted with a new frame, connecting the office with the street while respecting the character of the building.',
    ],
    es: [
      'El proyecto transforma un pequeño local a pie de calle, en un edificio tradicional de Madrid, en una oficina compacta y completamente funcional. Con solo 36 m² organizados como una secuencia de estancias estrecha y profunda, el reto era aprovechar cada metro sin perder la sensación de amplitud y luz.',
      'El espacio se organiza de forma lineal: la zona de trabajo se abre a la calle y las estancias del fondo acogen los servicios, una pequeña cocina y el baño. En la oficina, el mobiliario a medida recorre los muros: mesas en ángulo que se pliegan alrededor de los puestos de trabajo, estantes con iluminación integrada y muebles bajos de almacenaje que lo mantienen todo a mano y dejan libre la circulación.',
      'Un techo metálico suspendido con iluminación lineal recorre la estancia, ajusta la escala del espacio y reparte la luz de forma homogénea. En el suelo, un terrazo azul da unidad al proyecto y se repite en las cortinas y el mobiliario. Se conserva el hueco original de fachada con una nueva carpintería, que conecta la oficina con la calle respetando el carácter del edificio.',
    ],
    datos: [
      ['Year', '2025'],
      ['Location', 'Madrid'],
      ['Type', 'Office Renovation'],
      ['Status', 'Built'],
      ['Area', '36 m²'],
      ['Client', 'Private'],
      ['Photographs', 'Guillermo Guisasola'],
    ],
    mapa: 'Calle del Amparo, Madrid',
    servicio: 'diseno-oficinas-locales-madrid',
  },
  {
    slug: 'chivas-scrapworld-barcelona-pavilion',
    carpeta: 'chivas-barcelona-pavilion',
    titulo: 'Chivas / Scrapworld Barcelona Pavilion',
    tituloCorto: 'Chivas Barcelona Pavilion',
    numero: '003',
    año: '2023',
    tituloSeo: 'Pabellón de Chivas para Scrapworld Barcelona',
    descripcion: 'Stand y escenario efímeros para Scrapworld Barcelona y Chivas en la Fira de Barcelona, inspirados en el vaso de whisky y la noche barcelonesa.',
    alts: [
      'Barra del pabellón de Chivas, con frente de pirámides doradas y cortinas rojas',
      'Detalle de la barra con botellas de Chivas Regal y el frente facetado dorado',
      'DJ en la cabina del pabellón, delante del logotipo de Scrapworld y Chivas',
      'Paso entre la fachada negra facetada y las cortinas rojas del interior',
      'Exterior del pabellón en la Fira de Barcelona: muro curvo negro de pirámides con el logotipo',
      'Detalle de la fachada negra de pirámides con los logotipos de Scrapworld y Chivas Regal',
      'Escenario principal del pabellón, con cortinas rojas y equipo de sonido',
      'Interior del pabellón con cortinas rojas y papeles esparcidos por el suelo',
      'Vista cenital del pabellón: el recinto ovalado de cortinas rojas dentro del muro negro',
      'Planta del pabellón con el recinto ovalado y el escenario',
      'Axonometría del pabellón con el muro facetado y el interior de cortinas',
      'Esquema de la forma en planta del pabellón, un óvalo que se abre',
      'Diagrama de cómo se genera la forma: del círculo al muro facetado ovalado',
    ],
    en: [
      'For the Scrapworld Barcelona Event, in collaboration with its sponsor, Chivas, we designed an ephemeral stand and stage that draws on two iconic influences: the timelessness of the whisky glass and the vibrancy of Barcelona’s nightlife.',
      'The exterior of the structure features a distinctive geometric pattern inspired by the triangulated facets of a classic whisky glass, creating a sleek, textured surface with divots that play with depth and shadow. This dynamic facade evokes the refinement and craftsmanship of the whisky culture, offering a visually striking contrast against the backdrop of the event.',
      'Upon entering, guests are enveloped by the dramatic interior, where deep red curtains drape the space, reminiscent of the intensity found in both clubs and other venues. The combination of soft, flowing fabric and the sharp, angular exterior creates a unique sensory experience, blending sophistication with the pulsating atmosphere of Barcelona’s nightlife.',
      'This provided a space for musical acts on the main stage and, in between events, a space for visitors to experience the collaboration between Scrapworld and Chivas in a club-like space with a curated set of DJs.',
    ],
    es: [
      'Para el evento Scrapworld Barcelona, en colaboración con su patrocinador Chivas, diseñamos un stand y escenario efímeros que se inspiran en dos influencias icónicas: la atemporalidad del vaso de whisky y la vibrante vida nocturna de Barcelona.',
      'El exterior de la estructura presenta un distintivo patrón geométrico inspirado en las facetas trianguladas de un clásico vaso de whisky, creando una superficie elegante y texturizada con pirámides que juegan con la profundidad y las sombras. Esta fachada dinámica evoca la sofisticación y el trabajo artesanal asociado a la cultura del whisky, ofreciendo un contraste visualmente impactante contra el telón de fondo del evento.',
      'Al entrar, los visitantes son envueltos por un interior dramático, donde gruesas cortinas rojas cubren el espacio, evocando la intensidad presente tanto en clubes como en otros locales nocturnos. La combinación de las telas suaves y fluidas con el exterior angular y afilado crea una experiencia sensorial única, fusionando la sofisticación con la atmósfera pulsante de la vida nocturna de Barcelona.',
      'Este espacio acogió tanto a los actos musicales en el escenario principal como, entre eventos, a los visitantes, quienes pudieron disfrutar de la colaboración entre Scrapworld y Chivas en un ambiente tipo club con una selección de DJs cuidadosamente curada.',
    ],
    datos: [
      ['Year', '2023'],
      ['Location', 'Fira de Barcelona'],
      ['Type', 'Ephemeral Architecture'],
      ['Status', 'Built'],
      ['Area', '60 m²'],
      ['Client', 'Scrapworld + Chivas'],
      ['Collaborator', 'Guillermo Guisasola, Alberto and Power'],
      ['Photographs', 'Guillermo Guisasola'],
    ],
    mapa: 'Fira Barcelona Montjuïc',
    servicio: 'arquitectura-efimera-stands-madrid',
  },
  {
    slug: 'house-in-bale',
    carpeta: 'house-in-bale',
    titulo: 'House in Bale',
    numero: '002',
    año: '2023',
    tituloSeo: 'House in Bale, reforma integral en Croacia',
    descripcion: 'Reforma integral de una casa de piedra en Bale, Croacia: se conserva el muro histórico y se inserta dentro una estructura de acero independiente.',
    alts: [
      'Escalera de acero verde y chimenea colgante negra junto al muro de piedra',
      'Escalera de caracol de acero verde contra el muro de piedra original',
      'Estancia con techo de vigas, muros de piedra y el baño en negro al fondo',
      'Exterior de la casa de piedra en Bale, Croacia, con contraventanas marrones',
      'Fachada de piedra con la puerta y la ventana originales, que se conservan',
      'Axonometría explotada: la nueva estructura de acero dentro de los muros de piedra',
      'Planta baja, con salón, comedor y cocina',
      'Planta primera',
      'Planta segunda',
    ],
    en: [
      'The project for this house is conceived as a harmonious blend of preservation and innovation. The design revolves around a simple yet impactful concept: maintaining the existing perimeter wall, while inserting an independent steel frame within. This approach honors the stringent conservation codes of the area by preserving the historical exterior, ensuring it remains unchanged and true to its context.',
      'Inside, the steel frame acts as a modern “living device,” creating a striking contrast between the old and the new. This contemporary structure generates dynamic and functional spaces that stand in deliberate juxtaposition to the traditional town and its architecture. The interior’s modernity offers a fresh perspective while respecting the heritage of the exterior.',
      'Casa Domani, serving as the local studio, played a key role in realizing this design, ensuring that the project is both sensitive to its surroundings and forward-thinking in its use of space.',
    ],
    es: [
      'El proyecto de esta casa se concibe como una armoniosa combinación de preservación e innovación. El diseño gira en torno a un concepto sencillo pero impactante: mantener el muro perimetral existente mientras se inserta una estructura de acero independiente en su interior. Este enfoque respeta los estrictos códigos de conservación de la zona, preservando el exterior histórico y asegurando que permanezca inalterado y fiel a su contexto.',
      'En el interior, la estructura de acero actúa como un “dispositivo habitacional” moderno, creando un contraste llamativo entre lo antiguo y lo nuevo. Esta intervención contemporánea genera espacios dinámicos y funcionales que se yuxtaponen deliberadamente a la arquitectura tradicional del pueblo. La modernidad del interior ofrece una nueva perspectiva, al mismo tiempo que respeta el legado del exterior.',
      'Casa Domani, como estudio local, desempeñó un papel clave en la realización de este diseño, asegurando que el proyecto sea sensible a su entorno y, a la vez, innovador en el uso del espacio.',
    ],
    datos: [
      ['Year', '2023'],
      ['Location', 'Bale, Croatia'],
      ['Type', 'Full Renovation'],
      ['Status', 'Built'],
      ['Area', '150 m²'],
      ['Client', 'Private'],
      ['Collaborator', 'Casa Domani'],
      ['Photographs', 'Self-photographed'],
    ],
    mapa: 'Bale, Croatia',
    servicio: 'reforma-integral-pisos-madrid',
  },
  {
    slug: 'scrapworld-house',
    carpeta: 'scrapworld-house',
    titulo: 'Scrapworld House',
    numero: '001',
    año: '2023',
    tituloSeo: 'Scrapworld House, stand efímero en Madrid',
    descripcion: 'Stand efímero de 64 m² para Scrapworld en el Pabellón de Cristal de Madrid, inspirado en la casa unifamiliar americana y la costa oeste de los 90.',
    alts: [
      'Porche del stand con camisetas colgadas y visitantes en el interior',
      'Scrapworld House en el Pabellón de Cristal: la casa verde sobre césped artificial',
      'Fachada de la casa verde con ventana, jardinera y el rótulo de Scrapworld',
      'Lateral del stand con grafiti, una palmera y césped artificial',
      'Entrada del stand con el rótulo de Scrapworld sobre la cubierta',
      'Axonometría de Scrapworld House, inspirada en la casa unifamiliar americana',
      'Planta del stand con la distribución interior',
      'Alzado del stand con el rótulo de Scrapworld',
      'Despiece de la isla de césped con su estructura de madera y el árbol',
    ],
    en: [
      'The design for this stand draws inspiration from the quintessential American single-family home, with a strong focus on evoking the vibrant, laid-back atmosphere of 90’s West Coast culture.',
      'The selection of materials and colors plays a pivotal role in shaping the overall concept. A soft palette of green and pink was purposefully chosen to contrast with the raw, textured surface of OSB (Oriented Strand Board). This deliberate juxtaposition mirrors the dynamics of streetwear culture, where elements not originally created for the fashion scene are appropriated and reimagined. Similarly, the design blends softness with ruggedness, creating a visual and conceptual parallel between architectural materiality and cultural reinvention.',
    ],
    es: [
      'El diseño de este stand se inspira en la casa unifamiliar estadounidense por excelencia, con un enfoque en evocar la icónica cultura de la costa oeste de los años 90.',
      'La elección de materiales y colores desempeña un papel fundamental en la concepción general. Se seleccionó una paleta suave de verde y rosa, que contrasta de manera deliberada con la superficie áspera y texturizada del OSB (tablero de virutas orientadas). Esta yuxtaposición intencionada refleja la dinámica de la cultura streetwear, donde elementos que no fueron creados inicialmente para la moda son apropiados y reinterpretados. De manera similar, el diseño mezcla suavidad y rudeza, creando un paralelismo visual y conceptual entre la materialidad arquitectónica y la reinvención cultural.',
    ],
    datos: [
      ['Year', '2023'],
      ['Location', 'Pabellón de Cristal, Madrid'],
      ['Type', 'Ephemeral Architecture'],
      ['Status', 'Built'],
      ['Area', '64 m²'],
      ['Client', 'Scrapworld'],
      ['Collaborator', 'Juan Villegas, Diana Fernández Pareja, Fran Ahedo, Buser'],
      ['Photographs', 'Self-photographed'],
    ],
    mapa: 'Pabellón de Cristal, Madrid',
    servicio: 'arquitectura-efimera-stands-madrid',
  },
];

export const proyectos = lista.map((p) => ({ ...p, fotos: fotosDe(p.carpeta) }));

// Datos del estudio (contacto, redes): están en src/data/estudio.js.
export { estudio } from './estudio.js';

// Equipo (sección TEAM de la portada). Para poner una foto: guárdala en
// src/assets/equipo/ (cuadrada, mínimo 800 px) y escribe su nombre en `foto`,
// por ejemplo foto: 'fernando.jpg'. Sin foto se muestra un recuadro con las iniciales.
export const equipo = [
  { nombre: 'Fernando González Piris', cargo: 'Founder & Architect', foto: '' },
  { nombre: 'Zeynep', cargo: 'Senior Architect', foto: '' },
];
