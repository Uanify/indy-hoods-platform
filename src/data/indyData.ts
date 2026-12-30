export type Lang = 'en' | 'es';

export interface SiteSettings {
  companyName: string;
  taglineEn: string;
  taglineEs: string;
  phoneOffice: string;
  phoneDispatch: string;
  whatsappNumber: string;
  email: string;
  address: string;
  hoursEn: string;
  hoursEs: string;
  emergencyNoteEn: string;
  emergencyNoteEs: string;
  logoColor: string;
  logoBlack: string;
  bbbUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  statInstalls: string;
  statReviews: string;
  statFailedInspections: string;
}

export interface ServiceDivision {
  id: string;
  slug: string;
  code: string;
  titleEn: string;
  titleEs: string;
  subtitleEn: string;
  subtitleEs: string;
  descriptionEn: string;
  descriptionEs: string;
  highlightsEn: string[];
  highlightsEs: string[];
  complianceBadge: string;
  image: string;
  visible: boolean;
}

export interface CatalogItem {
  id: string;
  sku: string;
  nameEn: string;
  nameEs: string;
  category:
    | 'Baffle Grease Filters'
    | 'Fire Extinguishers'
    | 'NFPA 96 Compliance Hardware'
    | 'Exhaust & Make-Up Air Parts'
    | 'Hood Packages';
  price: number;
  unitLabelEn: string;
  unitLabelEs: string;
  specsEn: string;
  specsEs: string;
  inStock: boolean;
  visible: boolean;
  badge?: string;
  image: string;
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  vertical: 'Quick-Service Franchise' | 'Full-Service Restaurant' | 'Food Truck & Trailer' | 'Ghost Kitchen' | 'School & Healthcare';
  city: string;
  hoodSpec: string;
  cfmRating: string;
  turnaround: string;
  summaryEn: string;
  summaryEs: string;
  photos: string[];
  visible: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  roleEn: string;
  roleEs: string;
  certifications: string;
  bioEn: string;
  bioEs: string;
  photo: string;
  orderIndex: number;
  visible: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  businessTypeEn: string;
  businessTypeEs: string;
  city: string;
  rating: number;
  quoteEn: string;
  quoteEs: string;
  serviceTag: string;
  visible: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  keywords: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  visible: boolean;
}

export type LeadKind = 'Hood Configurator' | 'Service & Inspection Quote' | 'Parts Catalog Order';
export type LeadStatus = 'New' | 'Contacted' | 'Site Visit Scheduled' | 'Quoted' | 'Won';

export interface LeadRecord {
  id: string;
  createdAt: string;
  kind: LeadKind;
  status: LeadStatus;
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  city: string;
  timeline: string;
  serviceOrSummary: string;
  technicalDetails: string;
  estimatedValue?: string;
}

export const INITIAL_SETTINGS: SiteSettings = {
  companyName: 'Indy Hoods, LLC',
  taglineEn: "Indianapolis' #1 Turn-Key Commercial Kitchen Hood & UL-300 Fire Suppression Contractor",
  taglineEs: 'Contratista #1 Llave en Mano de Campanas Comerciales y Supresión Contra Incendios UL-300 en Indianápolis',
  phoneOffice: '(317) 731-7170',
  phoneDispatch: '(317) 397-5842',
  whatsappNumber: '13173975842',
  email: 'info@indyhoods.com',
  address: '1367 Sadlier Circle South Drive, Indianapolis, IN 46239',
  hoursEn: 'Mon – Fri: 8:00 AM – 5:00 PM EST',
  hoursEs: 'Lun – Vie: 8:00 AM – 5:00 PM EST',
  emergencyNoteEn: 'Same-Day Emergency Exhaust Fan & Suppression Service Available',
  emergencyNoteEs: 'Servicio de Emergencia el Mismo Día en Extractores y Supresión',
  logoColor: 'https://indyhoods.com/wp-content/uploads/2023/07/Indy-Hoods-logo-color.png',
  logoBlack: 'https://indyhoods.com/wp-content/uploads/2023/07/Indy-Hoods-logo-black.png',
  bbbUrl: 'https://www.bbb.org/us/in/indianapolis/profile/fire-protection/indy-hoods-llc-0382-90033103',
  facebookUrl: 'https://www.facebook.com/Indyhoodsllc',
  instagramUrl: 'https://www.instagram.com/indy_hoods_llc',
  statInstalls: '650+',
  statReviews: '121',
  statFailedInspections: '0',
};

