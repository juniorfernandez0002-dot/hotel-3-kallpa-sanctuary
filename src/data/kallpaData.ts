export interface VillaKallpa {
  id: string;
  category: 'cloud' | 'canopy' | 'riverside' | 'master';
  name: { es: string; en: string };
  tagline: { es: string; en: string };
  description: { es: string; en: string };
  elevationMeters: number;
  areaSqM: number;
  guestsMax: number;
  bedrooms: number;
  nightlyRateUsd: number;
  heroImage: string;
  gallery: string[];
  features: { es: string[]; en: string[] };
  inclusions: { es: string[]; en: string[] };
  floorplanNote: { es: string; en: string };
  poolTemperature: string;
}

export const KALLPA_VILLAS: VillaKallpa[] = [
  {
    id: 'biosphere-glass-pavilion',
    category: 'cloud',
    name: {
      es: 'Pabellón Biósfera de Cristal & Neblinas',
      en: 'The Cloud Forest Glass Biosphere',
    },
    tagline: {
      es: 'Suspendida a 2,600 metros con piscina termal infinita volada sobre el cañón',
      en: 'Cantilevered at 2,600m with an infinity volcanic plunge suspended over the sacred canyon',
    },
    description: {
      es: 'Una obra de ingeniería bioclimática suspendida entre orquídeas silvestres y brumas andinas. Estructura de cristal acústico panorámico de 360°, chimenea de cobre martillado a mano, piscina termal exterior privada a 38°C y piso radiante alimentado por energía geotérmica.',
      en: 'A marvel of bioclimatic architecture hovering amidst wild cloud forest orchids and ethereal mists. Features 360° acoustic glass walls, hand-hammered Andean copper hearth, private 38°C volcanic plunge pool, and geothermal heated floors.',
    },
    elevationMeters: 2600,
    areaSqM: 240,
    guestsMax: 2,
    bedrooms: 1,
    nightlyRateUsd: 1450,
    poolTemperature: '38°C Termal Volcánica',
    heroImage:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1800&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina privada infinita de agua termal volcánica (38°C constante)',
        'Estructura de cristal electrocrómico con privacidad graduada',
        'Cama King suspendida vestida con lana de vicuña y lino orgánico',
        'Telescopio astronómico Celestron 4K para observación estelar andina',
        'Bañera exenta de cobre martillado con sales minerales de Maras',
      ],
      en: [
        'Private volcanic thermal infinity plunge pool (constant 38°C)',
        'Electrochromic smart glass structure with dynamic privacy control',
        'Floating king bed layered with royal vicuña wool and organic linen',
        'Celestron 4K computerized telescope for Andean astronomical gazing',
        'Hand-hammered freestanding copper tub with Maras mineral salts',
      ],
    },
    inclusions: {
      es: [
        'Traslado privado en helicóptero o tren Hiram Bingham incluido',
        'Host y mayordomo privado quechua dedicado 24/7',
        'Cena degustación de 9 tiempos en villa por chef residente',
        'Masaje corporal diario de 60 minutos con piedras calientes',
      ],
      en: [
        'Private helicopter transfer or Hiram Bingham VIP luxury train',
        '24/7 dedicated private bilingual Quechua residential butler',
        'In-villa 9-course altitude ecosystem tasting dinner by executive chef',
        'Daily complimentary 60-minute volcanic hot stone body ritual',
      ],
    },
    floorplanNote: {
      es: '160 m² interiores aclimatados + 80 m² de terraza panorámica volada.',
      en: '160 m² climate-controlled living + 80 m² cantilevered panoramic sun deck.',
    },
  },
  {
    id: 'canopy-treehouse-sanctuary',
    category: 'canopy',
    name: {
      es: 'Santuario Dosel & Mirador de Orquídeas',
      en: 'The Canopy Orchid Treehouse Estate',
    },
    tagline: {
      es: 'Elevada sobre árboles centenarios con puente colgante privado y jacuzzi de piedra',
      en: 'Elevated 25 meters above ancient cloud canopy with private suspension walkway',
    },
    description: {
      es: 'Construida artesanalmente sobre cedros y nogales protegidos sin alterar el bosque. Acceso por un puente colgante iluminado. Cuenta con un jacuzzi tallado en un solo bloque de granito andino, sala lounge exterior con fogata de bioetanol y ducha de lluvia volada entre los árboles.',
      en: 'Artisanally engineered atop protected virgin cedars without touching the ancient canopy. Accessed via a private illuminated suspension bridge. Features a monolithic single-block granite hot tub, bio-ethanol fire lounge, and an open-air canopy rainfall shower.',
    },
    elevationMeters: 2480,
    areaSqM: 195,
    guestsMax: 2,
    bedrooms: 1,
    nightlyRateUsd: 1180,
    poolTemperature: '37°C Hidromasaje',
    heroImage:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1800&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Puente colgante privado de madera noble de 35 metros',
        'Jacuzzi termal tallado en roca de granito de Urubamba',
        'Ducha exterior volada en el dosel del bosque',
        'Cava de altura con vinos fermentados a más de 3,000 m.s.n.m.',
        'Hamacas dobles de lino tejido a mano por artesanas de Chinchero',
      ],
      en: [
        '35-meter private illuminated hardwood suspension bridge access',
        'Thermal jacuzzi sculpted from a solid Urubamba granite monolith',
        'Canopy open-air rainfall shower soaring among wild bromeliads',
        'Altitude wine cellar featuring rare mountain-fermented vintages',
        'Double handwoven linen hammocks crafted by Chinchero artisans',
      ],
    },
    inclusions: {
      es: [
        'Desayuno de altura servido en la copa de los árboles',
        'Guía naturalista privado para avistamiento de osos de anteojos y colibríes',
        'Barra libre de cócteles botánicos con hierbas del huerto sagrado',
      ],
      en: [
        'Artisanal altitude breakfast served high in the cloud tree canopy',
        'Private resident naturalist for spectacled bear & hummingbird spotting',
        'Complimentary botanical cocktail bar with sacred garden herbs',
      ],
    },
    floorplanNote: {
      es: '130 m² habitables + 65 m² de terraza aérea y mirador.',
      en: '130 m² living quarters + 65 m² open-air canopy viewing deck.',
    },
  },
  {
    id: 'riverside-granite-compound',
    category: 'riverside',
    name: {
      es: 'Residencia Ribera & Funicular Privado',
      en: 'The Riverside Granite Water Estate',
    },
    tagline: {
      es: 'A orillas del río sagrado con playa fluvial privada y funicular acristalado',
      en: 'Fronting sacred waters with private river beach and dedicated glass funicular',
    },
    description: {
      es: 'Ubicada en la base del cañón con acceso exclusivo mediante un funicular privado de cristal. Dos dormitorios independientes, sauna seco de eucalipto silvestre, poza de inmersión caliente frente a las aguas torrentosas y cocina de chef para banquetes privados.',
      en: 'Situated along the sacred river contour with exclusive access via a private glass funicular tram. Features two master suites, wild eucalyptus dry sauna, roaring riverfront heated mineral plunge, and private sommelier show kitchen.',
    },
    elevationMeters: 2350,
    areaSqM: 320,
    guestsMax: 4,
    bedrooms: 2,
    nightlyRateUsd: 1950,
    poolTemperature: '39°C Termal & Río 12°C',
    heroImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Funicular acristalado de uso privado entre el lobby y la villa',
        '2 master suites con camas King y chimeneas independientes',
        'Sauna seco privado con maderas de eucalipto aromático',
        'Poza termal de 39°C y acceso directo a pozo frío fluvial de 12°C',
        'Comedor al aire libre con parrilla de leña y brasero nocturno',
      ],
      en: [
        'Private panoramic glass funicular tram from main lodge to villa',
        '2 secluded master pavilions with king beds and linear hearths',
        'Private therapeutic dry cedar & wild eucalyptus sauna',
        '39°C thermal plunge with direct contrast access to 12°C sacred river',
        'Riverfront outdoor dining pavilion with artisan wood-fired hearth',
      ],
    },
    inclusions: {
      es: [
        'Chef privado y sumiller dedicado para todos los almuerzos y cenas',
        'Sesión chamánica privada de agradecimiento a la Pachamama',
        'Acceso preferencial en primera clase al Santuario de Machu Picchu',
      ],
      en: [
        'Dedicated private chef and sommelier for all in-villa dining',
        'Private Andean Pachamama earth offering ceremony with resident Paqo',
        'First-class VIP express access to Machu Picchu Sanctuary',
      ],
    },
    floorplanNote: {
      es: '220 m² interiores + 100 m² de terrazas fluviales y jardines.',
      en: '220 m² interior luxury living + 100 m² riverfront stone decks.',
    },
  },
  {
    id: 'emperor-astronomical-estate',
    category: 'master',
    name: {
      es: 'Gran Finca Imperial del Cóndor',
      en: 'The Grand Imperial Condor Compound',
    },
    tagline: {
      es: 'La joya cumbre de Sudamérica: 600 m², helipuerto propio y observatorio de 360°',
      en: 'The pinnacle of South American ultra-luxury: 600 m², private helipad & dome',
    },
    description: {
      es: 'El complejo residencial más exclusivo de los Andes. Ubicado en el promontorio más elevado de la reserva con vistas infinitas al Glaciar Verónica y a los abismos de Machu Picchu. Cuatro villas conectadas por senderos de piedra laja, piscina olímpica temperada de 25m, helipuerto privado y mayordomo personal 24/7.',
      en: 'The definitive highland private residence. Crowning the reserve’s highest promontory with breathtaking vistas of Mount Verónica Glacier and the mystic chasms of Machu Picchu. Comprises four interconnected pavilions, 25m heated pool, private helipad, and round-the-clock residential entourage.',
    },
    elevationMeters: 2750,
    areaSqM: 620,
    guestsMax: 8,
    bedrooms: 4,
    nightlyRateUsd: 3800,
    poolTemperature: '36°C Climatizada 25m',
    heroImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Helipuerto privado con permiso nocturno y traslados ilimitados',
        'Piscina infinita de nado de 25 metros climatizada todo el año',
        'Cúpula geodésica astronómica con telescopio robotizado de investigación',
        'Spa privado interior con sauna seco, baño turco y sala de masajes',
        'Cocina profesional de alta cocina con chef galardonado dedicado',
      ],
      en: [
        'Private certified night-rated helipad with unlimited shuttle service',
        'Olympic-length 25-meter heated infinity pool overlooking glaciers',
        'Geodesic astronomical dome with computerized research telescope',
        'Private indoor spa pavilion with cedar sauna, hammam & treatment suites',
        'State-of-the-art chef show kitchen staffed by award-winning culinary team',
      ],
    },
    inclusions: {
      es: [
        'Pensión completa gastronómica con maridajes de cosechas exclusivas',
        'Travesías privadas en helicóptero hacia Choquequirao y Laguna Humantay',
        'Seguridad privada confidencial y equipo de servicio de 6 personas',
      ],
      en: [
        'Full gourmet board with rare cellar pairings from worldwide vintages',
        'Private helicopter day-expeditions to Choquequirao & Humantay Lake',
        'Discreet executive security & 6-member dedicated residential staff',
      ],
    },
    floorplanNote: {
      es: '420 m² interiores + 200 m² de terrazas, helipuerto y jardines privados.',
      en: '420 m² interior luxury + 200 m² private decks, helipad & grounds.',
    },
  },
  {
    id: 'sacred-spring-dome',
    category: 'cloud',
    name: {
      es: 'Domo Geodésico del Manantial Sagrado',
      en: 'The Sacred Spring Geodesic Dome',
    },
    tagline: {
      es: 'Integrado en el afloramiento termal de montaña con techo astronómico retráctil',
      en: 'Embedded within natural geothermal spring with motorized celestial sky-roof',
    },
    description: {
      es: 'Erigido directamente sobre un manantial natural de aguas termales mineromedicinales. El techo abovedado se abre mecánicamente para permitir el baño termal contemplando la Vía Láctea austral sin barreras visuales.',
      en: 'Constructed directly over a natural mineral thermal spring. The automated dome roof glides open to permit immersive stargazing bathing beneath the Southern Cross galaxy with zero visual obstruction.',
    },
    elevationMeters: 2550,
    areaSqM: 175,
    guestsMax: 2,
    bedrooms: 1,
    nightlyRateUsd: 1320,
    poolTemperature: '40°C Manantial Directo',
    heroImage:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1800&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Agua termal de manantial natural canalizada directamente sin químicos',
        'Techo de domo astronómico automatizado retráctil',
        'Cama circular de lino orgánico con vista cenital al cielo nocturno',
        'Sistema de sonido espacial inmersivo con frecuencias de 432Hz y 528Hz',
      ],
      en: [
        'Pure mineral thermal spring waters fed directly without chemicals',
        'Retractable motorized glass dome for uninhibited celestial stargazing',
        'Circular organic linen bed aligned with the sacred celestial zenith',
        'Spatial acoustic immersive sound tuned to restorative 432Hz/528Hz',
      ],
    },
    inclusions: {
      es: [
        'Desayuno regenerativo con superalimentos andinos en cama',
        'Ritual de hidroterapia guiado por especialista en termalismo',
      ],
      en: [
        'Regenerative in-bed organic breakfast with Andean superfoods',
        'Bespoke thermal hydrotherapy protocol guided by resident spa specialist',
      ],
    },
    floorplanNote: {
      es: '120 m² de cúpula continua + 55 m² de solarium y poza de manantial.',
      en: '120 m² continuous dome living + 55 m² thermal deck & spring pool.',
    },
  },
  {
    id: 'mist-terrace-pavilion',
    category: 'cloud',
    name: {
      es: 'Pabellón Terraza de las Nieblas',
      en: 'The Mist Valley Panoramic Pavilion',
    },
    tagline: {
      es: 'Frente al mirador del cañón con fogata escultórica y piscina de cuarzo',
      en: 'Facing the deep river gorge with sculpted bronze firepit and quartz pool',
    },
    description: {
      es: 'Ubicada en una terraza natural de piedra pizarra y cedro andino. Paredes corredizas de cristal que abren la sala de estar directamente a una piscina temperada con fondo de cuarzo blanco brillante.',
      en: 'Poised upon a natural slate and aged Andean cedar ledge. Panoramic sliding glass panels dissolve the living space directly into a heated white quartz-lined plunge pool.',
    },
    elevationMeters: 2620,
    areaSqM: 215,
    guestsMax: 3,
    bedrooms: 1,
    nightlyRateUsd: 1290,
    poolTemperature: '38°C Cuarzo Temperado',
    heroImage:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina de inmersión revestida en cuarzo blanco brillante (38°C)',
        'Fogata escultórica de bronce al aire libre con asientos empotrados',
        'Bañera exenta con ventanal hacia las cascadas del bosque',
        'Cava personal con destilados de caña y pisco mosto verde selecto',
      ],
      en: [
        'Heated plunge pool tiled in crystalline white quartz (38°C)',
        'Open-air sculpted bronze fire hearth with sunken seating lounge',
        'Freestanding soak tub oriented towards cascading forest waterfalls',
        'Bespoke in-villa bar featuring highland sugarcane and reserve piscos',
      ],
    },
    inclusions: {
      es: [
        'Cena maridaje a las brasas servida en su terraza privada',
        'Clase privada de yoga al amanecer con vista al valle',
      ],
      en: [
        'Wood-fired private dinner pairing served on your secluded terrace',
        'Private sunrise mountain yoga and meditation over the misty valley',
      ],
    },
    floorplanNote: {
      es: '145 m² interiores + 70 m² de terraza y fogata.',
      en: '145 m² interior + 70 m² private deck and hearth.',
    },
  },
];

