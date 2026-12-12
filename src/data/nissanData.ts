export type SegmentKey = 'todos' | 'sedanes' | 'suvs' | 'pickups' | 'electricos';

export type SilhouetteType =
  | 'sedan-exec'
  | 'sedan-compact'
  | 'crossover-urban'
  | 'crossover-classic'
  | 'crossover-phev'
  | 'crossover-coupe'
  | 'suv-3row'
  | 'coupe-sport'
  | 'pickup-4x4'
  | 'suv-flagship';

export interface PaintSwatch {
  name: string;
  hex: string;
  roofHex?: string;
  image?: string;
}

export interface SummarySpec {
  label: string;
  value: string;
}

export interface NissanModel {
  id: string;
  name: string;
  year: number;
  segment: Exclude<SegmentKey, 'todos'>;
  segmentLabel: string;
  version: string;
  techTag: string;
  techTone: 'default' | 'performance' | 'electric';
  priceLabel: string;
  numericPrice: number;
  image?: string;
  silhouette: SilhouetteType;
  dimensions: {
    length: string;
    wheelbase: string;
    clearance: string;
  };
  swatches: PaintSwatch[];
  summarySpecs: [SummarySpec, SummarySpec, SummarySpec];
  description: string;
  fullSpecs: Record<string, string>;
  features: string[];
  featuredOrder: number;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  accentWord: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCta: string;
  primaryModelId: string;
  secondaryCta: string;
  secondarySegment: SegmentKey;
  festive?: boolean;
}

export interface Dealership {
  id: string;
  city: string;
  branch: string;
  region: string;
  address: string;
  hours: string;
  phone: string;
  services: string[];
}

export interface QuoteRecord {
  reference: string;
  modelName: string;
  fullName: string;
  phone: string;
  email: string;
  dealership: string;
  wantsFinancing: boolean;
  comments: string;
  createdAt: string;
}

export const SEGMENT_OPTIONS: { key: SegmentKey; label: string; shortLabel: string }[] = [
  { key: 'todos', label: 'Todos', shortLabel: 'Toda la gama' },
  { key: 'sedanes', label: 'Sedanes y Deportivo', shortLabel: 'Sedanes y Z' },
  { key: 'suvs', label: 'SUVs y Crossovers', shortLabel: 'SUVs y Crossovers' },
  { key: 'pickups', label: 'Pickups', shortLabel: 'Pickups' },
  { key: 'electricos', label: 'Eléctricos', shortLabel: 'Eléctricos' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'navidad-2026',
    kicker: 'Campaña de diciembre · Navidad Nissan 2026',
    title: 'Esta Navidad estrena tu nuevo',
    accentWord: 'Nissan 2026',
    subtitle:
      'Cierra el año con condiciones especiales de temporada, evaluación preferencial CrediNissan y garantía oficial en toda nuestra red en Venezuela.',
    image: '/src/assets/images/hero_navidad_nissan_1797011992770.jpg',
    imageAlt: 'SUV Nissan 2026 rojo carmesí frente a concesionario iluminado con árboles y coronas de Navidad',
    primaryCta: 'Cotizar oferta navideña',
    primaryModelId: 'pathfinder-2026',
    secondaryCta: 'Explorar gama SUV',
    secondarySegment: 'suvs',
    festive: true,
  },
  {
    id: 'frontier-pro4x',
    kicker: 'Nissan Frontier PRO-4X · Trabajo y Aventura',
    title: 'Ingeniería 4x4 lista para',
    accentWord: 'cualquier terreno',
    subtitle:
      'Chasis totalmente encajonado, suspensión Bilstein® en versión PRO-4X, bloqueo de diferencial trasero y capacidad de remolque para toda Venezuela.',
    image: '/src/assets/images/hero_frontier_venezuela_1797012137455.jpg',
    imageAlt: 'Nissan Frontier PRO-4X 2026 en trocha de tierra roja rodeada de selva tropical, palmas de moriche y tepuyes de la Gran Sabana en Venezuela',
    primaryCta: 'Cotizar Frontier 2026',
    primaryModelId: 'frontier-2026',
    secondaryCta: 'Ver Pickups',
    secondarySegment: 'pickups',
  },
  {
    id: 'ev-mobility',
    kicker: 'Movilidad Electrificada 2026 · EV y PHEV',
    title: 'Eficiencia silenciosa con',
    accentWord: 'LEAF y Rogue PHEV',
    subtitle:
      'Conducción 100% eléctrica en el nuevo crossover LEAF 2026 o flexibilidad híbrida enchufable en Rogue Plug-in Hybrid con frenado regenerativo e-Pedal.',
    image: '/src/assets/images/hero_leaf_playa_1797012300575.jpg',
    imageAlt: 'Nissan LEAF 2026 eléctrico color plata en carretera costera frente a playa caribeña con palmeras al atardecer',
    primaryCta: 'Cotizar modelo EV',
    primaryModelId: 'leaf-2026',
    secondaryCta: 'Explorar eléctricos',
    secondarySegment: 'electricos',
  },
];

export const HERO_CREDENTIALS = [
  { value: '3 años / 100.000 km', label: 'Garantía oficial de fábrica' },
  { value: '13 modelos', label: 'Portafolio comercial 2026' },
  { value: '8 ciudades', label: 'Red autorizada en Venezuela' },
  { value: '48 horas', label: 'Evaluación referencial CrediNissan' },
];

