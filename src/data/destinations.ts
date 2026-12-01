export type Region = "Patagonia" | "Cuyo" | "Norte" | "Litoral" | "Centro" | "Costa Atlántica";
export type Season = "Verano" | "Otoño" | "Invierno" | "Primavera";
export type TravelStyle = "Naturaleza" | "Aventura" | "Cultura" | "Gastronomía" | "Descanso" | "Familia" | "Fotografía";
export type BudgetProfile = "Económico" | "Intermedio" | "Alto";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Attraction {
  name: string;
  description: string;
  coordinates: Coordinates;
  estimatedDurationMinutes?: number;
  kind?: "point" | "route" | "area";
  locality?: string;
  sourceUrl?: string;
}

export interface Destination {
  slug: string;
  name: string;
  province: string;
  region: Region;
  image: string;
  description: string;
  overview: string;
  locationLabel: string;
  coordinates: Coordinates;
  mapBounds: [number, number, number, number];
  bestSeasons: Season[];
  suggestedStay: string;
  budgetProfile: BudgetProfile;
  travelStyles: TravelStyle[];
  howToGetThere: string;
  localExperience: string;
  planningAdvice: string[];
  attractions: Attraction[];
  officialSources: { label: string; url: string }[];
}

export const REGIONS: Region[] = ["Patagonia", "Cuyo", "Norte", "Litoral", "Centro", "Costa Atlántica"];
export const SEASONS: Season[] = ["Verano", "Otoño", "Invierno", "Primavera"];
export const TRAVEL_STYLES: TravelStyle[] = ["Naturaleza", "Aventura", "Cultura", "Gastronomía", "Descanso", "Familia", "Fotografía"];
export const BUDGET_PROFILES: BudgetProfile[] = ["Económico", "Intermedio", "Alto"];