export const INITIAL_SERVICES: ServiceDivision[] = [
  {
    id: 'srv-custom-hoods',
    slug: 'custom-hoods',
    code: 'DIV-01',
    titleEn: 'Custom Commercial Kitchen Hoods',
    titleEs: 'Campanas Comerciales a Medida (Tipo I y II)',
    subtitleEn: 'Engineered for Your Exact Cooking Line, Ceiling Height & Airflow',
    subtitleEs: 'Diseñadas para su Línea de Cocción, Altura de Techo y Flujo CFM',
    descriptionEn:
      'Every commercial kitchen generates unique heat, grease, and smoke loads. We engineer and fabricate UL-listed Type I grease hoods and Type II heat/condensate hoods in heavy-gauge stainless steel—tailored for restaurants, franchises, food trucks, ghost kitchens, and institutional facilities across Indiana.',
    descriptionEs:
      'Cada cocina comercial genera cargas únicas de grasa, humo y calor. Diseñamos y fabricamos campanas Tipo I (grasa) y Tipo II (vapor/calor) en acero inoxidable con certificación UL para restaurantes, franquicias, food trucks y cocinas institucionales en todo Indiana.',
    highlightsEn: [
      'Wall Canopy, Single/Double Island & Low-Ceiling Backshelf models',
      'Appliance-matched exhaust CFM & tempered Make-Up Air sizing',
      'Mechanical drawings & local/state Indiana permit coordination',
    ],
    highlightsEs: [
      'Modelos de pared, isla simple/doble y techo bajo (Proximity)',
      'Cálculo exacto de extracción CFM e inyección de aire (Make-Up Air)',
      'Planos mecánicos y gestión de permisos locales/estatales en Indiana',
    ],
    complianceBadge: 'UL-710 & IMC Compliant',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/CustomHoods_1-scaled.jpg',
    visible: true,
  },
  {
    id: 'srv-installation',
    slug: 'services-installation',
    code: 'DIV-02',
    titleEn: 'Turn-Key Hood & Fire Suppression Installation',
    titleEs: 'Instalación Llave en Mano y Supresión Ansul',
    subtitleEn: 'Permits, Welded Grease Ductwork, Rooftop Fans & UL-300 Integration',
    subtitleEs: 'Permisos, Ductos Soldados, Extractores de Techo y Sistema UL-300',
    descriptionEn:
      'Stop juggling separate mechanical, electrical, and fire contractors. Indy Hoods handles your complete installation from Indiana state and county permits to welded grease ductwork, rooftop curb mounting, gas/electric shutoff interlocks, and final Fire Marshal sign-off—pass inspection guaranteed.',
    descriptionEs:
      'Olvídese de coordinar múltiples contratistas. Indy Hoods ejecuta la instalación completa: permisos del condado y estado, ductos soldados para grasa, extractores de techo, corte automático de gas/electricidad y aprobación garantizada ante el inspector.',
    highlightsEn: [
      '100% Pass Inspection Guarantee — or we make it right at $0 extra',
      'UL-300 Ansul wet-chemical fire suppression & gas valve interlock',
      'On-time, under-budget execution across Central Indiana',
    ],
    highlightsEs: [
      'Garantía 100% de aprobar inspección oficial a la primera',
      'Sistema húmedo Ansul UL-300 integrado con válvula de corte de gas',
      'Ejecución puntual para aperturas de restaurantes sin retrasos',
    ],
    complianceBadge: 'Pass Inspection Guaranteed',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_5-scaled.jpg',
    visible: true,
  },
  {
    id: 'srv-inspections',
    slug: 'inspection',
    code: 'DIV-03',
    titleEn: 'UL-300 Fire Suppression Inspections & Tagging',
    titleEs: 'Inspecciones Semestrales UL-300 y Certificación',
    subtitleEn: 'Mandatory Semi-Annual Testing to Keep Your Kitchen Open & Insured',
    subtitleEs: 'Inspecciones Semestrales Obligatorias NFPA 96 y Etiquetado Oficial',
    descriptionEn:
      'Indiana fire codes and commercial insurance policies require certified fire suppression inspections every 6 months. Our licensed technicians test fusible links, manual pull stations, nozzle aim/caps, chemical cylinders, and micro-switches, issuing official compliance tags on the spot.',
    descriptionEs:
      'Los códigos de incendio de Indiana y las aseguradoras exigen inspección certificada cada 6 meses. Reemplazamos fusibles térmicos, verificamos boquillas, estación manual, cilindros químicos y corte de gas, entregando su etiqueta y reporte oficial al instante.',
    highlightsEn: [
      'Semi-annual fusible link replacement & gas shutoff verification',
      'Official Fire Marshal & insurance compliance documentation',
      'Automatic 6-month reminder scheduling so you never lapse',
    ],
    highlightsEs: [
      'Reemplazo semestral de eslabones fusibles y prueba de disparo',
      'Certificado oficial válido para Fire Marshal y aseguradoras',
      'Programación automática cada 6 meses para evitar multas o cierres',
    ],
    complianceBadge: 'NFPA 17A & UL-300 Certified',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_4-scaled.jpg',
    visible: true,
  },
  {
    id: 'srv-cleaning',
    slug: 'cleaning',
    code: 'DIV-04',
    titleEn: 'Bare-Metal Exhaust Hood & Duct Cleaning',
    titleEs: 'Limpieza Profunda de Campanas y Ductos (NFPA 96)',
    subtitleEn: 'Complete Plenums, Baffle Filters, Vertical Ducts & Rooftop Fans',
    subtitleEs: 'Desengrase hasta el Metal en Campana, Filtros, Ductos y Extractor',
    descriptionEn:
      'Surface wiping leaves dangerous combustible grease hidden inside vertical risers and rooftop fans. Our crew degreases your entire exhaust system down to bare stainless steel per NFPA 96 standards, protects your kitchen line, and applies an official compliance sticker with before/after verification.',
    descriptionEs:
      'Limpiar solo lo visible deja grasa inflamable oculta en los ductos y el extractor del techo. Desengrasamos todo el sistema hasta el metal desnudo según la norma NFPA 96, protegiendo sus equipos y entregando etiqueta oficial con evidencia fotográfica.',
    highlightsEn: [
      'Monthly, quarterly, or semi-annual NFPA 96 cleaning schedules',
      'Full containment plastic sheeting—kitchen left spotless & ready',
      'Before & after photo verification for health/fire inspectors',
    ],
    highlightsEs: [
      'Planes mensuales, trimestrales o semestrales según volumen de grasa',
      'Protección completa de equipos—su cocina queda impecable para abrir',
      'Fotos del antes y después para auditorías de salud y bomberos',
    ],
    complianceBadge: 'NFPA 96 Bare-Metal Standard',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Cleaning_1-scaled.jpg',
    visible: true,
  },
  {
    id: 'srv-maintenance',
    slug: 'maintenance',
    code: 'DIV-05',
    titleEn: 'Exhaust Fan & Make-Up Air Maintenance / Emergency Repair',
    titleEs: 'Mantenimiento y Reparación Urgente de Extractores',
    subtitleEn: 'Same-Day Fan Motor, Belt, Bearing & Airflow Troubleshooting',
    subtitleEs: 'Rescate el Mismo Día de Motores, Bandas, Chumaceras e Inyección',
    descriptionEn:
      'A failed exhaust fan fills your dining room with smoke and forces an immediate shutdown during peak service. Our stocked service trucks carry heavy-duty motors, belts, pulleys, pillow-block bearings, and NFPA 96 rooftop hinge kits to get your kitchen running again in hours—not days.',
    descriptionEs:
      'Un extractor averiado llena su cocina de humo y obliga a cerrar en pleno servicio. Nuestras unidades móviles cuentan con motores, bandas, poleas, rodamientos y kits de bisagras NFPA 96 para devolverle la operación el mismo día.',
    highlightsEn: [
      'Fast emergency fan assembly & motor replacement across Metro Indy',
      'Make-up air balancing to fix negative pressure & slamming doors',
      'NFPA 96 rooftop hinge kit & grease containment installation',
    ],
    highlightsEs: [
      'Reemplazo urgente de motores y turbinas en horas en Gran Indianápolis',
      'Balanceo de inyección de aire (Make-Up Air) y presión negativa',
      'Instalación de bisagras NFPA 96 y cajas colectoras de grasa en techo',
    ],
    complianceBadge: 'Same-Day Fleet Dispatch',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Maintentance_1-scaled.jpg',
    visible: true,
  },
  {
    id: 'srv-extinguishers',
    slug: 'fire-extinguisher',
    code: 'DIV-06',
    titleEn: 'Commercial Fire Extinguishers (Class K & ABC)',
    titleEs: 'Extintores Comerciales (Clase K para Grasa y ABC)',
    subtitleEn: 'Sales, Wall Mounting, Annual Tagging, Recharging & Hydro-Testing',
    subtitleEs: 'Venta, Montaje, Recarga, Prueba Hidrostática y Etiquetado Anual',
    descriptionEn:
      'Commercial kitchens with fryers and griddles legally require wet-chemical Class K extinguishers alongside multipurpose ABC units in dining and prep corridors. We supply, mount at code height, recharge, and annually inspect every portable extinguisher in your facility.',
    descriptionEs:
      'Toda cocina comercial con freidoras o planchas requiere por ley extintores químicos húmedos Clase K además de unidades ABC. Suministramos, instalamos a altura reglamentaria, recargamos y certificamos anualmente todos sus extintores.',
    highlightsEn: [
      '6L Wet-Chemical Class K units engineered for high-temp cooking oils',
      '5 lb, 10 lb & 20 lb Commercial ABC extinguishers with wall brackets',
      'Bundled annual inspection with your semi-annual hood suppression check',
    ],
    highlightsEs: [
      'Extintores Clase K de 6 litros especiales para aceites vegetales/animales',
      'Unidades comerciales ABC de 5, 10 y 20 lb con soporte y señalética',
      'Inspección anual combinada con la revisión de su campana',
    ],
    complianceBadge: 'NFPA 10 Compliant',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_6-scaled.jpg',
    visible: true,
  },
];