export const NISSAN_MODELS: NissanModel[] = [
  {
    id: 'rogue-2026',
    name: 'Nissan Rogue',
    year: 2026,
    segment: 'suvs',
    segmentLabel: 'SUV Mediano',
    version: 'SV · Rock Creek · Platinum',
    techTag: 'VC-Turbo · AWD',
    techTone: 'default',
    priceLabel: 'Desde $39.900',
    numericPrice: 39900,
    image: '/src/assets/images/hero_suv_rogue_1797006535226.jpg',
    silhouette: 'crossover-phev',
    dimensions: { length: '4.648 mm', wheelbase: '2.705 mm', clearance: '208 mm' },
    swatches: [
      {
        name: 'Blanco Perlado Bitono',
        hex: '#E8E9EC',
        roofHex: '#15181C',
        image: '/src/assets/images/hero_suv_rogue_1797006535226.jpg',
      },
      {
        name: 'Gris Boulder',
        hex: '#5A616A',
        roofHex: '#15181C',
        image: '/src/assets/images/rogue_gris_boulder_1797040207407.jpg',
      },
      {
        name: 'Rojo Escarlata',
        hex: '#B90B2E',
        roofHex: '#15181C',
        image: '/src/assets/images/rogue_rojo_escarlata_1797040207396.jpg',
      },
      {
        name: 'Negro Super',
        hex: '#1A1D22',
        image: '/src/assets/images/rogue_negro_super_1797040209672.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '1.5L VC-Turbo (201 hp)' },
      { label: 'Tracción', value: 'Intelligent AWD · 5 modos' },
      { label: 'Capacidad', value: '5 pasajeros · 1.033 L carga' },
    ],
    description:
      'SUV familiar con motor de compresión variable VC-Turbo, integración nativa con Google Built-in y cámara 3D con vista de capó transparente para estacionamiento y rutas irregulares.',
    fullSpecs: {
      Motor: '1.5L 3 cil. VC-Turbo (Compresión Variable)',
      'Potencia / Torque': '201 hp / 225 lb-pie',
      Transmisión: 'Automática Xtronic CVT',
      Tracción: 'Intelligent AWD con selector de 5 modos',
      Infoentretenimiento: 'Pantalla 12.3" con Google Built-in',
      Cámaras: 'Monitor 3D Invisible Hood View',
      Maletero: '1.033 litros tras segunda fila',
      Seguridad: '10 airbags + Safety Shield® 360',
    },
    features: [
      'Vista de capó transparente (Invisible Hood View)',
      'Compuerta trasera eléctrica manos libres',
      'Head-Up Display a color de 10.8 pulgadas',
      'Asientos delanteros acolchados en cuero semianilina (Platinum)',
    ],
    featuredOrder: 1,
  },
  {
    id: 'frontier-2026',
    name: 'Nissan Frontier',
    year: 2026,
    segment: 'pickups',
    segmentLabel: 'Pickup Mediana',
    version: 'SE 4x4 · Navara · PRO-4X',
    techTag: 'PRO-4X · 4x4',
    techTone: 'performance',
    priceLabel: 'Desde $43.900',
    numericPrice: 43900,
    image: '/src/assets/images/hero_frontier_pro4x_1797006536155.jpg',
    silhouette: 'pickup-4x4',
    dimensions: { length: '5.339 mm', wheelbase: '3.200 mm', clearance: '249 mm' },
    swatches: [
      {
        name: 'Gris Boulder PRO-4X',
        hex: '#63686E',
        image: '/src/assets/images/hero_frontier_pro4x_1797006536155.jpg',
      },
      {
        name: 'Verde Táctico',
        hex: '#4B5548',
        image: '/src/assets/images/frontier_verde_tactico_1797040210670.jpg',
      },
      {
        name: 'Rojo Alerta',
        hex: '#C3002F',
        image: '/src/assets/images/frontier_rojo_alerta_1797040210914.jpg',
      },
      {
        name: 'Blanco Glaciar',
        hex: '#E5E7EB',
        image: '/src/assets/images/frontier_blanco_glaciar_1797040212131.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '3.8L V6 (310 hp) / 2.5L Diésel' },
      { label: 'Tracción', value: '4x4 4HI/4LO · Bloqueo trasero' },
      { label: 'Enfoque', value: 'Carga 1.000+ kg y off-road' },
    ],
    description:
      'Construida sobre chasis totalmente encajonado de acero de alta resistencia. Disponible en configuración PRO-4X con amortiguadores Bilstein® y alternativa regional Navara orientada a trabajo intensivo.',
    fullSpecs: {
      Motorización: '3.8L V6 (310 hp) / Opción regional 2.5L Turbo Diésel',
      Transmisión: 'Automática 9 vel. (V6) / Manual 6v o Aut. 7v',
      Tracción: '4x4 Shift-on-the-Fly con reductora 4LO',
      'Suspensión PRO-4X': 'Amortiguadores todoterreno Bilstein®',
      'Capacidad de carga': 'Hasta 1.040 kg según versión',
      'Capacidad de remolque': 'Hasta 3.240 kg',
      Asistencias: 'Monitor Off-Road 360° activo en 4LO',
      Configuración: 'Doble Cabina · 5 pasajeros',
    },
    features: [
      'Bloqueo electrónico de diferencial trasero en PRO-4X',
      'Sistema Utili-track® con rieles y ganchos corredizos en platón',
      'Toma de corriente auxiliar de 120V en la caja trasera',
      'Pantalla táctil de 12.3" con Apple CarPlay inalámbrico',
    ],
    featuredOrder: 2,
  },
  {
    id: 'sentra-2026',
    name: 'Nissan Sentra',
    year: 2026,
    segment: 'sedanes',
    segmentLabel: 'Sedán Compacto',
    version: 'Sense · Advance · SR',
    techTag: 'Safety Shield 360',
    techTone: 'default',
    priceLabel: 'Desde $28.900',
    numericPrice: 28900,
    image: '/src/assets/images/studio_sedan_sentra_1797006539967.jpg',
    silhouette: 'sedan-compact',
    dimensions: { length: '4.646 mm', wheelbase: '2.712 mm', clearance: '124 mm' },
    swatches: [
      {
        name: 'Gris Grafito',
        hex: '#3B414B',
        roofHex: '#15181C',
        image: '/src/assets/images/studio_sedan_sentra_1797006539967.jpg',
      },
      {
        name: 'Rojo Carmesí',
        hex: '#C3002F',
        roofHex: '#15181C',
        image: '/src/assets/images/sentra_rojo_carmesi_1797041389124.jpg',
      },
      {
        name: 'Blanco Perlado',
        hex: '#E6E7EA',
        roofHex: '#1B1F26',
        image: '/src/assets/images/sentra_blanco_perlado_1797041389906.jpg',
      },
      {
        name: 'Negro Obsidiana',
        hex: '#1B1F24',
        image: '/src/assets/images/sentra_negro_obsidiana_1797041391129.jpg',
      },
      {
        name: 'Plata Metálico',
        hex: '#9AA3AE',
        roofHex: '#1B1F24',
        image: '/src/assets/images/sentra_plata_metalico_1797041393794.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '2.0L DOHC 4 cil. (149 hp)' },
      { label: 'Transmisión', value: 'Xtronic CVT calibración D-Step' },
      { label: 'Enfoque', value: 'Eficiencia diaria y confort' },
    ],
    description:
      'Sedán de proporción deportiva, suspensión trasera independiente multibrazo y cabina enfocada en ergonomía con asientos delanteros Zero Gravity para recorridos largos.',
    fullSpecs: {
      Motor: '2.0L 4 cilindros en línea',
      'Potencia / Torque': '149 hp / 146 lb-pie',
      Transmisión: 'Automática Xtronic CVT',
      Tracción: 'Delantera (FWD)',
      'Consumo estimado': '16.5 km/L combinado',
      Maletero: '405 litros',
      Conectividad: 'Pantalla táctil 8" Apple CarPlay & Android Auto',
      Seguridad: '6 bolsas de aire + Safety Shield® 360',
    },
    features: [
      'Asientos delanteros ergonómicos Zero Gravity',
      'Monitor Inteligente de Visión Periférica 360° (AVM)',
      'Frenado autónomo de emergencia con detección de peatones',
      'Faros delanteros Full LED con firma diurna en SR',
    ],
    featuredOrder: 3,
  },
  {
    id: 'z-2026',
    name: 'Nissan Z',
    year: 2026,
    segment: 'sedanes',
    segmentLabel: 'Coupé Deportivo',
    version: 'Sport · Performance · NISMO',
    techTag: 'V6 Twin-Turbo',
    techTone: 'performance',
    priceLabel: 'Consultar precio',
    numericPrice: 62000,
    image: '/src/assets/images/studio_coupe_z_1797006539140.jpg',
    silhouette: 'coupe-sport',
    dimensions: { length: '4.379 mm', wheelbase: '2.550 mm', clearance: '122 mm' },
    swatches: [
      {
        name: 'Rojo Pasión Bitono',
        hex: '#B50E2A',
        roofHex: '#121417',
        image: '/src/assets/images/studio_coupe_z_1797006539140.jpg',
      },
      {
        name: 'Gris Gun Metallic',
        hex: '#434952',
        roofHex: '#121417',
        image: '/src/assets/images/z_gris_metallic_1797040531939.jpg',
      },
      {
        name: 'Blanco Everest',
        hex: '#EAECEF',
        roofHex: '#121417',
        image: '/src/assets/images/z_blanco_everest_1797040532207.jpg',
      },
      {
        name: 'Negro Diamante',
        hex: '#14171A',
        image: '/src/assets/images/z_negro_diamante_1797040533336.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '3.0L V6 Twin-Turbo (400 hp)' },
      { label: 'Tracción / Caja', value: 'RWD · Manual 6v / Aut. 9v' },
      { label: 'Enfoque', value: 'Desempeño deportivo puro' },
    ],
    description:
      'Heredero directo de la saga deportiva Z: motor V6 biturbo de 400 caballos, tracción trasera con diferencial mecánico de deslizamiento limitado y cabina orientada al conductor.',
    fullSpecs: {
      Motor: '3.0L V6 Twin-Turbo (VR30DDTT)',
      'Potencia / Torque': '400 hp (420 hp NISMO) / 350 lb-pie',
      Transmisión: 'Manual 6 vel. SynchroRev / Automática 9 vel.',
      Tracción: 'Trasera (RWD) con Launch Control',
      Frenos: 'Akebono® aluminio 4 pistones delanteros',
      Rines: 'Aleación forjada RAYS® de 19 pulgadas',
      Instrumentación: 'Clúster digital 12.3" con modo Sport',
      Configuración: 'Coupé biplaza deportivo',
    },
    features: [
      'Diferencial mecánico de deslizamiento limitado',
      'Tres indicadores analógicos superiores (Turbo, Velocidad, Voltaje)',
      'Launch Control y sincronización de revoluciones al reducir',
      'Butacas deportivas tapizadas en cuero y gamuza sintética',
    ],
    featuredOrder: 4,
  },
  {
    id: 'armada-2026',
    name: 'Nissan Armada',
    year: 2026,
    segment: 'suvs',
    segmentLabel: 'SUV Full-Size',
    version: 'SL · PRO-4X · Platinum Reserve',
    techTag: 'V6 Twin-Turbo · PRO-4X',
    techTone: 'performance',
    priceLabel: 'Consultar precio',
    numericPrice: 82000,
    image: '/src/assets/images/studio_suv_armada_1797006539153.jpg',
    silhouette: 'suv-flagship',
    dimensions: { length: '5.325 mm', wheelbase: '3.075 mm', clearance: '244 mm' },
    swatches: [
      {
        name: 'Carbón Obsidiana',
        hex: '#262B33',
        image: '/src/assets/images/studio_suv_armada_1797006539153.jpg',
      },
      {
        name: 'Blanco Aspen',
        hex: '#ECEEF0',
        roofHex: '#181B20',
        image: '/src/assets/images/armada_blanco_aspen_1797040534163.jpg',
      },
      {
        name: 'Gris Grafito',
        hex: '#4B525C',
        image: '/src/assets/images/armada_gris_grafito_1797040535451.jpg',
      },
      {
        name: 'Rojo Coulis',
        hex: '#8F0F24',
        image: '/src/assets/images/armada_rojo_coulis_1797040535542.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '3.5L V6 Twin-Turbo (425 hp)' },
      { label: 'Tracción', value: '4WD c/ reductora · Susp. neumática' },
      { label: 'Capacidad', value: '8 pasajeros · Remolque 3.85 ton' },
    ],
    description:
      'Buque insignia todoterreno de Nissan con chasis de largueros reforzado, nuevo V6 biturbo de 425 hp, suspensión neumática adaptativa y primera edición Armada PRO-4X.',
    fullSpecs: {
      Motor: '3.5L V6 Twin-Turbo (VR35DDTT)',
      'Potencia / Torque': '425 hp / 516 lb-pie',
      Transmisión: 'Automática de 9 velocidades',
      Tracción: 'Intelligent 4WD con caja transfer 4LO / 4HI',
      Suspensión: 'Neumática electrónica adaptativa',
      'Capacidad de remolque': 'Hasta 3.855 kg (8.500 lbs)',
      Pantallas: 'Doble pantalla Monolith de 14.3 pulgadas',
      Audio: 'Klipsch® Premium de 12 altavoces',
    },
    features: [
      'Bloqueo electrónico de diferencial trasero en Armada PRO-4X',
      'Placas protectoras metálicas inferiores de serie en PRO-4X',
      'Climatización biométrica con sensor infrarrojo',
      'ProPILOT Assist 2.1 con cámaras todoterreno de gran angular',
    ],
    featuredOrder: 5,
  },
  {
    id: 'leaf-2026',
    name: 'Nissan LEAF',
    year: 2026,
    segment: 'electricos',
    segmentLabel: 'Crossover Eléctrico',
    version: 'S+ · SV+ · Platinum+ EV',
    techTag: '100% EV',
    techTone: 'electric',
    priceLabel: 'Desde $37.500',
    numericPrice: 37500,
    image: '/src/assets/images/hero_leaf_ev_1797006537243.jpg',
    silhouette: 'crossover-urban',
    dimensions: { length: '4.405 mm', wheelbase: '2.690 mm', clearance: '165 mm' },
    swatches: [
      {
        name: 'Plata Líquida Bitono',
        hex: '#B4BCC6',
        roofHex: '#15181C',
        image: '/src/assets/images/hero_leaf_ev_1797006537243.jpg',
      },
      {
        name: 'Blanco Perla',
        hex: '#EAECEF',
        roofHex: '#15181C',
        image: '/src/assets/images/leaf_blanco_perla_1797040616551.jpg',
      },
      {
        name: 'Gris Grafito',
        hex: '#434A54',
        roofHex: '#15181C',
        image: '/src/assets/images/leaf_gris_grafito_1797040617592.jpg',
      },
      {
        name: 'Rojo Carmesí',
        hex: '#C3002F',
        roofHex: '#15181C',
        image: '/src/assets/images/leaf_rojo_carmesi_1797040618168.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Tren motriz', value: '100% Eléctrico (214 hp)' },
      { label: 'Autonomía', value: 'Hasta 480 km estimados' },
      { label: 'Recarga DC', value: '10% a 80% en ~35 min' },
    ],
    description:
      'El referente eléctrico de Nissan adopta para 2026 una silueta crossover aerodinámica de piso plano, batería refrigerada por líquido y conducción de un pedal e-Pedal Step.',
    fullSpecs: {
      Motorización: 'Motor eléctrico síncrono de imanes permanentes',
      'Potencia / Torque': '214 hp / 261 lb-pie instantáneo',
      Batería: 'Iones de litio refrigerada por líquido (75 kWh)',
      'Autonomía estimada': 'Hasta 480 km por carga completa',
      'Carga rápida DC': '10% a 80% en aproximadamente 35 min',
      Conducción: 'e-Pedal Step con frenado regenerativo',
      Cabina: 'Piso plano + doble pantalla panorámica',
      Emisiones: '0 g/km CO₂ · Sin cambios de aceite',
    },
    features: [
      'Puerto de carga rápida compatible con adaptador CCS / NACS',
      'Menor costo de mantenimiento preventivo frente a combustión',
      'Techo panorámico electrocrómico disponible en Platinum+',
      'Suite completa de asistencias Nissan Safety Shield® 360',
    ],
    featuredOrder: 6,
  },

  // --- Secondary & Sibling Models (Japanese Studio Elevation Plates) ---
  {
    id: 'kicks-2026',
    name: 'Nissan Kicks',
    year: 2026,
    segment: 'suvs',
    segmentLabel: 'Crossover Urbano',
    version: 'Nueva Generación · SV · SR AWD',
    techTag: 'AWD Disponible',
    techTone: 'default',
    priceLabel: 'Desde $29.800',
    numericPrice: 29800,
    image: '/src/assets/images/studio_kicks_2026_1797009878379.jpg',
    silhouette: 'crossover-urban',
    dimensions: { length: '4.366 mm', wheelbase: '2.657 mm', clearance: '213 mm' },
    swatches: [
      {
        name: 'Rojo Carmesí Bitono',
        hex: '#C3002F',
        roofHex: '#14171A',
        image: '/src/assets/images/studio_kicks_2026_1797009878379.jpg',
      },
      {
        name: 'Blanco Perlado Bitono',
        hex: '#E3E5E8',
        roofHex: '#14171A',
        image: '/src/assets/images/kicks_blanco_perlado_1797040618814.jpg',
      },
      {
        name: 'Gris Grafito',
        hex: '#434A54',
        roofHex: '#14171A',
        image: '/src/assets/images/kicks_gris_grafito_1797040620755.jpg',
      },
      {
        name: 'Plata Metálico',
        hex: '#9DA6B0',
        image: '/src/assets/images/kicks_plata_metalico_1797040620556.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '2.0L 4 cil. (141 hp)' },
      { label: 'Tracción', value: 'Intelligent AWD / FWD' },
      { label: 'Despeje', value: '213 mm · 5 pasajeros' },
    ],
    description:
      'Rediseño total para 2026 con mayor habitabilidad trasera, despeje al suelo de 213 mm ideal para vías urbanas venezolanas, doble pantalla de 12.3" y opción de tracción integral.',
    fullSpecs: {
      Motor: '2.0L DOHC 4 cilindros',
      'Potencia / Torque': '141 hp / 140 lb-pie',
      Transmisión: 'Xtronic CVT de nueva calibración',
      Tracción: 'FWD o Intelligent AWD',
      'Altura libre al suelo': '213 mm',
      Pantallas: 'Doble pantalla digital hasta 12.3"',
      Audio: 'Bose® Personal Plus en cabecera',
      Capacidad: '5 pasajeros',
    },
    features: [
      'Techo panorámico corredizo disponible',
      'Parlantes Bose® integrados en los apoyacabezas delanteros',
      'Asistencia ProPILOT Assist en versión SR',
      'Iluminación Full LED frontal de firma horizontal',
    ],
    featuredOrder: 7,
  },
  {
    id: 'kicks-play-2026',
    name: 'Nissan Kicks Play',
    year: 2026,
    segment: 'suvs',
    segmentLabel: 'Crossover Compacto',
    version: 'Sense · Advance',
    techTag: 'Edición Urbana',
    techTone: 'default',
    priceLabel: 'Desde $24.900',
    numericPrice: 24900,
    image: '/src/assets/images/studio_kicks_play_2026_1797011252262.jpg',
    silhouette: 'crossover-classic',
    dimensions: { length: '4.309 mm', wheelbase: '2.620 mm', clearance: '200 mm' },
    swatches: [
      {
        name: 'Gris Grafito',
        hex: '#4B525C',
        image: '/src/assets/images/studio_kicks_play_2026_1797011252262.jpg',
      },
      {
        name: 'Blanco Puro',
        hex: '#E4E6EA',
        image: '/src/assets/images/kicksplay_blanco_puro_1797041030580.jpg',
      },
      {
        name: 'Rojo Escarlata',
        hex: '#B90B2E',
        image: '/src/assets/images/kicksplay_rojo_escarlata_1797041031597.jpg',
      },
      {
        name: 'Negro Obsidiana',
        hex: '#1B1F24',
        image: '/src/assets/images/kicksplay_negro_obsidiana_1797041032964.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '1.6L Eficiente (118 hp)' },
      { label: 'Transmisión', value: 'Automática Xtronic CVT' },
      { label: 'Enfoque', value: 'Bajo consumo y mantenimiento' },
    ],
    description:
      'Alternativa de entrada a la familia SUV de Nissan con mecánica probada, dirección ágil y amplio maletero de 432 litros pensado para el día a día en ciudad.',
    fullSpecs: {
      Motor: '1.6L 4 cilindros 16 válvulas',
      'Potencia / Torque': '118 hp / 110 lb-pie',
      Transmisión: 'Automática Xtronic CVT',
      Tracción: 'Delantera (FWD)',
      Maletero: '432 litros',
      Seguridad: '6 bolsas de aire + Control de estabilidad (VDC)',
      Conectividad: 'Pantalla táctil 8" NissanConnect',
      Capacidad: '5 pasajeros',
    },
    features: [
      'Mecánica confiable de bajo costo operativo',
      'Sensores traseros y cámara de reversa',
      'Rines de aleación bitono de 17 pulgadas',
      'Llave inteligente iKey con encendido por botón',
    ],
    featuredOrder: 12,
  },
  {
    id: 'rogue-phev-2026',
    name: 'Nissan Rogue Plug-in Hybrid',
    year: 2026,
    segment: 'suvs',
    segmentLabel: 'SUV Híbrido Enchufable',
    version: 'e-4ORCE · PHEV AWD',
    techTag: 'PHEV · AWD',
    techTone: 'electric',
    priceLabel: 'Desde $46.900',
    numericPrice: 46900,
    image: '/src/assets/images/studio_rogue_phev_2026_1797011252436.jpg',
    silhouette: 'crossover-phev',
    dimensions: { length: '4.680 mm', wheelbase: '2.706 mm', clearance: '205 mm' },
    swatches: [
      {
        name: 'Plata Titanio Bitono',
        hex: '#9FA8B3',
        roofHex: '#15181C',
        image: '/src/assets/images/studio_rogue_phev_2026_1797011252436.jpg',
      },
      {
        name: 'Blanco Perlado Bitono',
        hex: '#E6E7EA',
        roofHex: '#15181C',
        image: '/src/assets/images/phev_blanco_perlado_1797041033641.jpg',
      },
      {
        name: 'Gris Grafito',
        hex: '#3D434D',
        image: '/src/assets/images/phev_gris_grafito_1797041034633.jpg',
      },
      {
        name: 'Negro Diamante',
        hex: '#191D22',
        image: '/src/assets/images/phev_negro_diamante_1797041035419.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Tren motriz', value: 'Híbrido Enchufable Dual (248 hp)' },
      { label: 'Tracción', value: 'AWD eléctrico instantáneo' },
      { label: 'Enfoque', value: 'Eléctrico urbano + autonomía ruta' },
    ],
    description:
      'Permite realizar trayectos diarios en modo 100% eléctrico y alternar automáticamente a propulsión híbrida en carretera abierta sin depender de electrolineras interurbanas.',
    fullSpecs: {
      Sistema: 'Híbrido Enchufable (PHEV) + Batería Li-Ion',
      'Potencia combinada': '248 hp estimados',
      Tracción: 'Integral eléctrica AWD',
      'Modos de gestión': 'EV Pure · Save · Charge · Hybrid',
      'Carga doméstica AC': 'Compatible 110V / 220V',
      Regeneración: 'Levas al volante + modo e-Pedal Step',
      Asistencias: 'Safety Shield® 360 + ProPILOT Assist',
      Capacidad: '5 pasajeros',
    },
    features: [
      'Recorridos diarios silenciosos sin consumo de gasolina',
      'Cero ansiedad de autonomía en viajes largos por autopista',
      'Salida auxiliar de energía de 1.500W para equipos',
      'Pre-acondicionamiento remoto de cabina',
    ],
    featuredOrder: 13,
  },
  {
    id: 'murano-2026',
    name: 'Nissan Murano',
    year: 2026,
    segment: 'suvs',
    segmentLabel: 'Crossover Premium',
    version: 'SL · Platinum AWD',
    techTag: 'Nuevo Diseño 2026',
    techTone: 'default',
    priceLabel: 'Desde $49.500',
    numericPrice: 49500,
    image: '/src/assets/images/studio_murano_2026_1797009879059.jpg',
    silhouette: 'crossover-coupe',
    dimensions: { length: '4.900 mm', wheelbase: '2.824 mm', clearance: '211 mm' },
    swatches: [
      {
        name: 'Blanco Everest Bitono',
        hex: '#E8E9EC',
        roofHex: '#15181C',
        image: '/src/assets/images/studio_murano_2026_1797009879059.jpg',
      },
      {
        name: 'Rojo Aurora',
        hex: '#9E142C',
        roofHex: '#15181C',
        image: '/src/assets/images/murano_rojo_aurora_1797040721498.jpg',
      },
      {
        name: 'Gris Ahumado',
        hex: '#494F59',
        roofHex: '#15181C',
        image: '/src/assets/images/murano_gris_ahumado_1797040722095.jpg',
      },
      {
        name: 'Negro Obsidiana',
        hex: '#181B20',
        image: '/src/assets/images/murano_negro_obsidiana_1797040723570.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '2.0L VC-Turbo (241 hp)' },
      { label: 'Transmisión', value: 'Automática 9 vel. · AWD' },
      { label: 'Enfoque', value: 'Confort ejecutivo y cabina lounge' },
    ],
    description:
      'Completamente renovado con proporciones más anchas, nueva caja automática de 9 velocidades, doble pantalla de 12.3 pulgadas y asientos delanteros ventilados con función de masaje.',
    fullSpecs: {
      Motor: '2.0L VC-Turbo 4 cilindros',
      'Potencia / Torque': '241 hp / 260 lb-pie',
      Transmisión: 'Automática de 9 velocidades',
      Tracción: 'Intelligent AWD de serie en Platinum',
      Rines: 'Aleación aerodinámica hasta 21"',
      Confort: 'Asientos delanteros climatizados con masaje',
      Iluminación: 'Ambiental LED interior configurable (64 tonos)',
      Capacidad: '5 pasajeros',
    },
    features: [
      'Tablero con acabado translúcido tipo Murano Glass',
      'Asientos delanteros con calefacción, ventilación y masaje',
      'Techo panorámico corredizo SkyView',
      'Cámaras 3D de 360° con vista de capó invisible',
    ],
    featuredOrder: 8,
  },
  {
    id: 'pathfinder-2026',
    name: 'Nissan Pathfinder',
    year: 2026,
    segment: 'suvs',
    segmentLabel: 'SUV 3 Filas',
    version: 'SL · Rock Creek · Platinum',
    techTag: 'V6 · 4WD · 8 Plazas',
    techTone: 'default',
    priceLabel: 'Desde $54.900',
    numericPrice: 54900,
    image: '/src/assets/images/studio_pathfinder_2026_1797009880872.jpg',
    silhouette: 'suv-3row',
    dimensions: { length: '5.022 mm', wheelbase: '2.900 mm', clearance: '195 mm' },
    swatches: [
      {
        name: 'Gris Boulder Bitono',
        hex: '#5D636B',
        roofHex: '#15181C',
        image: '/src/assets/images/studio_pathfinder_2026_1797009880872.jpg',
      },
      {
        name: 'Verde Baja',
        hex: '#4F5A4E',
        roofHex: '#15181C',
        image: '/src/assets/images/pathfinder_verde_baja_1797040724347.jpg',
      },
      {
        name: 'Blanco Perla',
        hex: '#E5E7EA',
        roofHex: '#15181C',
        image: '/src/assets/images/pathfinder_blanco_perla_1797040725390.jpg',
      },
      {
        name: 'Rojo Escarlata',
        hex: '#B0102A',
        image: '/src/assets/images/pathfinder_rojo_escarlata_1797040724540.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '3.5L V6 DOHC (284 hp)' },
      { label: 'Tracción', value: '4WD Inteligente · 7 terrenos' },
      { label: 'Capacidad', value: '7 u 8 plazas · 2.7 ton remolque' },
    ],
    description:
      'SUV familiar de tres filas reales con motor V6 atmosférico, transmisión automática de 9 marchas y selector rotativo de siete modos de terreno para viajes largos.',
    fullSpecs: {
      Motor: '3.5L V6 Inyección Directa',
      'Potencia / Torque': '284 hp / 259 lb-pie (295 hp Rock Creek)',
      Transmisión: 'Automática de 9 velocidades',
      Tracción: '4WD Inteligente con 7 modos de manejo',
      'Capacidad de remolque': 'Hasta 2.721 kg (6.000 lbs)',
      Plazas: '7 u 8 pasajeros',
      Climatización: 'Automática Tri-Zona independiente',
      Seguridad: '10 airbags + ProPILOT Assist',
    },
    features: [
      'Acceso EZ FLEX® a 3ra fila incluso con silla infantil instalada',
      'Modos específicos para arena, lodo, remolque y grava',
      'Sistema de sonido Bose® de 13 parlantes',
      'Rines todoterreno con diseño beadlock en Rock Creek',
    ],
    featuredOrder: 9,
  },
  {
    id: 'altima-2026',
    name: 'Nissan Altima',
    year: 2026,
    segment: 'sedanes',
    segmentLabel: 'Sedán Ejecutivo',
    version: 'SR · SL · Platinum AWD',
    techTag: 'AWD Disponible',
    techTone: 'default',
    priceLabel: 'Desde $36.500',
    numericPrice: 36500,
    image: '/src/assets/images/studio_altima_2026_1797009881653.jpg',
    silhouette: 'sedan-exec',
    dimensions: { length: '4.900 mm', wheelbase: '2.824 mm', clearance: '135 mm' },
    swatches: [
      {
        name: 'Plata Pizarra',
        hex: '#9BA3AE',
        image: '/src/assets/images/studio_altima_2026_1797009881653.jpg',
      },
      {
        name: 'Gris Grafito',
        hex: '#3B414B',
        roofHex: '#15181C',
        image: '/src/assets/images/altima_gris_grafito_1797041393026.jpg',
      },
      {
        name: 'Rojo Carmesí',
        hex: '#C3002F',
        roofHex: '#15181C',
        image: '/src/assets/images/altima_rojo_carmesi_1797041392856.jpg',
      },
      {
        name: 'Blanco Perlado',
        hex: '#E6E7EA',
        roofHex: '#1B1F26',
        image: '/src/assets/images/altima_blanco_perlado_1797042715464.jpg',
      },
      {
        name: 'Negro Obsidiana',
        hex: '#1B1F24',
        image: '/src/assets/images/altima_negro_obsidiana_1797042715096.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '2.5L DIG 4 cil. (188 hp)' },
      { label: 'Tracción', value: 'Intelligent AWD / FWD' },
      { label: 'Enfoque', value: 'Confort ejecutivo en autopista' },
    ],
    description:
      'Sedán mediano de postura baja y cabina silenciosa con pantalla panorámica HD de 12.3 pulgadas, audio Bose® y tracción integral inteligente disponible.',
    fullSpecs: {
      Motor: '2.5L Inyección Directa de Gasolina (DIG)',
      'Potencia / Torque': '188 hp / 180 lb-pie',
      Transmisión: 'Xtronic CVT con paletas al volante',
      Tracción: 'FWD o Intelligent AWD',
      'Pantalla central': '12.3" HD táctil panorámica',
      Audio: 'Bose® Premium de 9 parlantes',
      Asistencias: 'ProPILOT Assist + Safety Shield® 360',
      Capacidad: '5 pasajeros · 436 L maletero',
    },
    features: [
      'Pantalla HD de 12.3" con Apple CarPlay inalámbrico',
      'Control crucero adaptativo con asistencia de carril',
      'Cargador inalámbrico para smartphone en consola',
      'Freno de estacionamiento electrónico con Auto-Hold',
    ],
    featuredOrder: 10,
  },
  {
    id: 'versa-2026',
    name: 'Nissan Versa',
    year: 2026,
    segment: 'sedanes',
    segmentLabel: 'Sedán Regional',
    version: 'Sense · Advance · Exclusive',
    techTag: 'Regional 2026',
    techTone: 'default',
    priceLabel: 'Desde $21.500',
    numericPrice: 21500,
    image: '/assets/aistudio/nissan_verce_720cefc4.jpg',
    silhouette: 'sedan-compact',
    dimensions: { length: '4.495 mm', wheelbase: '2.620 mm', clearance: '138 mm' },
    swatches: [
      {
        name: 'Azul Ártico',
        hex: '#1783C6',
        image: '/assets/aistudio/nissan_verce_720cefc4.jpg',
      },
      {
        name: 'Plata Brillante',
        hex: '#A5AEB8',
        image: '/src/assets/images/versa_plata_brillante_1797042717057.jpg',
      },
      {
        name: 'Blanco Puro',
        hex: '#E5E7EB',
        image: '/src/assets/images/versa_blanco_puro_1797042718719.jpg',
      },
      {
        name: 'Gris Grafito',
        hex: '#434A54',
        image: '/src/assets/images/versa_gris_grafito_1797042717512.jpg',
      },
      {
        name: 'Rojo Carmesí',
        hex: '#C3002F',
        image: '/src/assets/images/versa_rojo_carmesi_1797042718762.jpg',
      },
    ],
    summarySpecs: [
      { label: 'Motorización', value: '1.6L 4 cil. (118 hp)' },
      { label: 'Transmisión', value: 'Manual 5v / Xtronic CVT' },
      { label: 'Maletero', value: '482 L · Ideal ciudad y flotas' },
    ],
    description:
      'Referente regional por rendimiento de combustible, amplio baúl de 482 litros y dotación completa de seguridad desde la versión de entrada, ideal para particulares y flotas.',
    fullSpecs: {
      Motor: '1.6L DOHC 16 válvulas',
      'Potencia / Torque': '118 hp / 110 lb-pie',
      Transmisión: 'Manual 5 vel. o Xtronic CVT',
      Tracción: 'Delantera (FWD)',
      Maletero: '482 litros',
      Seguridad: '6 airbags + Alerta de colisión frontal',
      Conectividad: 'Pantalla 8" con Apple CarPlay & Android Auto',
      Capacidad: '5 pasajeros',
    },
    features: [
      'Monitor inteligente de visión 360° en Exclusive',
      'Control dinámico vehicular y asistente de ascenso en pendiente',
      'Alto rendimiento de combustible en tráfico urbano',
      'Disponibilidad prioritaria para flotas corporativas',
    ],
    featuredOrder: 11,
  },
];

export const DEALERSHIPS: Dealership[] = [
  {
    id: 'ccs-mercedes',
    city: 'Caracas',
    branch: 'Las Mercedes',
    region: 'Distrito Capital',
    address: 'Av. Principal de Las Mercedes, Torre Automotriz Nissan, P.B., Caracas.',
    hours: 'Lun–Vie 8:00 a. m. – 5:30 p. m. · Sáb 9:00 a. m. – 2:00 p. m.',
    phone: '+58 212 555 0199',
    services: ['Sala de ventas 2026', 'Punto de carga EV', 'Evaluación CrediNissan'],
  },
  {
    id: 'ccs-boleita',
    city: 'Caracas',
    branch: 'Boleíta Norte',
    region: 'Miranda',
    address: 'Av. Rómulo Gallegos cruce con calle Vargas, Edif. Servicio Nissan, Caracas.',
    hours: 'Lun–Vie 7:30 a. m. – 4:30 p. m. · Sáb 8:30 a. m. – 1:00 p. m.',
    phone: '+58 212 555 0144',
    services: ['Taller certificado', 'Repuestos genuinos', 'Bahía EV / Híbrido'],
  },
  {
    id: 'valencia',
    city: 'Valencia',
    branch: 'Zona Industrial',
    region: 'Carabobo',
    address: 'Av. Henry Ford, parcela B-14, Zona Industrial Sur, Valencia.',
    hours: 'Lun–Vie 8:00 a. m. – 5:00 p. m. · Sáb 9:00 a. m. – 1:00 p. m.',
    phone: '+58 241 555 0182',
    services: ['Sala de ventas 2026', 'Atención flotas', 'Taller y latonería'],
  },
  {
    id: 'maracay',
    city: 'Maracay',
    branch: 'Av. Bolívar Este',
    region: 'Aragua',
    address: 'Av. Bolívar Este #210, sector La Barraca, Maracay.',
    hours: 'Lun–Vie 8:00 a. m. – 5:00 p. m.',
    phone: '+58 243 555 0126',
    services: ['Sala de ventas 2026', 'Mantenimiento expreso', 'Repuestos genuinos'],
  },
  {
    id: 'barquisimeto',
    city: 'Barquisimeto',
    branch: 'Zona Este',
    region: 'Lara',
    address: 'Av. Lara con Av. Bracamonte, Complejo Nissan Occidente, Barquisimeto.',
    hours: 'Lun–Vie 8:00 a. m. – 5:00 p. m. · Sáb 9:00 a. m. – 1:00 p. m.',
    phone: '+58 251 555 0175',
    services: ['Sala de ventas 2026', 'Taller certificado', 'Repuestos genuinos'],
  },
  {
    id: 'maracaibo',
    city: 'Maracaibo',
    branch: 'Bella Vista',
    region: 'Zulia',
    address: 'Av. 4 Bella Vista entre calles 74 y 75, Maracaibo.',
    hours: 'Lun–Vie 8:00 a. m. – 5:00 p. m. · Sáb 9:00 a. m. – 1:30 p. m.',
    phone: '+58 261 555 0160',
    services: ['Sala de ventas 2026', 'Taller 4x4 y flotas', 'Punto de carga EV'],
  },
  {
    id: 'lecheria',
    city: 'Lechería',
    branch: 'Av. Intercomunal',
    region: 'Anzoátegui',
    address: 'Av. Intercomunal Jorge Rodríguez, sector Las Garzas, Lechería.',
    hours: 'Lun–Vie 8:00 a. m. – 5:00 p. m. · Sáb 9:00 a. m. – 1:00 p. m.',
    phone: '+58 281 555 0138',
    services: ['Sala de ventas 2026', 'Mantenimiento programado', 'Repuestos genuinos'],
  },
  {
    id: 'puerto-ordaz',
    city: 'Puerto Ordaz',
    branch: 'Alta Vista',
    region: 'Bolívar',
    address: 'Av. Paseo Caroní, sector Unare / Alta Vista Sur, Puerto Ordaz.',
    hours: 'Lun–Vie 8:00 a. m. – 4:30 p. m.',
    phone: '+58 286 555 0153',
    services: ['Sala de ventas 2026', 'Especialistas Frontier', 'Taller certificado'],
  },
];

export const AFTERSALES_PILLARS = [
  {
    index: '01.',
    title: 'Mantenimiento programado',
    detail:
      'Planes preventivos cada 5.000 o 10.000 km con tarifas referenciales transparentes y entrega el mismo día bajo cita previa.',
  },
  {
    index: '02.',
    title: 'Repuestos genuinos',
    detail:
      'Inventario verificado de componentes Nissan Genuine Parts con respaldo directo de fábrica en pieza y mano de obra.',
  },
  {
    index: '03.',
    title: 'Diagnóstico Nissan Consult',
    detail:
      'Técnicos certificados en electrónica, cajas Xtronic CVT, motores VC-Turbo y trenes 4x4 de trabajo pesado.',
  },
  {
    index: '04.',
    title: 'Soporte EV e híbrido',
    detail:
      'Bahías de alta tensión equipadas para Nissan LEAF 2026 y Rogue Plug-in Hybrid, además de puntos de carga en sedes seleccionadas.',
  },
];

export const INNOVATION_HIGHLIGHTS: {
  label: string;
  title: string;
  summary: string;
  actionLabel: string;
  filterQuery: string;
  segment: SegmentKey;
}[] = [
  {
    label: 'Seguridad activa',
    title: 'Nissan Safety Shield® 360 en toda la gama',
    summary:
      'Frenado autónomo de emergencia con detección de peatones, alerta de punto ciego, tráfico cruzado trasero y asistencia de carril integrados desde versiones clave.',
    actionLabel: 'Ver modelos equipados',
    filterQuery: '',
    segment: 'todos',
  },
  {
    label: 'Tracción y desempeño',
    title: 'Intelligent AWD y chasis PRO-4X',
    summary:
      'Reparto electrónico de torque en Kicks, Altima, Rogue y Murano, junto a reductora 4LO y bloqueo trasero de diferencial en Frontier y Armada PRO-4X.',
    actionLabel: 'Filtrar PRO-4X',
    filterQuery: 'PRO-4X',
    segment: 'todos',
  },
  {
    label: 'Electrificación 2026',
    title: 'LEAF 100% eléctrico y Rogue Plug-in Hybrid',
    summary:
      'Dos rutas hacia la eficiencia: movilidad urbana cero emisiones con carga rápida DC en LEAF o versatilidad híbrida enchufable para viajes largos en Rogue PHEV.',
    actionLabel: 'Explorar electrificados',
    filterQuery: '',
    segment: 'electricos',
  },
];