export const DESTINATIONS: Destination[] = [
  {
    slug: "ushuaia",
    name: "Ushuaia",
    province: "Tierra del Fuego",
    region: "Patagonia",
    image: "/images/ushuaia.jpg",
    description: "Una ciudad austral entre montañas, bosques y el Canal Beagle. Su entorno combina navegación, senderos y paisajes subantárticos.",
    overview: "Ushuaia funciona como puerta de entrada a experiencias muy distintas: recorrer bosques y bahías del Parque Nacional Tierra del Fuego, navegar el Canal Beagle o conocer la historia de la ciudad. Las distancias, el clima cambiante y la disponibilidad estacional de algunas excursiones hacen conveniente organizar cada jornada con margen.",
    locationLabel: "Ushuaia y alrededores",
    coordinates: { lat: -54.8019, lng: -68.303 },
    mapBounds: [-68.58, -54.92, -68.08, -54.72],
    bestSeasons: ["Verano", "Otoño", "Invierno"],
    suggestedStay: "4 a 5 días",
    budgetProfile: "Alto",
    travelStyles: ["Naturaleza", "Aventura", "Cultura", "Familia"],
    howToGetThere: "La ciudad cuenta con aeropuerto y acceso terrestre por la Ruta Nacional 3. Para visitar áreas alejadas del centro, conviene revisar traslados, excursiones habilitadas y el estado de los caminos antes de salir.",
    localExperience: "Probá la gastronomía fueguina y reservá tiempo para caminar por la costanera y el centro. En las excursiones de navegación, respetá las indicaciones de los operadores y las áreas de protección de fauna.",
    planningAdvice: [
      "El clima puede cambiar varias veces durante el día: llevá abrigo impermeable incluso en verano.",
      "Confirmá horarios, cupos y condiciones de senderos en los canales oficiales antes de trasladarte.",
      "En el Parque Nacional, circulá por caminos y senderos habilitados y respetá las indicaciones de guardaparques."
    ],
    attractions: [
      { name: "Parque Nacional Tierra del Fuego", estimatedDurationMinutes: 300, kind: "area", locality: "Ushuaia / RN 3 sur", description: "Bosques, lagos, turberas y costa sobre el Canal Beagle; incluye senderos de distintas dificultades.", coordinates: { lat: -54.843, lng: -68.5 }, sourceUrl: "https://www.argentina.gob.ar/parquesnacionales/patagonia-austral/parque-nacional-tierra-del-fuego/actividades" },
      { name: "Bahía Lapataia", estimatedDurationMinutes: 60, kind: "point", locality: "Parque Nacional Tierra del Fuego", description: "Bahía y punto final de la Ruta Nacional 3 dentro del parque nacional.", coordinates: { lat: -54.855, lng: -68.535 }, sourceUrl: "https://www.argentina.gob.ar/parquesnacionales/patagonia-austral/parque-nacional-tierra-del-fuego/actividades" },
      { name: "Canal Beagle", estimatedDurationMinutes: 180, kind: "route", locality: "Puerto de Ushuaia", description: "Desde el puerto salen navegaciones hacia islas y el faro Les Éclaireurs.", coordinates: { lat: -54.808, lng: -68.295 }, sourceUrl: "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/navegar-por-el-canal-de-beagle" }
    ],
    officialSources: [
      { label: "Parque Nacional Tierra del Fuego", url: "https://www.argentina.gob.ar/parquesnacionales/patagonia-austral/parque-nacional-tierra-del-fuego/actividades" },
      { label: "Navegaciones por el Canal Beagle", url: "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/navegar-por-el-canal-de-beagle" }
    ]
  },
  {
    slug: "el-calafate",
    name: "El Calafate",
    province: "Santa Cruz",
    region: "Patagonia",
    image: "/images/el-calafate.jpg",
    description: "Base para conocer el Parque Nacional Los Glaciares y el imponente frente del glaciar Perito Moreno.",
    overview: "El Calafate es el punto de partida habitual para visitar el sector sur del Parque Nacional Los Glaciares. Las pasarelas del Perito Moreno permiten observar el glaciar desde distintos ángulos; también existen navegaciones y actividades guiadas sobre hielo que requieren reserva, condiciones adecuadas y prestadores habilitados.",
    locationLabel: "El Calafate y Parque Nacional Los Glaciares",
    coordinates: { lat: -50.3379, lng: -72.2648 },
    mapBounds: [-73.12, -50.55, -72.12, -50.22],
    bestSeasons: ["Primavera", "Verano", "Otoño"],
    suggestedStay: "3 a 4 días",
    budgetProfile: "Alto",
    travelStyles: ["Naturaleza", "Aventura", "Fotografía", "Familia"],
    howToGetThere: "El Calafate dispone de aeropuerto y terminal de ómnibus. El acceso al área del glaciar se realiza por ruta desde la ciudad; verificá transporte disponible, estado de la RP 11 y condiciones de ingreso al parque.",
    localExperience: "Reservá tiempo para recorrer la costanera del Lago Argentino y conocer la oferta gastronómica local. Las excursiones sobre el glaciar deben contratarse con operadores habilitados y no son actividades para improvisar.",
    planningAdvice: [
      "El glaciar se encuentra fuera del centro urbano: calculá el traslado de ida y vuelta como parte de la jornada.",
      "Consultá horarios, tarifas y servicios vigentes del Parque Nacional Los Glaciares antes de viajar.",
      "Llevá protección contra viento y lluvia; la sensación térmica puede ser baja incluso en meses templados."
    ],
    attractions: [
      { name: "Glaciar Perito Moreno", estimatedDurationMinutes: 240, kind: "area", locality: "Parque Nacional Los Glaciares - sector sur", description: "Frente glaciar y circuito de pasarelas y miradores dentro del Parque Nacional Los Glaciares.", coordinates: { lat: -50.476, lng: -73.034 }, sourceUrl: "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/hacer-senderismo-y-trekking-en-el-calafate" },
      { name: "Puerto Bajo de las Sombras", estimatedDurationMinutes: 150, kind: "point", locality: "Brazo Rico - sector del glaciar", description: "Punto de embarque de algunas navegaciones y actividades guiadas en el entorno del glaciar.", coordinates: { lat: -50.49, lng: -73.05 }, sourceUrl: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/caminar-sobre-el-glaciar-perito-moreno" },
      { name: "Costanera del Lago Argentino", estimatedDurationMinutes: 60, kind: "point", locality: "El Calafate", description: "Paseo junto al lago, cerca del área urbana de El Calafate.", coordinates: { lat: -50.34, lng: -72.25 } }
    ],
    officialSources: [
      { label: "Senderismo y trekking en El Calafate", url: "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/hacer-senderismo-y-trekking-en-el-calafate" },
      { label: "Cómo llegar al Parque Nacional Los Glaciares", url: "https://www.argentina.gob.ar/parquesnacionales/patagonia-austral/parque-nacional-los-glaciares/horarios-como-llegar" },
      { label: "Trekking sobre el glaciar Perito Moreno", url: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/caminar-sobre-el-glaciar-perito-moreno" }
    ]
  },
  {
    slug: "bariloche",
    name: "Bariloche",
    province: "Río Negro",
    region: "Patagonia",
    image: "/images/bariloche.jpg",
    description: "Lagos, bosques, cerros y una ciudad con propuestas gastronómicas y actividades durante todo el año.",
    overview: "Bariloche permite combinar recorridos urbanos con excursiones de montaña y circuitos panorámicos. El Circuito Chico conecta varios miradores y puntos de interés alrededor del lago Nahuel Huapi; el Cerro Campanario es una de las paradas más conocidas. En invierno, la nieve modifica la movilidad y la demanda de servicios.",
    locationLabel: "San Carlos de Bariloche y Circuito Chico",
    coordinates: { lat: -41.1335, lng: -71.3103 },
    mapBounds: [-71.62, -41.25, -71.18, -41.02],
    bestSeasons: ["Verano", "Otoño", "Invierno"],
    suggestedStay: "4 a 6 días",
    budgetProfile: "Intermedio",
    travelStyles: ["Naturaleza", "Aventura", "Gastronomía", "Familia"],
    howToGetThere: "Bariloche cuenta con aeropuerto, terminal de ómnibus y conexión por la Ruta Nacional 40. Para circuitos fuera del centro podés combinar transporte público, vehículo o excursiones; verificá frecuencias y condiciones según la temporada.",
    localExperience: "Sumá una parada gastronómica a los recorridos de montaña: la ciudad ofrece chocolate, cervezas, cocina regional y casas de té. Reservá con anticipación durante vacaciones y fines de semana largos.",
    planningAdvice: [
      "El Circuito Chico puede ocupar varias horas; no lo combines con demasiadas actividades el mismo día.",
      "Las aerosillas, refugios y centros de montaña pueden modificar horarios o cerrar por clima y mantenimiento.",
      "En invierno, verificá el estado de rutas y el equipamiento requerido para conducir con nieve o hielo."
    ],
    attractions: [
      { name: "Circuito Chico", estimatedDurationMinutes: 240, kind: "route", locality: "Circuito oeste de Bariloche", description: "Recorrido panorámico entre bosques, lagos, penínsulas y miradores; puede llevar medio día o más.", coordinates: { lat: -41.07, lng: -71.53 }, sourceUrl: "https://barilocheturismo.gob.ar/es/circuito-chico" },
      { name: "Cerro Campanario", estimatedDurationMinutes: 90, kind: "point", locality: "Circuito Chico", description: "Miradores panorámicos accesibles a pie o por aerosilla, sujeto a operación y clima.", coordinates: { lat: -41.088, lng: -71.542 }, sourceUrl: "https://barilocheturismo.gob.ar/es/actividades-cerro-campanario" },
      { name: "Centro Cívico", estimatedDurationMinutes: 60, kind: "point", locality: "Centro de Bariloche", description: "Punto de referencia urbano frente al lago Nahuel Huapi.", coordinates: { lat: -41.133, lng: -71.31 } },
      { name: "Cerro Catedral", estimatedDurationMinutes: 240, kind: "area", locality: "Villa Catedral", description: "Centro de montaña con actividades cuya oferta cambia según la época del año.", coordinates: { lat: -41.166, lng: -71.44 }, sourceUrl: "https://www.barilocheturismo.gob.ar/es/actividades-cerros" }
    ],
    officialSources: [
      { label: "Circuito Chico", url: "https://barilocheturismo.gob.ar/es/circuito-chico" },
      { label: "Cerro Campanario", url: "https://barilocheturismo.gob.ar/es/actividades-cerro-campanario" },
      { label: "Cerros de Bariloche", url: "https://www.barilocheturismo.gob.ar/es/actividades-cerros" }
    ]
  },
  {
    slug: "san-martin-de-los-andes",
    name: "San Martín de los Andes",
    province: "Neuquén",
    region: "Patagonia",
    image: "/images/san-martin-andes.jpg",
    description: "Una localidad de montaña a orillas del lago Lácar, ideal para explorar bosques, playas lacustres y la Ruta de los Siete Lagos.",
    overview: "San Martín de los Andes combina una escala urbana tranquila con acceso a lagos, senderos y áreas del Parque Nacional Lanín. La Ruta de los Siete Lagos es un recorrido escénico por la Ruta 40 que conecta los parques nacionales Lanín y Nahuel Huapi. Conviene decidir de antemano si se hará como excursión de día o como tramo de una ruta más extensa.",
    locationLabel: "San Martín de los Andes y Ruta de los Siete Lagos",
    coordinates: { lat: -40.157, lng: -71.353 },
    mapBounds: [-71.72, -40.45, -71.2, -40.08],
    bestSeasons: ["Verano", "Otoño", "Primavera"],
    suggestedStay: "3 a 5 días",
    budgetProfile: "Intermedio",
    travelStyles: ["Naturaleza", "Aventura", "Descanso", "Familia"],
    howToGetThere: "Se puede llegar por la Ruta Nacional 40 y mediante vuelos al aeropuerto Aviador Carlos Campos, sujeto a frecuencias. El transporte local y las excursiones permiten acceder a sectores cercanos; los recorridos más alejados requieren revisar caminos y servicios.",
    localExperience: "Disfrutá el entorno del lago Lácar y la gastronomía de montaña. En playas y áreas naturales, utilizá sectores habilitados y respetá las indicaciones de las comunidades y de Parques Nacionales.",
    planningAdvice: [
      "La Ruta de los Siete Lagos supera los 90 km: contá paradas, miradores y tiempos de conducción en la planificación.",
      "Antes de salir, verificá el estado de la Ruta 40, el clima y las condiciones de acceso a los lagos.",
      "En verano, los espacios de playa y estacionamiento pueden tener alta demanda."
    ],
    attractions: [
      { name: "Lago Lácar y costanera", estimatedDurationMinutes: 90, kind: "point", locality: "San Martín de los Andes", description: "Frente lacustre junto al centro de San Martín de los Andes.", coordinates: { lat: -40.16, lng: -71.36 }, sourceUrl: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/recorrer-el-parque-nacional-lanin" },
      { name: "Ruta de los Siete Lagos", estimatedDurationMinutes: 360, kind: "route", locality: "RN 40 - San Martín de los Andes a Villa La Angostura", description: "Tramo escénico de más de 96 km por la Ruta 40, con lagos y miradores.", coordinates: { lat: -40.29, lng: -71.5 }, sourceUrl: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/conducir-por-la-ruta-de-los-siete-lagos" },
      { name: "Quila Quina", estimatedDurationMinutes: 180, kind: "area", locality: "Lago Lácar", description: "Área de playa y naturaleza sobre el lago Lácar; consultá acceso y servicios antes de ir.", coordinates: { lat: -40.18, lng: -71.46 } },
      { name: "Parque Nacional Lanín", estimatedDurationMinutes: 240, kind: "area", locality: "San Martín de los Andes y alrededores", description: "Área protegida con bosques, lagos, senderos y actividades de montaña.", coordinates: { lat: -40.15, lng: -71.45 }, sourceUrl: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/recorrer-el-parque-nacional-lanin" }
    ],
    officialSources: [
      { label: "Ruta de los Siete Lagos", url: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/conducir-por-la-ruta-de-los-siete-lagos" },
      { label: "Parque Nacional Lanín", url: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/recorrer-el-parque-nacional-lanin" },
      { label: "Horarios y accesos al Parque Nacional Lanín", url: "https://www.argentina.gob.ar/parquesnacionales/regionpatagonia/parque-nacional-lanin/horarios-como-llegar" }
    ]
  },
  {
    slug: "mendoza",
    name: "Mendoza y la Cordillera",
    province: "Mendoza",
    region: "Cuyo",
    image: "/images/mendoza.jpg",
    description: "Vino, olivares, alta montaña y actividades al aire libre en un territorio de paisajes muy distintos.",
    overview: "Mendoza ofrece experiencias urbanas, enoturismo y excursiones de montaña. La ciudad puede funcionar como base para recorrer bodegas de distintas zonas, mientras que la Ruta Nacional 7 conduce hacia el Parque Provincial Aconcagua y otros paisajes cordilleranos. Las distancias entre valles y áreas de montaña son importantes: no conviene tratar la provincia como un único circuito compacto.",
    locationLabel: "Ciudad de Mendoza, bodegas y alta montaña",
    coordinates: { lat: -32.8895, lng: -68.8458 },
    mapBounds: [-70.12, -33.12, -68.65, -32.55],
    bestSeasons: ["Otoño", "Primavera", "Verano"],
    suggestedStay: "4 a 6 días",
    budgetProfile: "Intermedio",
    travelStyles: ["Gastronomía", "Naturaleza", "Aventura", "Cultura"],
    howToGetThere: "La ciudad de Mendoza cuenta con aeropuerto y conexión terrestre por rutas nacionales. Para visitar bodegas o alta montaña, verificá distancias, modalidad de traslado y condiciones de la Ruta Nacional 7.",
    localExperience: "Conocé la cultura vitivinícola con visitas reservadas en bodegas y probá productos regionales. Si vas a degustar vinos, organizá un traslado que no requiera conducir después.",
    planningAdvice: [
      "Separá las jornadas de bodegas de las excursiones de alta montaña: son zonas distintas y los traslados llevan tiempo.",
      "La altura y el clima pueden afectar las actividades cordilleranas; consultá pronósticos y recomendaciones oficiales.",
      "Para ingresar a sectores del Parque Provincial Aconcagua, revisá permisos, temporadas y condiciones vigentes."
    ],
    attractions: [
      { name: "Parque General San Martín", estimatedDurationMinutes: 120, kind: "area", locality: "Ciudad de Mendoza", description: "Gran espacio verde urbano con accesos a miradores y áreas recreativas.", coordinates: { lat: -32.88, lng: -68.875 } },
      { name: "Luján de Cuyo", estimatedDurationMinutes: 180, kind: "area", locality: "Luján de Cuyo", description: "Zona vitivinícola con bodegas y viñedos que requieren consultar modalidades de visita.", coordinates: { lat: -33.039, lng: -68.876 }, sourceUrl: "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/mendoza" },
      { name: "Parque Provincial Aconcagua - Horcones", estimatedDurationMinutes: 240, kind: "area", locality: "Ruta Nacional 7 - Horcones", description: "Acceso a senderos y miradores de montaña; las actividades y temporadas están reguladas.", coordinates: { lat: -32.653, lng: -70.067 }, sourceUrl: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/hacer-trekking-en-la-cumbre-de-america" }
    ],
    officialSources: [
      { label: "Turismo en Mendoza", url: "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/mendoza" },
      { label: "Trekking en el Parque Provincial Aconcagua", url: "https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/hacer-trekking-en-la-cumbre-de-america" }
    ]
  },
  {
    slug: "valles-calchaquies",
    name: "Valles Calchaquíes",
    province: "Salta",
    region: "Norte",
    image: "/images/salta.jpeg",
    description: "Pueblos, quebradas, viñedos de altura y rutas escénicas que conectan historia y paisajes del noroeste.",
    overview: "Los Valles Calchaquíes abarcan varias localidades y tramos de ruta; no son un único punto turístico. Cafayate, Cachi, Molinos y la Quebrada de las Conchas forman parte de circuitos diferentes, con tiempos de traslado considerables. Elegí una base y armá el recorrido según los días disponibles y el estado de los caminos.",
    locationLabel: "Cafayate y circuito de los Valles Calchaquíes",
    coordinates: { lat: -26.072, lng: -65.976 },
    mapBounds: [-66.45, -26.55, -65.6, -24.95],
    bestSeasons: ["Otoño", "Invierno", "Primavera"],
    suggestedStay: "4 a 6 días",
    budgetProfile: "Económico",
    travelStyles: ["Cultura", "Naturaleza", "Gastronomía", "Aventura"],
    howToGetThere: "Cafayate y Cachi se conectan con la ciudad de Salta mediante rutas provinciales y nacionales. Algunas rutas son de montaña y tienen curvas, altura o tramos de ripio; revisá el estado vial y evitá calcular traslados solo por kilómetros.",
    localExperience: "Conocé bodegas de altura, mercados y cocinas regionales. En cada localidad, preguntá por productores y experiencias locales y respetá los ritmos de los pueblos.",
    planningAdvice: [
      "Las distancias entre localidades pueden traducirse en varias horas de conducción: evitá sumar demasiadas paradas en un solo día.",
      "Llevá agua, protección solar y combustible suficiente en los tramos con servicios más espaciados.",
      "Consultá el estado de rutas y pronósticos, especialmente si el itinerario incluye pasos de altura."
    ],
    attractions: [
      { name: "Cafayate", estimatedDurationMinutes: 120, kind: "point", locality: "Cafayate", description: "Localidad que funciona como base para bodegas y recorridos por la Quebrada de las Conchas.", coordinates: { lat: -26.072, lng: -65.976 } },
      { name: "Quebrada de las Conchas", estimatedDurationMinutes: 180, kind: "route", locality: "RN 68 - Cafayate y alrededores", description: "Paisaje de formaciones rocosas sobre la RN 68, con paradas y senderos que deben recorrerse con cuidado.", coordinates: { lat: -25.87, lng: -65.75 }, sourceUrl: "https://experiencias.turismosalta.gov.ar/caminata-canon-del-paso-y-quebrada-de-las-conchas/" },
      { name: "Cachi", estimatedDurationMinutes: 120, kind: "point", locality: "Cachi", description: "Pueblo de los Valles Calchaquíes conectado por la RN 40 y la RP 33.", coordinates: { lat: -25.12, lng: -66.16 }, sourceUrl: "https://turismosalta.gov.ar/images/uploads/mapapuna-andino.pdf" },
      { name: "Molinos", estimatedDurationMinutes: 90, kind: "point", locality: "Molinos", description: "Localidad histórica dentro del circuito de los Valles Calchaquíes.", coordinates: { lat: -25.43, lng: -66.32 }, sourceUrl: "https://turismosalta.gov.ar/images/uploads/mapapuna-andino.pdf" }
    ],
    officialSources: [
      { label: "Mapa turístico de Salta y Valles Calchaquíes", url: "https://turismosalta.gov.ar/images/uploads/mapapuna-andino.pdf" },
      { label: "Experiencia en la Quebrada de las Conchas", url: "https://experiencias.turismosalta.gov.ar/caminata-canon-del-paso-y-quebrada-de-las-conchas/" }
    ]
  },
  {
    slug: "purmamarca",
    name: "Purmamarca",
    province: "Jujuy",
    region: "Norte",
    image: "/images/purmamarca.jpg",
    description: "Un pueblo de identidad andina, con el Cerro de los Siete Colores y senderos que rodean el casco histórico.",
    overview: "Purmamarca es una localidad pequeña que permite recorrer a pie varios de sus principales atractivos. El Paseo Los Colorados rodea el pueblo y ofrece vistas del entorno geológico; el Mirador El Porito brinda una perspectiva elevada. Para sumar Salinas Grandes u otros puntos de la Quebrada de Humahuaca, contemplá traslados y condiciones de altura.",
    locationLabel: "Purmamarca y Quebrada de Humahuaca",
    coordinates: { lat: -23.746, lng: -65.499 },
    mapBounds: [-65.54, -23.78, -65.46, -23.71],
    bestSeasons: ["Otoño", "Invierno", "Primavera"],
    suggestedStay: "2 a 3 días",
    budgetProfile: "Económico",
    travelStyles: ["Cultura", "Naturaleza", "Descanso", "Fotografía"],
    howToGetThere: "Purmamarca se encuentra sobre la RN 52, con conexión desde San Salvador de Jujuy por la RN 9. Para excursiones a mayor altura, verificá transporte, clima y recomendaciones para la aclimatación.",
    localExperience: "Recorré el pueblo caminando, visitá la feria artesanal y probá platos regionales. Comprá a productores locales y pedí permiso antes de fotografiar personas o actividades privadas.",
    planningAdvice: [
      "La luz de la mañana suele favorecer la observación del Cerro de los Siete Colores.",
      "Caminá por senderos habilitados y evitá subir a formaciones geológicas frágiles.",
      "Para excursiones a Salinas Grandes, verificá condiciones de ruta, altura y disponibilidad de transporte."
    ],
    attractions: [
      { name: "Cerro de los Siete Colores", estimatedDurationMinutes: 45, kind: "point", locality: "Purmamarca", description: "Formación geológica emblemática que enmarca el pueblo; puede observarse desde distintos miradores.", coordinates: { lat: -23.741, lng: -65.496 }, sourceUrl: "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf" },
      { name: "Paseo Los Colorados", estimatedDurationMinutes: 90, kind: "route", locality: "Purmamarca", description: "Circuito peatonal de aproximadamente 3 km alrededor del pueblo.", coordinates: { lat: -23.74, lng: -65.51 }, sourceUrl: "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf" },
      { name: "Plaza 9 de Julio", estimatedDurationMinutes: 45, kind: "point", locality: "Centro de Purmamarca", description: "Plaza central y espacio de feria de artesanías y productos regionales.", coordinates: { lat: -23.746, lng: -65.499 } },
      { name: "Mirador El Porito", estimatedDurationMinutes: 45, kind: "point", locality: "Purmamarca", description: "Pequeño ascenso para obtener una vista del pueblo y el cerro.", coordinates: { lat: -23.742, lng: -65.503 }, sourceUrl: "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf" }
    ],
    officialSources: [
      { label: "Manual para guías de turismo de Jujuy", url: "https://www.turismo.jujuy.gob.ar/wp-content/uploads/Manual-para-Guias-Idoneos_v5.pdf" },
      { label: "Ministerio de Cultura y Turismo de Jujuy", url: "https://www.turismo.jujuy.gob.ar/" }
    ]
  },
  {
    slug: "iguazu",
    name: "Iguazú",
    province: "Misiones",
    region: "Litoral",
    image: "/images/iguazu.jpg",
    description: "Selva subtropical, biodiversidad y las Cataratas del Iguazú, con circuitos de pasarelas y senderos.",
    overview: "Puerto Iguazú es la base urbana para visitar el Parque Nacional Iguazú. Dentro del área protegida hay circuitos con características distintas: el Paseo Superior, el Paseo Inferior, la Garganta del Diablo y el Sendero Macuco. Los recorridos pueden cambiar por crecidas, mantenimiento o medidas preventivas, por lo que conviene revisar los avisos oficiales antes de viajar.",
    locationLabel: "Puerto Iguazú y Parque Nacional Iguazú",
    coordinates: { lat: -25.597, lng: -54.5786 },
    mapBounds: [-54.66, -25.73, -54.42, -25.55],
    bestSeasons: ["Otoño", "Invierno", "Primavera"],
    suggestedStay: "3 a 4 días",
    budgetProfile: "Intermedio",
    travelStyles: ["Naturaleza", "Aventura", "Familia", "Fotografía"],
    howToGetThere: "Puerto Iguazú tiene aeropuerto y terminal de ómnibus. El Parque Nacional se encuentra a unos 18 km de la localidad y se accede por rutas nacionales; existen servicios de transporte y excursiones que conviene verificar según la fecha.",
    localExperience: "Explorá la gastronomía del litoral y la cultura de la región de la Triple Frontera. En la selva, mantené distancia de los animales y no alimentes a la fauna.",
    planningAdvice: [
      "Llegá temprano: el parque tiene varios circuitos y recorrerlos con calma puede ocupar gran parte del día.",
      "Revisá el estado de pasarelas y circuitos en el sitio oficial; algunos sectores pueden cerrar por condiciones del río.",
      "Llevá agua, protección solar y repelente; seguí siempre los senderos habilitados."
    ],
    attractions: [
      { name: "Garganta del Diablo", estimatedDurationMinutes: 120, kind: "point", locality: "Parque Nacional Iguazú", description: "Circuito de pasarelas sobre el río Iguazú; su habilitación depende de las condiciones del agua.", coordinates: { lat: -25.694, lng: -54.436 }, sourceUrl: "https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/actividades" },
      { name: "Paseo Superior", estimatedDurationMinutes: 90, kind: "route", locality: "Parque Nacional Iguazú", description: "Pasarelas elevadas con vistas a los saltos y al cañadón del río.", coordinates: { lat: -25.686, lng: -54.444 }, sourceUrl: "https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/actividades" },
      { name: "Paseo Inferior", estimatedDurationMinutes: 120, kind: "route", locality: "Parque Nacional Iguazú", description: "Circuito con pasarelas y escaleras que permite acercarse a distintos saltos.", coordinates: { lat: -25.692, lng: -54.448 }, sourceUrl: "https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/actividades" },
      { name: "Hito Tres Fronteras", estimatedDurationMinutes: 60, kind: "point", locality: "Puerto Iguazú", description: "Paseo urbano en Puerto Iguazú con vistas hacia la confluencia de los ríos.", coordinates: { lat: -25.596, lng: -54.587 } }
    ],
    officialSources: [
      { label: "Actividades en el Parque Nacional Iguazú", url: "https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/actividades" },
      { label: "Horarios y cómo llegar al Parque Nacional Iguazú", url: "https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/horarios-como-llegar" },
      { label: "Tarifas del Parque Nacional Iguazú", url: "https://www.argentina.gob.ar/parquesnacionales/nea/parque-nacional-iguazu/tarifas" }
    ]
  },
  {
    slug: "sierras-centrales",
    name: "Sierras Centrales",
    province: "Córdoba",
    region: "Centro",
    image: "/images/cordoba.jpg",
    description: "Sierras, ríos, embalses y pueblos con propuestas de naturaleza, historia y gastronomía regional.",
    overview: "Las Sierras de Córdoba reúnen varias áreas turísticas y no deben entenderse como un único destino compacto. Sierras Chicas, Punilla, Traslasierra y Calamuchita tienen accesos y atractivos diferentes. Para esta ficha se toma Córdoba capital como referencia general y se proponen puntos de la región central y de Sierras Chicas como ejemplos de visita.",
    locationLabel: "Córdoba capital y Sierras Chicas",
    coordinates: { lat: -31.4167, lng: -64.1833 },
    mapBounds: [-64.48, -31.62, -64.02, -30.85],
    bestSeasons: ["Primavera", "Verano", "Otoño"],
    suggestedStay: "3 a 5 días",
    budgetProfile: "Económico",
    travelStyles: ["Naturaleza", "Aventura", "Cultura", "Descanso", "Familia"],
    howToGetThere: "Córdoba capital cuenta con aeropuerto, terminal de ómnibus y conexiones por rutas nacionales. Desde allí se accede a los valles y circuitos serranos por rutas provinciales; elegí una zona por jornada para reducir traslados.",
    localExperience: "Combiná caminatas y ríos con gastronomía de pueblos serranos. En actividades de turismo alternativo, contratá prestadores habilitados por la provincia.",
    planningAdvice: [
      "Definí qué valle o corredor querés conocer: las sierras abarcan una región extensa.",
      "En verano, consultá alertas por tormentas y crecidas antes de acercarte a ríos y arroyos.",
      "Verificá habilitación de prestadores para trekking, cabalgatas, canotaje y otras actividades de aventura."
    ],
    attractions: [
      { name: "Córdoba capital", estimatedDurationMinutes: 180, kind: "area", locality: "Ciudad de Córdoba", description: "Base urbana con patrimonio histórico, museos y conexiones hacia los corredores serranos.", coordinates: { lat: -31.4167, lng: -64.1833 } },
      { name: "Río Ceballos y Dique La Quebrada", estimatedDurationMinutes: 150, kind: "area", locality: "Río Ceballos - Sierras Chicas", description: "Área de Sierras Chicas con embalse y propuestas de senderismo y actividades náuticas.", coordinates: { lat: -31.17, lng: -64.32 }, sourceUrl: "https://cordobaturismo.gov.ar/sierras-chicas_/" },
      { name: "Estancia Jesuítica de Jesús María", estimatedDurationMinutes: 90, kind: "point", locality: "Jesús María", description: "Parte del conjunto de estancias jesuíticas declarado Patrimonio Mundial.", coordinates: { lat: -30.981, lng: -64.094 }, sourceUrl: "https://cordobaturismo.gov.ar/sierras-chicas_/" },
      { name: "Colonia Caroya", estimatedDurationMinutes: 120, kind: "area", locality: "Colonia Caroya", description: "Localidad con tradición gastronómica y vitivinícola en el corredor de Sierras Chicas.", coordinates: { lat: -31.016, lng: -64.092 }, sourceUrl: "https://cordobaturismo.gov.ar/sierras-chicas_/" }
    ],
    officialSources: [
      { label: "Sierras Chicas - Córdoba Turismo", url: "https://cordobaturismo.gov.ar/sierras-chicas_/" },
      { label: "Córdoba Aventura y prestadores habilitados", url: "https://cordobaturismo.gov.ar/cordoba-aventura/" }
    ]
  },
  {
    slug: "mar-del-plata",
    name: "Mar del Plata",
    province: "Buenos Aires",
    region: "Costa Atlántica",
    image: "/images/mar-del-plata.jpg",
    description: "Playas, costa urbana, gastronomía y propuestas culturales durante todo el año.",
    overview: "Mar del Plata combina balnearios, paseos urbanos, puerto, reservas naturales y una agenda cultural amplia. La experiencia cambia mucho entre la temporada de verano y los meses más tranquilos: es posible organizar una escapada centrada en la playa o recorrer la ciudad y sus alrededores durante todo el año.",
    locationLabel: "Mar del Plata y costa del partido de General Pueyrredon",
    coordinates: { lat: -38.0055, lng: -57.5426 },
    mapBounds: [-57.76, -38.12, -57.48, -37.88],
    bestSeasons: ["Verano", "Otoño", "Primavera"],
    suggestedStay: "3 a 4 días",
    budgetProfile: "Intermedio",
    travelStyles: ["Descanso", "Gastronomía", "Cultura", "Familia"],
    howToGetThere: "La ciudad dispone de aeropuerto, terminal ferroviaria y terminal de ómnibus, además de conexión por la Autovía 2 y otras rutas. En temporada alta, calculá demoras de ingreso y disponibilidad de alojamiento.",
    localExperience: "Recorré la Rambla, acercate al puerto para probar pescados y mariscos y sumá una actividad cultural. Fuera del verano, muchos paseos costeros siguen siendo una buena opción.",
    planningAdvice: [
      "En verano, reservá alojamiento y servicios con anticipación y revisá las condiciones de playas y balnearios.",
      "La costa tiene sectores muy distintos: elegí la playa según el tipo de experiencia y la movilidad del grupo.",
      "Para visitar la Reserva Natural del Puerto o Laguna de los Padres, consultá accesos y recomendaciones locales."
    ],
    attractions: [
      { name: "Rambla y Casino Central", estimatedDurationMinutes: 90, kind: "point", locality: "Centro costero de Mar del Plata", description: "Paseo costero y conjunto arquitectónico emblemático de la ciudad.", coordinates: { lat: -38.002, lng: -57.542 }, sourceUrl: "https://www.turismomardelplata.gob.ar/cien_cosas_mdp/" },
      { name: "Puerto de Mar del Plata", estimatedDurationMinutes: 90, kind: "area", locality: "Puerto de Mar del Plata", description: "Zona portuaria con gastronomía de productos del mar y paseos cercanos.", coordinates: { lat: -38.05, lng: -57.53 }, sourceUrl: "https://www.turismomardelplata.gob.ar/cien_cosas_mdp/" },
      { name: "Reserva Natural del Puerto", estimatedDurationMinutes: 90, kind: "area", locality: "Puerto de Mar del Plata", description: "Área natural con pasarelas y observación de ambientes costeros.", coordinates: { lat: -38.08, lng: -57.53 }, sourceUrl: "https://www.turismomardelplata.gob.ar/cien_cosas_mdp/" },
      { name: "Laguna de los Padres", estimatedDurationMinutes: 150, kind: "area", locality: "Laguna de los Padres", description: "Entorno natural para paseos y actividades al aire libre al oeste de la ciudad.", coordinates: { lat: -37.934, lng: -57.733 }, sourceUrl: "https://www.turismomardelplata.gob.ar/cien_cosas_mdp/" }
    ],
    officialSources: [
      { label: "Turismo Mar del Plata - La ciudad", url: "https://www.turismomardelplata.gob.ar/asp/sp/la-ciudad.htm" },
      { label: "100 cosas para hacer en Mar del Plata", url: "https://www.turismomardelplata.gob.ar/cien_cosas_mdp/" }
    ]
  }
];