export const INITIAL_CATALOG: CatalogItem[] = [
  {
    id: 'cat-filter-20x20',
    sku: 'IH-BF-2020-SS',
    nameEn: '20" × 20" UL Stainless Steel Baffle Grease Filter',
    nameEs: 'Filtro Baffle Acero Inoxidable UL 20" × 20"',
    category: 'Baffle Grease Filters',
    price: 38,
    unitLabelEn: 'per filter (box discounts available)',
    unitLabelEs: 'por filtro (descuento por caja)',
    specsEn: '430 Heavy-Gauge Stainless · UL 1046 Classified · Drop handles & grease drain holes (19.5" × 19.5" actual).',
    specsEs: 'Acero inoxidable calibre pesado · Certificación UL 1046 · Asas laterales y drenaje seguro de grasa.',
    inStock: true,
    visible: true,
    badge: 'Best Seller',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_3-scaled.jpg',
  },
  {
    id: 'cat-filter-16x20',
    sku: 'IH-BF-1620-SS',
    nameEn: '16" × 20" UL Stainless Steel Baffle Grease Filter',
    nameEs: 'Filtro Baffle Acero Inoxidable UL 16" × 20"',
    category: 'Baffle Grease Filters',
    price: 34,
    unitLabelEn: 'per filter',
    unitLabelEs: 'por filtro',
    specsEn: 'UL 1046 Listed stainless baffle blades · Dishwasher-safe · Fits standard commercial wall & food truck canopies.',
    specsEs: 'Certificado UL 1046 · Apto para lavavajillas comercial · Ideal para campanas de pared y food trucks.',
    inStock: true,
    visible: true,
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/CustomHoods_2-scaled.jpg',
  },
  {
    id: 'cat-ext-class-k',
    sku: 'IH-EXT-K6L',
    nameEn: 'Class K 6-Liter Wet Chemical Kitchen Fire Extinguisher',
    nameEs: 'Extintor Comercial Clase K (6 Litros Químico Húmedo)',
    category: 'Fire Extinguishers',
    price: 215,
    unitLabelEn: 'includes wall bracket & fresh 1-yr inspection tag',
    unitLabelEs: 'incluye soporte y etiqueta oficial por 1 año',
    specsEn: 'Mandatory for commercial fryers, griddles & woks · Stainless cylinder · UL-listed saponification mist nozzle.',
    specsEs: 'Obligatorio para freidoras, planchas y woks · Cilindro inoxidable · Boquilla de descarga suave anti-salpicaduras.',
    inStock: true,
    visible: true,
    badge: 'Code Required',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_6-scaled.jpg',
  },
  {
    id: 'cat-ext-abc-10',
    sku: 'IH-EXT-ABC10',
    nameEn: '10 lb Commercial Multipurpose ABC Fire Extinguisher',
    nameEs: 'Extintor Comercial Multipropósito ABC de 10 lb',
    category: 'Fire Extinguishers',
    price: 98,
    unitLabelEn: 'includes wall hook & official Indiana tag',
    unitLabelEs: 'incluye soporte de pared y etiqueta certificada',
    specsEn: '4A:80B:C Rating · Anodized metal valve · Covers prep areas, dining rooms, storage & electrical corridors.',
    specsEs: 'Clasificación 4A:80B:C · Válvula metálica industrial · Para comedor, almacén y pasillos eléctricos.',
    inStock: true,
    visible: true,
    image: 'https://indyhoods.com/wp-content/uploads/2023/07/Indy-Hoods-Extinguishers.png',
  },
  {
    id: 'cat-hinge-kit',
    sku: 'IH-NFPA-HK01',
    nameEn: 'Heavy-Duty NFPA 96 Rooftop Exhaust Fan Hinge Kit',
    nameEs: 'Kit de Bisagras Pesadas NFPA 96 para Extractor de Techo',
    category: 'NFPA 96 Compliance Hardware',
    price: 110,
    unitLabelEn: 'hardware kit (or bundle with next cleaning)',
    unitLabelEs: 'kit completo (instalación disponible)',
    specsEn: '12-Gauge galvanized steel · Prevents fan motor wiring damage & satisfies NFPA 96 rooftop access code.',
    specsEs: 'Acero galvanizado calibre 12 · Protege el cableado del extractor y cumple acceso obligatorio NFPA 96.',
    inStock: true,
    visible: true,
    badge: 'Inspector Favorite',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Maintentance_1-scaled.jpg',
  },
  {
    id: 'cat-grease-box',
    sku: 'IH-NFPA-GCB',
    nameEn: 'Rooftop Exhaust Fan Grease Containment System & Absorbent Pads',
    nameEs: 'Caja Colectora de Grasa para Techo + Almohadillas Absorbentes',
    category: 'NFPA 96 Compliance Hardware',
    price: 145,
    unitLabelEn: 'complete box + hydrophobic pad set',
    unitLabelEs: 'caja colectora + set de filtros absorbentes',
    specsEn: 'Protects commercial TPO/EPDM roof warranties from grease degradation & EPA storm-runoff fines.',
    specsEs: 'Protege la membrana impermeable del techo contra daños por grasa y multas ambientales.',
    inStock: true,
    visible: true,
    image: 'https://indyhoods.com/wp-content/uploads/2023/07/Indy-Hoods-Bg-2.jpg',
  },
  {
    id: 'cat-fan-motor-belt',
    sku: 'IH-FAN-EMK',
    nameEn: 'Commercial Upblast Exhaust Fan Motor & Cogged V-Belt Replacement Kit',
    nameEs: 'Motor Industrial para Extractor Upblast + Banda Dentada',
    category: 'Exhaust & Make-Up Air Parts',
    price: 340,
    unitLabelEn: '1/2 HP – 1.5 HP sizes · Same-day install available',
    unitLabelEs: '1/2 HP a 1.5 HP · Instalación urgente el mismo día',
    specsEn: 'TEFC continuous-duty commercial motor + heat-resistant cogged belt for restaurant rooftop upblast fans.',
    specsEs: 'Motor comercial TEFC de uso continuo + banda resistente a alta temperatura para extractores de restaurante.',
    inStock: true,
    visible: true,
    badge: 'Emergency Stock',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Installation_2-scaled.jpg',
  },
  {
    id: 'cat-hood-pkg-8ft',
    sku: 'IH-PKG-8FT-T1',
    nameEn: '8 ft Type I Stainless Wall Canopy Package (Pre-Piped Ansul Ready)',
    nameEs: 'Paquete Campana Pared 8 Pies Tipo I Acero Inoxidable (Lista para Ansul)',
    category: 'Hood Packages',
    price: 4850,
    unitLabelEn: 'equipment base (click to customize installation & fans)',
    unitLabelEs: 'equipo base (cotice instalación llave en mano)',
    specsEn: '96" × 48" × 24" UL-710 Stainless Canopy · LED vapor-proof globes · SS baffle filters & factory fire-system piping.',
    specsEs: '96" × 48" × 24" Acero Inoxidable UL-710 · Luces LED herméticas · Filtros baffle y tubería Ansul preinstalada.',
    inStock: true,
    visible: true,
    badge: 'Turn-Key Ready',
    image: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_2-scaled.jpg',
  },
];

