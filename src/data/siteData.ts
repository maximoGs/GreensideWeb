export type PropertyType = 'hogar' | 'comercio' | 'agro' | 'mantenimiento';
export type SystemMode = 'ongrid' | 'hibrido' | 'aislado';
export type RegionKey =
  | 'uspallata_montana'
  | 'gran_mendoza'
  | 'valle_uco'
  | 'zona_este'
  | 'sur';

export interface ProjectPhoto {
  id: string;
  src: string;
  tag: string;
  title: string;
  caption: string;
}

export interface CompletedProject {
  id: string;
  isLatest?: boolean;
  badge: string;
  status: string;
  category: string;
  title: string;
  location: string;
  altitude: string;
  systemSummary: string;
  description: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  photos: ProjectPhoto[];
}

export const ASSETS = {
  logo: `${import.meta.env.BASE_URL}logo.png`,
  agustin: `${import.meta.env.BASE_URL}agustin.jpg`,
  obraUspallataPanoramica: `${import.meta.env.BASE_URL}obras/obra-1-panoramica.jpg`,
  obraUspallataAerea: `${import.meta.env.BASE_URL}obras/obra-1-aerea.jpg`,
};

export const WHATSAPP_NUMBER = '5492614680772';
export const WHATSAPP_DISPLAY = '+54 9 2614 68-0772';

export const COMPLETED_PROJECTS: CompletedProject[] = [
  {
    id: 'obra-uspallata-01',
    isLatest: true,
    badge: 'Último Trabajo Realizado • Uspallata',
    status: 'En Operación Continua',
    category: 'Residencial / Alta Montaña • Fotovoltaica + Energía Termosolar',
    title: 'Instalación Solar Integral en el Valle de Uspallata',
    location: 'Uspallata, Las Heras • Mendoza',
    altitude: '~1.950 m s.n.m. • Corredor Andino',
    systemSummary: '4 Paneles Monocristalinos N-Type + Sistema Termosolar de Colector Plano',
    description:
      'Nuestro último proyecto ejecutado en el Valle de Uspallata, diseñado a medida para las condiciones reales de la alta montaña mendocina: radiación solar directa excepcional, marcada amplitud térmica, heladas invernales bajo cero y ráfagas cordilleranas. Se implementó una planta fotovoltaica con montaje coplanar de aluminio anodizado sobre cubierta metálica trapezoidal, complementada con un equipo termosolar con colector plano de alta eficiencia para agua caliente sanitaria los 365 días del año.',
    specs: [
      { label: 'Localidad de Obra', value: 'Uspallata, Mendoza (~1.950 m)' },
      { label: 'Generación Eléctrica', value: '4 Paneles Monocristalinos N-Type' },
      { label: 'Estructura en Techo', value: 'Coplanar de Aluminio Anodizado' },
      { label: 'Agua Caliente Solar', value: 'Termotanque con Colector Plano' },
      { label: 'Recurso en Altura', value: '~6.0 HSP de Radiación Andina' },
      { label: 'Diseño Climático', value: 'Apto Heladas, Zonda y Granizo' },
    ],
    highlights: [
      'Mayor eficiencia por altitud: el aire puro y las bajas temperaturas operativas de Uspallata elevan el rendimiento eléctrico de cada módulo fotovoltaico.',
      'Fijación estructural certificada sobre chapa trapezoidal sin filtraciones y con canalización estanca resistente a rayos UV extremos de montaña.',
      'Soberanía eléctrica y confort térmico integrados: reducción drástica de costos energéticos y provisión confiable de agua caliente durante todo el invierno.',
    ],
    photos: [
      {
        id: 'panoramica',
        src: ASSETS.obraUspallataPanoramica,
        tag: 'Vista Panorámica con Dron • Uspallata',
        title: 'Integración en el Paisaje Cordillerano de Uspallata',
        caption:
          'Registro aéreo de nuestra última entrega en Uspallata: campo solar fotovoltaico sobre cubierta y colector solar térmico junto al tanque elevado, enmarcados por los cordones montañosos andinos.',
      },
      {
        id: 'aerea',
        src: ASSETS.obraUspallataAerea,
        tag: 'Vista Aérea Cenital • Ingeniería en Cubierta',
        title: 'Precisión de Montaje Coplanar y Tendido hacia Cumbrera',
        caption:
          'Inspección cenital con dron en Uspallata: alineación exacta al norte geográfico de los 4 módulos monocristalinos, canalización limpia sobre cubierta y colector termosolar independiente.',
      },
    ],
  },
];