export interface VerifiedReview {
  id: string;
  author: string;
  authorLocation: string;
  authorRole: string;
  rating: number;
  date: string;
  villaStayed: string;
  title: string;
  content: string;
  verifiedSource: 'Forbes Travel Guide' | 'Condé Nast Traveller' | 'TripAdvisor Best of the Best' | 'Verified Guest';
  avatar: string;
  guestPhotos: string[];
}

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'rev-1',
    author: 'Elena & Marcus Von Bern',
    authorLocation: 'Zürich, Suiza',
    authorRole: 'Miembros Vitalicios Club Kallpa',
    rating: 5,
    date: 'Octubre 2026',
    villaStayed: 'Pabellón Biósfera de Cristal',
    title: 'La experiencia hotelera más sobrecogedora y sublime del planeta',
    content:
      'Hemos visitado los mejores lodges de África, los santuarios de Bután y la Polinesia. Nada se compara a despertar dentro del Pabellón Biósfera de Cristal flotando sobre las nieblas sagradas de Machu Picchu. La cena de 9 tiempos del Chef y la piscina termal a 38°C mientras contemplas la Cruz del Sur son recuerdos imborrables. Cada centavo de los $1,450 por noche está más que justificado.',
    verifiedSource: 'Forbes Travel Guide',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    guestPhotos: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'rev-2',
    author: 'David Sterling, Esq.',
    authorLocation: 'Nueva York, EE.UU.',
    authorRole: 'Crítico de Hospitalidad de Lujo',
    rating: 5,
    date: 'Noviembre 2026',
    villaStayed: 'Gran Finca Imperial del Cóndor',
    title: 'Privatización total para nuestro directorio: Perfección absoluta',
    content:
      'Reservamos la Gran Finca Imperial para nuestra cumbre ejecutiva anual. La llegada en helicóptero privado directamente al helipuerto de la finca, la conectividad satelital Starlink simétrica ultrarrápida en medio de la selva nubosa y el trato impecable del mayordomo personal hicieron que fuera el retiro corporativo más productivo e inspirador en 20 años de carrera.',
    verifiedSource: 'Condé Nast Traveller',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    guestPhotos: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'rev-3',
    author: 'Dra. Camila Rossel & Dr. Andrés Paz',
    authorLocation: 'Lima, Perú',
    authorRole: 'Luna de Miel 2026',
    rating: 5,
    date: 'Septiembre 2026',
    villaStayed: 'Santuario Dosel & Mirador de Orquídeas',
    title: 'La luna de miel soñada sin salir del Perú',
    content:
      'Aprovechamos la promoción de 12 cuotas sin intereses con nuestra tarjeta Visa BCP y el cupón KALLPA15 del Club. Nos dieron upgrade al árbol dosel con puente colgante. El baño termal en la tina de granito de río con el sonido del agua y la ceremonia de cacao andino fueron la cúspide de nuestra vida juntos. Es un orgullo que el Perú tenga un nivel de hotelería superior a los hoteles 7 estrellas de Suiza.',
    verifiedSource: 'TripAdvisor Best of the Best',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    guestPhotos: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'rev-4',
    author: 'Lord Julian Hawthorne',
    authorLocation: 'Londres, Reino Unido',
    authorRole: 'Viajero Frecuente Heritage',
    rating: 5,
    date: 'Noviembre 2026',
    villaStayed: 'Domo Geodésico del Manantial Sagrado',
    title: 'El manantial termal privado bajo las estrellas es mágico',
    content:
      'El mecanismo del domo retráctil es una genialidad. Abrir el techo mientras estás sumergido en agua termal pura a 40°C que brota de la montaña, sin cloro ni químicos, con música de cuencos a 432Hz y una copa de vino andino reserva... no existe nada igual en los Alpes ni en Nueva Zelanda. Inigualable.',
    verifiedSource: 'Verified Guest',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    guestPhotos: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80',
    ],
  },
];