export const INITIAL_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'prj-culvers-central-in',
    name: "Culver's QSR Exhaust & Fire Compliance Service",
    vertical: 'Quick-Service Franchise',
    city: 'Indianapolis Metro, IN',
    hoodSpec: 'Dual High-Volume Type I Fry & Grill Canopy Line',
    cfmRating: '5,400 CFM Balanced System',
    turnaround: 'Off-Hours Zero-Downtime Execution',
    summaryEn:
      'Comprehensive bare-metal NFPA 96 exhaust degreasing, rooftop upblast fan servicing, and UL-300 wet-chemical suppression compliance check executed outside dining hours so store operations never missed a lunch rush.',
    summaryEs:
      'Limpieza profunda NFPA 96 hasta el metal, mantenimiento de extractores en azotea y verificación UL-300 ejecutada fuera de horario comercial sin interrumpir un solo turno de ventas.',
    photos: [
      'https://indyhoods.com/wp-content/uploads/2025/12/About_22.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/Cleaning_1-scaled.jpg',
    ],
    visible: true,
  },
  {
    id: 'prj-carmel-steakhouse',
    name: '16 ft Custom Stainless Wall Canopy & Ansul R-102 Buildout',
    vertical: 'Full-Service Restaurant',
    city: 'Carmel, IN (Hamilton County)',
    hoodSpec: '16 ft × 54" Type I 304 Stainless Canopy + Tempered MUA',
    cfmRating: '4,800 Exhaust / 3,850 MUA CFM',
    turnaround: 'Passed Hamilton County Fire Inspection Visit #1',
    summaryEn:
      'Full turn-key engineering, state & county mechanical permitting, welded 16-gauge grease ductwork, tempered rooftop make-up air unit, and integrated Ansul R-102 suppression with automatic gas shutoff.',
    summaryEs:
      'Ingeniería llave en mano, permisos del condado de Hamilton, ducto soldado calibre 16, unidad de inyección de aire templado y sistema Ansul R-102 aprobado en la primera visita del inspector.',
    photos: [
      'https://indyhoods.com/wp-content/uploads/2025/12/Services_5-scaled.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/Services_4-scaled.jpg',
    ],
    visible: true,
  },
  {
    id: 'prj-indy-emergency-fan',
    name: 'Same-Day 5-Hour Rooftop Exhaust Fan Rescue',
    vertical: 'Full-Service Restaurant',
    city: 'Indianapolis, IN (Marion County)',
    hoodSpec: 'High-Static Upblast Exhaust Fan & Curb Hinge Upgrade',
    cfmRating: '3,200 CFM Direct Replacement',
    turnaround: '5 Hours from First Call to Running Kitchen',
    summaryEn:
      'Dispatched immediately after a midday exhaust failure threatened weekend dinner service. Diagnosed seized motor/fan assembly, craned & mounted replacement rooftop unit with NFPA 96 hinge kit, and restored full draft in 5 hours.',
    summaryEs:
      'Despacho inmediato tras falla crítica al mediodía. Diagnóstico en sitio, instalación de nuevo conjunto extractor con bisagras NFPA 96 y cocina operando al 100% en solo 5 horas.',
    photos: [
      'https://indyhoods.com/wp-content/uploads/2025/12/Maintentance_1-scaled.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/Installation_2-scaled.jpg',
    ],
    visible: true,
  },
  {
    id: 'prj-fishers-ghost-kitchen',
    name: 'Multi-Suite Ghost Kitchen & Commissary Ventilation Line',
    vertical: 'Ghost Kitchen',
    city: 'Fishers, IN',
    hoodSpec: 'Low-Ceiling Proximity Backshelf & Type II Dish Hood',
    cfmRating: '3,600 CFM Dual-Zone',
    turnaround: '14-Day Fabrication & Turn-Key Install',
    summaryEn:
      'Engineered low-clearance backshelf Type I grease canopy paired with a Type II condensate hood to overcome tight 8.5 ft ceiling constraints while passing all municipal mechanical and fire suppression checks.',
    summaryEs:
      'Campana Type I de bajo perfil (Proximity) combinada con campana Type II de vapor para techos bajos de 8.5 pies, cumpliendo códigos municipales y contra incendios.',
    photos: [
      'https://indyhoods.com/wp-content/uploads/2025/12/CustomHoods_1-scaled.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/Services_2-scaled.jpg',
    ],
    visible: true,
  },
  {
    id: 'prj-greenwood-food-truck',
    name: '7 ft Mobile Food Trailer Hood & Compact UL-300 Suppression',
    vertical: 'Food Truck & Trailer',
    city: 'Greenwood, IN (Johnson County)',
    hoodSpec: '7 ft × 36" Low-Profile Mobile Canopy + Ansul + Class K',
    cfmRating: '1,950 CFM High-Efficiency Mobile Fan',
    turnaround: 'Approved for Marion & Johnson County Health Permits',
    summaryEn:
      'Custom lightweight stainless mobile hood, roof fan, propane gas solenoid shutoff interlock, wet-chemical suppression nozzles over twin fryers and 36" flat-top griddle, plus certified Class K & ABC tags.',
    summaryEs:
      'Campana inoxidable compacta para food trailer, válvula solenoide de corte de gas propano, supresión UL-300 sobre freidoras y plancha, y certificación lista para permisos de salud.',
    photos: [
      'https://indyhoods.com/wp-content/uploads/2026/08/truck-website6-scaled.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/CustomHoods_2-scaled.jpg',
    ],
    visible: true,
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'tm-nancy-guzman',
    name: 'Nancy Guzman',
    roleEn: 'Founder, CEO & Head of Operations',
    roleEs: 'Fundadora, CEO y Directora de Operaciones',
    certifications: 'BBB A+ Accredited Leader · Indiana Turn-Key Permitting & Fire Safety Operations',
    bioEn:
      'Founded Indy Hoods in Indianapolis with one uncompromising mission: helping local restaurant owners, families, and franchise operators fire-proof their American dream with turn-key ventilation systems that pass inspection guaranteed.',
    bioEs:
      'Fundó Indy Hoods en Indianápolis con una misión clara: respaldar a dueños de restaurantes, emprendedores y franquicias con sistemas llave en mano de ventilación y protección contra incendios con aprobación de inspección 100% garantizada.',
    photo: 'https://indyhoods.com/wp-content/uploads/2025/12/About_1-scaled.jpg',
    orderIndex: 0,
    visible: true,
  },
  {
    id: 'tm-install-lead',
    name: 'Mechanical & Hood Installation Crew',
    roleEn: 'Custom Canopy, Welded Ductwork & Rooftop Make-Up Air Division',
    roleEs: 'División de Instalación Mecánica, Ductos Soldados y Extractores',
    certifications: 'IMC · UL-710 · NFPA 96 Structural & Grease Duct Specialists',
    bioEn:
      'In-house installers specializing in heavy-gauge stainless canopy hanging, liquid-tight welded grease ductwork, rooftop curbs, exhaust fans, and tempered make-up air balancing across Indiana.',
    bioEs:
      'Especialistas propios en montaje de campanas de acero inoxidable, ductos soldados herméticos, unidades de techo e inyección de aire balanceada en todo Indiana.',
    photo: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_5-scaled.jpg',
    orderIndex: 1,
    visible: true,
  },
  {
    id: 'tm-suppression-lead',
    name: 'Fire Suppression & Compliance Technicians',
    roleEn: 'UL-300 Ansul Systems, Semi-Annual Inspections & Extinguishers',
    roleEs: 'Técnicos Certificados en Supresión UL-300, Inspecciones y Extintores',
    certifications: 'NFPA 17A · NFPA 10 · UL-300 Wet Chemical Certified',
    bioEn:
      'Licensed fire protection specialists handling wet-chemical cylinder piping, appliance nozzle calibration, gas/electric shutoff interlocks, semi-annual fusible link testing, and Class K/ABC tagging.',
    bioEs:
      'Técnicos licenciados encargados de tuberías de agente húmedo, calibración de boquillas, corte automático de gas, pruebas semestrales y etiquetado oficial de extintores Clase K y ABC.',
    photo: 'https://indyhoods.com/wp-content/uploads/2025/12/About_Hero-scaled.jpg',
    orderIndex: 2,
    visible: true,
  },
  {
    id: 'tm-cleaning-fleet',
    name: 'NFPA 96 Bare-Metal Cleaning & Rapid Dispatch Fleet',
    roleEn: 'Overnight Exhaust Degreasing & Same-Day Fan Rescue Units',
    roleEs: 'Flota de Limpieza Profunda NFPA 96 y Rescate Urgente el Mismo Día',
    certifications: 'NFPA 96 Bare-Metal Standard · Fully Bonded & Insured',
    bioEn:
      'Equipped with high-temp pressure degreasing rigs and stocked replacement fan motors/belts to keep Central Indiana kitchens clean, compliant, and open without losing a single service shift.',
    bioEs:
      'Unidades móviles equipadas para desengrase nocturno hasta el metal y reemplazo inmediato de motores y bandas para que su restaurante jamás pierda un día de ventas.',
    photo: 'https://indyhoods.com/wp-content/uploads/2026/08/truck-website6-scaled.jpg',
    orderIndex: 3,
    visible: true,
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-chris-hill',
    author: 'Chris Hill',
    businessTypeEn: 'Commercial Kitchen Operator',
    businessTypeEs: 'Operador de Cocina Comercial',
    city: 'Indianapolis, IN',
    rating: 5,
    quoteEn:
      'Amazing service from these guys. I called yesterday around noon with a dire emergency with a failed hood system and had never even met these guys. They came out, diagnosed the issue, and had a new fan assembly up in the same day. Had me up and running in 5 hours!',
    quoteEs:
      'Servicio increíble. Llamé ayer al mediodía con una emergencia grave por falla en el sistema de campana sin conocerlos antes. Vinieron, diagnosticaron el problema e instalaron un extractor nuevo el mismo día. ¡Me dejaron operando en 5 horas!',
    serviceTag: 'Same-Day Emergency Fan Rescue',
    visible: true,
  },
  {
    id: 'rev-tami-blevins',
    author: 'Tami Horn Blevins',
    businessTypeEn: 'Restaurant Owner',
    businessTypeEs: 'Propietaria de Restaurante',
    city: 'Central Indiana',
    rating: 5,
    quoteEn:
      'These guys are awesome! They installed a new exhaust fan for me and rescued me from an exhaust fan nightmare! They are reliable and trustworthy plus they are amazingly kind. 5 stars!',
    quoteEs:
      '¡Este equipo es extraordinario! Me instalaron un nuevo extractor y me salvaron de una pesadilla en la cocina. Son puntuales, confiables y sumamente amables. ¡5 estrellas!',
    serviceTag: 'Exhaust Fan Installation',
    visible: true,
  },
  {
    id: 'rev-roberto-linares',
    author: 'Roberto Linares',
    businessTypeEn: 'Local Restaurant Partner',
    businessTypeEs: 'Empresario Gastronómico Local',
    city: 'Indianapolis, IN',
    rating: 5,
    quoteEn:
      'Best guys in town—knowledgeable and thorough, great company, great service. From permits and hood setup to fire suppression inspections, you deal with one honest local team.',
    quoteEs:
      'Los mejores de la ciudad: expertos, detallistas y una gran empresa. Desde los permisos y la campana hasta las inspecciones contra incendios, tratas con un solo equipo local honesto.',
    serviceTag: 'Turn-Key Hood & Suppression',
    visible: true,
  },
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blg-cost-guide-indy',
    slug: 'how-much-does-a-commercial-kitchen-hood-cost-indianapolis-pricing-guide',
    title: 'How Much Does a Commercial Kitchen Hood Cost in Indianapolis? (Complete Turn-Key Pricing Guide)',
    category: 'Custom Hoods & Pricing',
    author: 'Nancy Guzman · Founder & CEO',
    publishedDate: '2026-11-18',
    readTime: '6 min read',
    excerpt:
      'Break down real per-linear-foot costs across Marion and Hamilton Counties—including Type I vs. Type II canopies, welded grease ductwork, tempered make-up air, UL-300 Ansul suppression, and Indiana permits.',
    coverImage: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_5-scaled.jpg',
    keywords: 'commercial kitchen hood cost Indianapolis, Type 1 hood installation Indiana, Ansul fire suppression cost, make-up air unit Carmel IN',
    visible: true,
    sections: [
      {
        heading: '1. Why Linear-Foot Hood Quotes Vary So Widely in Central Indiana',
        body: 'When planning a restaurant buildout in Indianapolis, Carmel, Fishers, or Greenwood, comparing hood quotes solely by canopy price is the #1 mistake new operators make. A compliant commercial exhaust system is an integrated mechanical and life-safety assembly involving the stainless canopy, welded 16-gauge grease ductwork, rooftop upblast exhaust fan, tempered make-up air (MUA), UL-300 wet-chemical fire suppression, electrical/gas shutoff interlocks, and state/county permits.',
        bullets: [
          'Equipment-Only 6 ft – 10 ft Type I Canopy: Typically $3,800 – $6,800 depending on gauge, depth, and factory pre-piping.',
          'Complete Turn-Key Installed System (Canopy + Duct + Rooftop Fans + UL-300 Ansul + Permits): Commonly ranges from $1,350 to $2,400+ per linear foot depending on single-story vs. multi-story duct runs.',
          'Mobile Food Truck / Trailer Compact Package: Typically $5,500 – $9,800 installed with propane solenoid interlock and Class K tagging.',
        ],
      },
      {
        heading: '2. Hidden Items That Delay Restaurant Openings If Left Out',
        body: 'Hiring separate HVAC, hood, and fire suppression vendors often leaves critical code gaps between trades. Under Indiana Mechanical Code and NFPA 96, systems exhausting more than 400 CFM generally require balanced replacement air, liquid-tight welded duct seams, rooftop hinge kits, and grease containment.',
        bullets: [
          'Gas & Electric Micro-Switch Interlock: All cooking appliances under the hood must shut off automatically the instant fire suppression discharges.',
          'Tempered Make-Up Air: Prevents negative building pressure, slamming front doors, and pilot light blowouts during Indiana winters.',
          'Pass-Inspection Guarantee: Working with a single turn-key contractor eliminates finger-pointing during final Fire Marshal walkthroughs.',
        ],
      },
    ],
  },
  {
    id: 'blg-pass-fire-inspection',
    slug: 'how-to-pass-your-commercial-kitchen-fire-inspection-the-first-time',
    title: 'How to Pass Your Commercial Kitchen Fire Inspection the First Time in Indiana (NFPA 96 Checklist)',
    category: 'Fire Suppression & Inspections',
    author: 'Nancy Guzman · Founder & CEO',
    publishedDate: '2026-10-29',
    readTime: '5 min read',
    excerpt:
      'Use our field-tested 8-point Marion, Hamilton, and Johnson County Fire Marshal checklist to avoid failed inspections, opening delays, and insurance lapses.',
    coverImage: 'https://indyhoods.com/wp-content/uploads/2025/12/Services_4-scaled.jpg',
    keywords: 'commercial kitchen fire inspection Indianapolis, NFPA 96 checklist Indiana, UL-300 Ansul inspection, Class K fire extinguisher requirements',
    visible: true,
    sections: [
      {
        heading: '1. The 6-Month UL-300 Suppression & Fusible Link Rule',
        body: 'Every wet-chemical kitchen fire suppression system (such as Ansul R-102 or Pyro-Chem) must be inspected and tagged every 6 months by a licensed technician. Inspectors immediately check the date punch on your system tag and verify that appliance lineup changes have not shifted fryers or charbroilers out from under dedicated high-flow nozzles.',
        bullets: [
          'Replace fusible links semi-annually and keep silicone blow-off caps intact on every nozzle.',
          'Keep the manual pull station unobstructed along the egress path (42"–48" mounting height).',
          'Verify your Class K wet-chemical portable extinguisher sits within 30 feet of deep-fat fryers with a current annual tag.',
        ],
      },
      {
        heading: '2. Rooftop NFPA 96 Items Inspectors Check That Owners Rarely See',
        body: 'Fire inspectors and insurance auditors increasingly inspect above the ceiling tiles and on the roof. Missing duct access panels, torn fan belts, unhinged exhaust fans, or pooling rooftop grease are instant red flags.',
        bullets: [
          'NFPA 96 Cleaning Frequency: Solid-fuel monthly, high-volume/24-hr quarterly, moderate restaurants semi-annually, and seasonal kitchens annually.',
          'Rooftop Hinge Kit & Grease Containment Box: Required so technicians can clean the fan wheel safely without damaging roof membranes.',
        ],
      },
    ],
  },
  {
    id: 'blg-type1-vs-type2',
    slug: 'type-1-vs-type-2-hood-which-do-you-need-for-your-commercial-kitchen',
    title: 'Type 1 vs. Type 2 Commercial Hoods: Which Does Your Indiana Kitchen Legally Require?',
    category: 'Engineering & Codes',
    author: 'Mechanical & Hood Installation Crew',
    publishedDate: '2026-09-14',
    readTime: '5 min read',
    excerpt:
      'Understand exactly when Indiana building codes require a Type I grease hood with UL-300 fire suppression versus a Type II heat and steam condensate hood.',
    coverImage: 'https://indyhoods.com/wp-content/uploads/2025/12/CustomHoods_1-scaled.jpg',
    keywords: 'Type 1 vs Type 2 commercial hood, grease hood vs condensate hood Indiana, commercial dishwasher hood, pizza oven hood requirements',
    visible: true,
    sections: [
      {
        heading: 'Type I Hoods: Mandatory for Grease & Smoke-Producing Appliances',
        body: 'Any appliance producing grease-laden vapors or smoke—including deep fryers, charbroilers, flat-top griddles, gas ranges, woks, and solid-fuel ovens—must operate beneath a UL-710 Type I hood equipped with stainless steel baffle filters, welded grease ductwork, and an integrated UL-300 automatic fire suppression system.',
        bullets: [
          'Requires minimum 6-inch overhang beyond cooking equipment on open sides (canopy styles).',
          'Uses UL 1046 stainless baffle filters—never mesh filters, which trap grease and create flash-fire hazards.',
        ],
      },
      {
        heading: 'Type II Hoods: Designed for Heat, Steam & Odor Only',
        body: 'Type II (condensate or heat) hoods capture moisture, steam, and heat from non-grease appliances such as commercial dishwashers, steam tables, pasta cookers, or certain enclosed electric bake ovens. They do not include fire suppression systems and use lighter galvanized or stainless ducting—saving budget when grease capture is not required by code.',
      },
    ],
  },
  {
    id: 'blg-hood-cleaning-roi',
    slug: 'real-cost-ignoring-commercial-kitchen-hood-cleaning-indianapolis',
    title: 'The Real Cost of Skipping Bare-Metal Hood Cleaning for Indianapolis Restaurants',
    category: 'NFPA 96 Hood Cleaning',
    author: 'NFPA 96 Bare-Metal Cleaning & Rapid Dispatch Fleet',
    publishedDate: '2026-08-05',
    readTime: '4 min read',
    excerpt:
      'Hidden duct grease does more than risk a catastrophic kitchen fire—it burns out rooftop exhaust fan motors, voids insurance claims, and triggers health department citations.',
    coverImage: 'https://indyhoods.com/wp-content/uploads/2025/12/Cleaning_1-scaled.jpg',
    keywords: 'commercial hood cleaning Indianapolis, NFPA 96 exhaust degreasing, restaurant exhaust fan vibration, bare metal hood cleaning',
    visible: true,
    sections: [
      {
        heading: 'How Unbalanced Grease Destroys Rooftop Exhaust Fans',
        body: 'Even 1/8 inch of baked-on grease coating squirrel-cage fan blades throws the wheel off balance, causing loud rooftop vibration, premature bearing failure, snapped belts, and burned-out motors during Friday night service.',
        bullets: [
          'Bare-metal cleaning restores full CFM draft, keeping kitchen ambient temperatures 10°F–15°F cooler for line cooks.',
          'Documented NFPA 96 cleaning stickers and photo logs protect your commercial property insurance policy.',
        ],
      },
    ],
  },
];