export const OM_PLANS = [
  {
    id: 'om-residencial',
    name: 'Abono O&M Residencial',
    frequency: 'Visita Semestral + Monitoreo',
    idealFor: 'Casas, Quintas y Barrios Privados (2 a 12 kWp)',
    features: [
      'Limpieza técnica de paneles con agua desmineralizada e insumos no abrasivos',
      'Revisión completa de tablero AC/DC, protecciones térmicas y descargadores (DPS)',
      'Control de fijaciones y estructuras coplanares post-temporada de viento Zonda',
      'Diagnóstico de inversor, estado de baterías (SOH) y curva de generación anual',
    ],
  },
  {
    id: 'om-comercial',
    name: 'Abono O&M PyMEs & Bodegas',
    frequency: 'Visita Trimestral + Auditoría',
    idealFor: 'Comercios, Bodegas y Naves (15 a 250+ kWp)',
    featured: true,
    features: [
      'Lavado programado anti-soiling (recupera hasta un 25% de rendimiento perdido por tierra)',
      'Inspección termográfica de puntos calientes en paneles, conectores MC4 y borneras',
      'Torqueo certificado de conexiones eléctricas y medición de puesta a tierra',
      'Informe técnico de rendimiento para certificaciones de sustentabilidad y directorio',
    ],
  },
  {
    id: 'om-agro',
    name: 'Abono O&M Agro & Montaña',
    frequency: 'Plan Bimestral / Pre-Temporada',
    idealFor: 'Bombeo Solar, Fincas y Sistemas Off-Grid / Cordillera',
    features: [
      'Limpieza intensiva en entornos rurales o de montaña con polvo en suspensión',
      'Mantenimiento preventivo de variadores MPPT, inversores aislados y tableros estancos',
      'Testeo profundo de bancos de baterías (Litio LiFePO4 / Gel) y fluido anticongelante térmico',
      'Prioridad de asistencia técnica en campo durante meses críticos de riego o invierno',
    ],
  },
];

export const SOLAR_ARCHITECTURES = [
  {
    id: 'arch-ongrid',
    badge: 'Máximo Retorno Económico',
    title: 'On-Grid (Conectado a Red)',
    subtitle: 'Autoconsumo diurno + Inyección Ley 27.424',
    backup: 'Sin baterías (usa la red de noche)',
    ideal: 'Hogares urbanos, comercios, oficinas, clínicas y bodegas con red estable.',
    benefit:
      'Abate hasta el 80–90% del consumo eléctrico facturado e inyecta tus excedentes a EDEMSA o Cooperativa con medidor bidireccional.',
    mode: 'ongrid' as SystemMode,
    type: 'comercio' as PropertyType,
  },
  {
    id: 'arch-hibrido',
    badge: 'Ahorro + Cero Cortes',
    title: 'Híbrido con Baterías LiFePO4',
    subtitle: 'Respaldo automático instantáneo (< 10 ms)',
    backup: 'Banco de Litio Ferrofosfato (+6.000 ciclos)',
    ideal: 'Barrios privados, casas en montaña (Uspallata / Potrerillos) y empresas críticas.',
    benefit:
      'Combina el ahorro diario en factura con energía ininterrumpida ante cortes por tormentas, nevadas o ráfagas de viento Zonda.',
    mode: 'hibrido' as SystemMode,
    type: 'hogar' as PropertyType,
    highlighted: true,
  },
  {
    id: 'arch-offgrid',
    badge: '100% Independencia',
    title: 'Off-Grid & Bombeo Solar',
    subtitle: 'Autonomía total sin red ni gasoil',
    backup: 'Autonomía 24/7 o Bombeo directo MPPT',
    ideal: 'Fincas agrícolas, puestos rurales, estancias andinas y pozos de riego profundo.',
    benefit:
      'Elimina definitivamente el gasto logístico y operativo en generadores diésel y lleva electricidad confiable a cualquier punto de Mendoza.',
    mode: 'aislado' as SystemMode,
    type: 'agro' as PropertyType,
  },
];

export const MENDOZA_REGIONS: Record<
  RegionKey,
  {
    shortLabel: string;
    name: string;
    zones: string;
    hsp: string;
    yieldPerKwp: string;
    highlight: string;
    idealFor: string[];
    comparison: string;
    hasFeaturedWork?: boolean;
  }