export interface FlashPackage {
  id: string;
  name: { es: string; en: string };
  duration: { es: string; en: string };
  tagline: { es: string; en: string };
  regularPriceUsd: number;
  promoPriceUsd: number;
  savingsUsd: number;
  image: string;
  badgeText: { es: string; en: string };
  inclusions: { es: string[]; en: string[] };
}

export const FLASH_PACKAGES: FlashPackage[] = [
  {
    id: 'solsticio-heli-escape',
    name: {
      es: 'Expedición Solsticio Imperial & Helicóptero Privado',
      en: 'Imperial Solstice Expedition & Private Helicopter',
    },
    duration: { es: '4 Días / 3 Noches', en: '4 Days / 3 Nights' },
    tagline: {
      es: 'Vuelo panorámico directo desde Cusco, villa de cristal con piscina termal y cata Michelin',
      en: 'Direct private heli-transfer from Cusco, glass biosphere villa, and Michelin-grade dining',
    },
    regularPriceUsd: 5950,
    promoPriceUsd: 4150,
    savingsUsd: 1800,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',
    badgeText: { es: 'PAQUETE CUMBRE · -30% DTO', en: 'PINNACLE PACKAGE · -30% OFF' },
    inclusions: {
      es: [
        'Vuelo privado en helicóptero ida y vuelta Cusco — Kallpa Helipad',
        'Estadía de 3 noches en Pabellón Biósfera de Cristal con piscina termal 38°C',
        'Menú degustación de 9 tiempos maridado en restaurante ALTURA 3800',
        'Entrada VIP en primera clase y guía arqueólogo privado a Machu Picchu',
        'Circuito termal diario y ritual de piedras volcánicas de 90 min por persona',
        'Late check-out garantizado hasta las 4:00 PM',
      ],
      en: [
        'Roundtrip private helicopter charter Cusco — Kallpa Helipad',
        '3-night luxury stay in Glass Biosphere Pavilion with 38°C heated plunge',
        '9-course ecosystem wine-pairing dinner at ALTURA 3800 restaurant',
        'VIP first-class entry & private archaeologist guide to Machu Picchu',
        'Daily thermal bathhouse & 90-minute volcanic hot stone therapy for two',
        'Guaranteed extended late departure until 4:00 PM',
      ],
    },
  },
  {
    id: 'luna-llena-bienestar',
    name: {
      es: 'Retiro Luna Llena, Termalismo & Cacao Sagrado',
      en: 'Full Moon Geothermal & Sacred Cacao Sanctuary',
    },
    duration: { es: '3 Días / 2 Noches', en: '3 Days / 2 Nights' },
    tagline: {
      es: 'Inmersión geotérmica, domo astronómico y ceremonia chamánica de sonido 432Hz',
      en: 'Geothermal immersion, celestial dome gazing, and 432Hz sound shamanism',
    },
    regularPriceUsd: 3600,
    promoPriceUsd: 2590,
    savingsUsd: 1010,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=85',
    badgeText: { es: 'BIENESTAR HOLÍSTICO · -28% DTO', en: 'HOLISTIC WELLNESS · -28% OFF' },
    inclusions: {
      es: [
        'Estadía de 2 noches en Domo Geodésico del Manantial Sagrado',
        'Acceso ilimitado a las 3 pozas termales mineromedicinales de montaña',
        'Ceremonia privada nocturna de cacao criollo chuncho y cuencos a 432Hz',
        'Desayuno orgánico servido en cama o en terraza fluvial',
        'Traslado terrestre privado en SUV ejecutiva desde la estación de tren',
      ],
      en: [
        '2-night stay in Sacred Spring Geodesic Dome with retractable ceiling',
        'Unlimited access to all three natural mountain mineral thermal pools',
        'Private nocturnal chuncho raw cacao and 432Hz acoustic sound ceremony',
        'Daily organic superfood breakfast served in-bed or on riverfront deck',
        'Private luxury SUV transfer from Ollantaytambo/Urubamba train station',
      ],
    },
  },
  {
    id: 'hiram-bingham-gourmet',
    name: {
      es: 'Gran Travesía Hiram Bingham & Cava de Altura',
      en: 'Hiram Bingham Train Epicurean Odyssey',
    },
    duration: { es: '3 Días / 2 Noches', en: '3 Days / 2 Nights' },
    tagline: {
      es: 'Viaje en el tren más lujoso de América Latina, residencia ribereña y chef dedicado',
      en: 'Journey on Latin America’s most iconic train, riverside estate & private chef',
    },
    regularPriceUsd: 4800,
    promoPriceUsd: 3480,
    savingsUsd: 1320,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    badgeText: { es: 'ALTA GASTRONOMÍA · -27% DTO', en: 'HIGH GASTRONOMY · -27% OFF' },
    inclusions: {
      es: [
        'Billetes en clase Pullman en el mítico tren Belmond Hiram Bingham',
        'Estadía de 2 noches en Residencia Ribera con funicular privado',
        'Cena privada de 7 tiempos con maridaje de bodegas andinas y argentinas',
        'Cata exclusiva en la Cava Subterránea guiada por Master Sommelier',
        'Servicio de mayordomo bilingüe quechua las 24 horas',
      ],
      en: [
        'Roundtrip Pullman-class tickets aboard the iconic Belmond Hiram Bingham',
        '2-night stay in Riverside Granite Compound with private glass funicular',
        '7-course private in-villa dinner paired with rare high-altitude vintages',
        'Private subterranean wine cellar tasting led by resident Master Sommelier',
        '24-hour dedicated bilingual Quechua residential butler service',
      ],
    },
  },
  {
    id: 'presidential-sanctuary-buyout',
    name: {
      es: 'Buyout Privado Imperial de Biósferas de Cristal (S/ 52,500 PEN)',
      en: 'Imperial Private Biospheres Buyout ($14,000 USD)',
    },
    duration: { es: '5 Días / 4 Noches', en: '5 Days / 4 Nights' },
    tagline: {
      es: 'Exclusividad total de 3 biósferas para hasta 8 personas, 2 vuelos en helicóptero y chef privado 24/7',
      en: 'Total sanctuary buyout across 3 biospheres for up to 8 guests, 2 helicopter flights & dedicated 24/7 chef',
    },
    regularPriceUsd: 18100,
    promoPriceUsd: 14000,
    savingsUsd: 4100,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=88',
    badgeText: { es: 'EXPERIENCIA DE AUTOR · S/ 52,500 PEN', en: 'SIGNATURE EXPERIENCE · $14,000 USD' },
    inclusions: {
      es: [
        'Privatización absoluta de 3 pabellones biósfera de cristal con piscinas termales a 38°C (hasta 8 huéspedes)',
        '2 vuelos privados en helicóptero bimotor ida y vuelta Cusco — Kallpa Helipad para todo el grupo',
        'Chef ejecutivo y sommelier dedicados 24/7 en villa con todos los tiempos de comida y cavas incluidos',
        'Expedición arqueológica privada exclusiva a Machu Picchu en horario de madrugada previo a apertura general',
        'Uso irrestricto de helipuerto nocturno, telescopio Celestron 4K y mayordomos quechuas bilingües dedicados',
        '12 cuotas sin intereses de S/ 4,375/mes disponibles con BCP, BBVA, Interbank, Diners y Scotiabank',
      ],
      en: [
        'Total private buyout of 3 glass biosphere pavilions with 38°C volcanic plunge pools (up to 8 guests)',
        '2 private twin-engine helicopter flights roundtrip Cusco — Kallpa Helipad for the entire party',
        '24/7 dedicated executive chef and resident sommelier with all gourmet meals & cellar vintages included',
        'Exclusive early-access private archaeologist expedition to Machu Picchu prior to general public opening',
        'Unlimited night-rated helipad use, computerized 4K telescope, and dedicated bilingual Quechua butlers',
        '12 interest-free monthly installments of S/ 4,375/mo with authorized Peruvian banks',
      ],
    },
  },
];

export const KALLPA_PACKAGES = FLASH_PACKAGES;
export const KALLPA_REVIEWS = VERIFIED_REVIEWS;
export const KALLPA_COMMUNITY_METRICS = {
  treesPlanted: 10000,
  familiesSupported: 42,
  cleanEnergyPercent: 100,
  singleUsePlastics: 0,
};