export const INITIAL_LEADS: LeadRecord[] = [
  {
    id: 'LD-1042',
    createdAt: '2026-12-28 14:20',
    kind: 'Hood Configurator',
    status: 'New',
    fullName: 'Marcus Vance',
    businessName: 'Meridian Smashburger & Grill',
    phone: '(317) 555-0194',
    email: 'marcus@meridiansmash.com',
    city: 'Carmel, IN',
    timeline: 'Opening in 45 Days',
    serviceOrSummary: '12 ft × 48" Type I Wall Canopy + Ansul UL-300 + Exhaust/MUA',
    technicalDetails:
      'Style: Wall Canopy · Type I Grease · 12 ft W × 48" D · Ceiling: 10 ft · Lineup: 2 Fryers, 36" Charbroiler, 36" Griddle, 6-Burner Range · Est. Airflow: 3,900 Exhaust CFM / 3,120 MUA CFM · Integrated Ansul R-102 + Permits Requested.',
    estimatedValue: '$18,500 – $23,000',
  },
  {
    id: 'LD-1041',
    createdAt: '2026-12-27 09:45',
    kind: 'Parts Catalog Order',
    status: 'Quoted',
    fullName: 'Elena Morales',
    businessName: 'Taquería El Sol Food Truck & Cantina',
    phone: '(317) 555-0148',
    email: 'elena@taqueriaelsolindy.com',
    city: 'Indianapolis, IN',
    timeline: 'Immediate Pickup / Delivery',
    serviceOrSummary: '8× 20"×20" SS Baffle Filters + 1× Class K 6L Extinguisher + 1× NFPA 96 Hinge Kit',
    technicalDetails:
      'Catalog Order: (8) IH-BF-2020-SS @ $38 = $304 · (1) IH-EXT-K6L @ $215 · (1) IH-NFPA-HK01 @ $110 · Requested drop-off with semi-annual UL-300 inspection tag.',
    estimatedValue: '$629.00 + Inspection',
  },
  {
    id: 'LD-1040',
    createdAt: '2026-12-26 16:10',
    kind: 'Service & Inspection Quote',
    status: 'Site Visit Scheduled',
    fullName: 'David Holloway',
    businessName: 'Greenwood Family Diner',
    phone: '(317) 555-0172',
    email: 'dholloway@greenwooddiner.com',
    city: 'Greenwood, IN',
    timeline: 'This Week',
    serviceOrSummary: 'Semi-Annual UL-300 Fire Suppression Inspection + Bare-Metal Hood Cleaning',
    technicalDetails:
      '14 ft canopy + 2-story vertical duct run. Fire Marshal renewal due next month; requested overnight cleaning + Ansul fusible link replacement & 3 ABC tags.',
    estimatedValue: '$1,150.00',
  },
];