> = {
  uspallata_montana: {
    shortLabel: 'Uspallata & Alta Montaña',
    name: 'Valle de Uspallata, Potrerillos & Corredor Andino',
    zones: 'Uspallata, Potrerillos, Las Vegas, El Salto, Cacheuta, Precordillera',
    hsp: '5.9 a 6.1 HSP (Horas Sol Pico)',
    yieldPerKwp: '1.940 kWh / kWp al año',
    highlight:
      'A casi 2.000 metros de altitud, la atmósfera diáfana de Uspallata entrega una radiación directa extraordinaria y bajas temperaturas de trabajo que aumentan el voltaje y la eficiencia real de los paneles monocristalinos.',
    idealFor: [
      'Casas de montaña, cabañas turísticas y complejos con energía solar + termosolar (como nuestra última obra en Uspallata)',
      'Sistemas Híbridos y Off-Grid con respaldo de Litio ante contingencias climáticas cordilleranas',
      'Agua caliente sanitaria solar de colector plano preparada para heladas severas',
    ],
    comparison: '+72% más producción energética anual por kWp instalado que el promedio europeo',
    hasFeaturedWork: true,
  },
  gran_mendoza: {
    shortLabel: 'Gran Mendoza, Luján & Maipú',
    name: 'Gran Mendoza, Luján de Cuyo & Maipú',
    zones: 'Capital, Godoy Cruz, Guaymallén, Las Heras, Luján de Cuyo, Maipú',
    hsp: '5.5 HSP (Horas Sol Pico)',
    yieldPerKwp: '1.780 kWh / kWp al año',
    highlight:
      'Zona óptima para sistemas residenciales en barrios privados, comercios, clínicas, colegios y parques industriales con inyección directa a la red de EDEMSA o Cooperativa Eléctrica.',
    idealFor: [
      'Hogares y Barrios Privados (Ahorro tarifario + Back-up ante cortes)',
      'Comercios, Oficinas, Supermercados y Gastronomía con alto consumo diurno',
      'Bodegas y Naves Industriales en Carril Rodríguez Peña y Parque Industrial',
    ],
    comparison: '+62% más rendimiento anual por panel que el promedio de Europa Central',
  },
  valle_uco: {
    shortLabel: 'Valle de Uco',
    name: 'Valle de Uco',
    zones: 'Tunuyán, Tupungato, San Carlos, Vista Flores, Gualtallary',
    hsp: '5.8 HSP (Horas Sol Pico)',
    yieldPerKwp: '1.890 kWh / kWp al año',
    highlight:
      'La altitud y pureza atmosférica del piedemonte generan una radiación solar directa sobresaliente para emprendimientos vitivinícolas, hotelería de alta gama y riego presurizado.',
    idealFor: [
      'Bodegas de exportación con certificación internacional de huella de carbono',
      'Sistemas de bombeo solar para riego por goteo en viñedos y frutales',
      'Lodges vitivinícolas, gastronomía y estancias fuera de red (Off-Grid)',
    ],
    comparison: '+70% más captación fotovoltaica gracias a la altitud y baja nubosidad',
  },
  zona_este: {
    shortLabel: 'Zona Este & Lavalle',
    name: 'Zona Este & Lavalle',
    zones: 'San Martín, Junín, Rivadavia, Santa Rosa, La Paz, Lavalle',
    hsp: '5.7 HSP (Horas Sol Pico)',
    yieldPerKwp: '1.850 kWh / kWp al año',
    highlight:
      'El corazón productivo y agroindustrial cuenta con llanuras de altísima heliofanía (horas de sol efectivo), ideal para reemplazar motores diésel y abatir costos de bombeo de pozo.',
    idealFor: [
      'Bombeo solar sumergible y de superficie para riego agrícola continuo',
      'Secaderos, galpones de empaque, frigoríficos y agroindustrias',
      'Viviendas rurales y puestos con autonomía total las 24 hs',
    ],
    comparison: 'Amortización acelerada en menos de 3 años frente al uso de generadores a gasoil',
  },
  sur: {
    shortLabel: 'Sur Mendocino',
    name: 'Sur Mendocino',
    zones: 'San Rafael, General Alvear, Malargüe',
    hsp: '5.5 a 5.7 HSP (Horas Sol Pico)',
    yieldPerKwp: '1.790 kWh / kWp al año',
    highlight:
      'Excelente recurso solar durante las 4 estaciones para industrias, cabañas turísticas, establecimientos ganaderos y hogares que buscan previsibilidad energética.',
    idealFor: [
      'Complejos turísticos, cabañas y comercios en San Rafael, Valle Grande y Alvear',
      'Sistemas autónomos para campos ganaderos y bombeo de agua para hacienda',
      'Viviendas familiares con reducción de hasta el 90% en consumo eléctrico',
    ],
    comparison: 'Más de 300 días de cielo despejado con generación constante todo el año',
  },
};

export const ENGINEERING_STANDARDS = [
  {
    code: 'N-Type TOPCon',
    title: 'Módulos Tier-1',
    detail: 'Alta eficiencia en baja luz y menor degradación anual (<0.4%)',
  },
  {
    code: 'IEC 61215 / 61730',
    title: 'Resistencia Granizo & Zonda',
    detail: 'Vidrio templado solar de 3.2 mm y estructura de aluminio anodizado',
  },
  {
    code: 'AEA 90364-7-712',
    title: 'Seguridad Eléctrica',
    detail: 'Tableros con protecciones DC/AC, fusibles gPV y descargadores DPS',
  },
  {
    code: 'Ley Nac. 27.424',
    title: 'Usuario-Generador EPRE',
    detail: 'Trámite llave en mano de medidor bidireccional en Mendoza',
  },
];

export const FAQS = [
  {
    q: '¿Cómo funciona el beneficio del relevamiento técnico 100% bonificado?',
    a: 'El costo del relevamiento técnico se descuenta al 100% del valor total al adquirir tu equipo. Realizamos una visita de ingeniería profesional en tu propiedad (en Gran Mendoza, Uspallata, Valle de Uco, Este o Sur) evaluando consumo, estructura de cubierta, orientación y sombras para entregarte un proyecto exacto sin sorpresas, cuyo valor queda íntegramente bonificado en tu compra.',
  },
  {
    q: '¿Instalan en zonas de alta montaña como Uspallata o Potrerillos? ¿Resisten heladas, granizo y Zonda?',
    a: 'Sí, contamos con experiencia comprobada en alta montaña, incluyendo nuestro último trabajo integral en el Valle de Uspallata (~1.950 m s.n.m.). Utilizamos paneles Tier-1 con vidrio templado solar de 3.2 mm certificados bajo norma IEC 61215 contra impacto de granizo, estructuras coplanares de aluminio anodizado calculadas para ráfagas severas de viento Zonda y sistemas termosolares aptos para bajas temperaturas.',
  },
  {
    q: '¿Qué incluyen los Planes de Mantenimiento Preventivo (O&M) y cada cuánto se recomiendan?',
    a: 'En Mendoza, el polvo en suspensión y las escasas lluvias generan acumulación de tierra (soiling) que reduce entre un 15% y un 30% la generación solar. Nuestros abonos periódicos (semestrales, trimestrales o pre-temporada) incluyen limpieza técnica sin choque térmico, torqueo y revisión termográfica de tableros/protecciones AC-DC, control de anclajes post-Zonda y auditoría de inversores y baterías, tanto en obras nuestras como de terceros.',
  },
  {
    q: '¿Qué pasa de noche o cuando se corta la luz en la zona?',
    a: 'En sistemas On-Grid, durante la noche tomás energía de la red compensando con el crédito diurno que inyectaste. Si optás por un sistema Híbrido con baterías de Litio Ferrofosfato (LiFePO4), ante un corte de red el inversor conmuta automáticamente en milisegundos para mantener tus consumos esenciales o toda tu propiedad funcionando sin interrupciones.',
  },
  {
    q: '¿Cómo funciona la inyección de excedentes a la red en Mendoza (Ley 27.424)?',
    a: 'Mendoza está adherida al régimen de Generación Distribuida (Ley 27.424). En Greenside gestionamos la habilitación técnica ante tu distribuidora (EDEMSA o Cooperativas Eléctricas) para instalar el medidor bidireccional: toda la energía solar que no consumís en el instante se inyecta a la red y se acredita directamente en tu factura.',
  },
  {
    q: '¿En cuánto tiempo se amortiza la inversión de un sistema solar?',
    a: 'Con los cuadros tarifarios actuales y las más de 300 jornadas de sol anual en Mendoza, el retorno de inversión típico se ubica entre 3 y 4.5 años (y en menos de 2.5 a 3 años cuando reemplaza generadores a gasoil en fincas o sistemas aislados), dejando más de 20 a 25 años de energía limpia libre de costos.',
  },
];
