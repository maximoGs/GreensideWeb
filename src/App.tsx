import React, { useEffect, useState } from 'react';
import {
  Sun,
  Zap,
  ShieldCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Mail,
  MapPin,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  BatteryCharging,
  BarChart3,
  Building2,
  Home,
  Tractor,
  Compass,
  Sparkles,
  ExternalLink,
  MessageCircle,
  Menu,
  X,
  Cpu,
  Gauge,
  BadgePercent,
  Layers,
  CloudSun,
  Wrench,
  FileCheck2,
  Camera,
  Maximize2,
  Droplets,
  Activity,
  CalendarCheck,
  ClipboardCheck,
  Mountain,
  Flame,
} from 'lucide-react';
import {
  ASSETS,
  COMPLETED_PROJECTS,
  ENGINEERING_STANDARDS,
  FAQS,
  MENDOZA_REGIONS,
  OM_PLANS,
  SOLAR_ARCHITECTURES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  type ProjectPhoto,
  type PropertyType,
  type RegionKey,
  type SystemMode,
} from './data/siteData';

/**
 * Flag de control del Simulador de Ahorro:
 * Oculto temporalmente mientras se calibran las fórmulas con los cuadros tarifarios
 * vigentes de Mendoza (EPRE / EDEMSA / Cooperativas) y el módulo comparativo contra
 * generadores diésel/combustible para el agro y sistemas Off-Grid.
 */
const SHOW_SIMULATOR = false;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  // Estado de la calculadora interactiva (preservado para próxima iteración EPRE + comparativa diésel)
  const [monthlyBill, setMonthlyBill] = useState<number>(150000);
  const [propertyType, setPropertyType] = useState<PropertyType>('hogar');
  const [systemMode, setSystemMode] = useState<SystemMode>('hibrido');

  // Región activa en Atlas Solar (inicia en Uspallata & Alta Montaña para conectar con el último trabajo real)
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('uspallata_montana');

  // Galería Obras Realizadas y Lightbox
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // FAQ acordeón
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Formulario de contacto
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formLoc, setFormLoc] = useState('');
  const [formMsg, setFormMsg] = useState('');

  const featuredProject = COMPLETED_PROJECTS[0];
  const currentProjectPhoto: ProjectPhoto =
    featuredProject.photos[activePhotoIndex] || featuredProject.photos[0];
  const lightboxPhoto: ProjectPhoto | null =
    lightboxIndex !== null ? featuredProject.photos[lightboxIndex] ?? null : null;

  // Scroll-spy para resaltar sección activa en el Navbar
  useEffect(() => {
    const sectionIds = [
      'obras',
      'soluciones',
      'mantenimiento',
      'arquitecturas',
      'potencial',
      'historia',
      'tecnologia',
      'faq',
      'contacto',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Navegación por teclado y bloqueo de scroll cuando el Lightbox está abierto
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % featuredProject.photos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + featuredProject.photos.length) % featuredProject.photos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, featuredProject.photos.length]);

  // Cálculos dinámicos orientativos (para módulo simulador cuando SHOW_SIMULATOR = true)
  const baseSavingsFactor =
    propertyType === 'hogar' ? 0.8 : propertyType === 'comercio' ? 0.85 : 0.88;
  const modeBonus = systemMode === 'ongrid' ? 0 : systemMode === 'hibrido' ? 0.04 : 0.07;
  const factor = Math.min(0.92, baseSavingsFactor + modeBonus);

  const estimatedSavingsMonthly = Math.round(monthlyBill * factor);
  const remainingBillMonthly = Math.max(0, monthlyBill - estimatedSavingsMonthly);
  const estimatedSavingsAnnual = estimatedSavingsMonthly * 12;
  const estimatedSavings5Years = estimatedSavingsAnnual * 5;

  const rawKwp = Math.max(1.8, monthlyBill / 32000);
  const recommendedKwp = Number(rawKwp.toFixed(1));
  const panelCount = Math.max(4, Math.ceil((recommendedKwp * 1000) / 580));
  const roofAreaM2 = Math.round(panelCount * 2.6);
  const annualGenerationKwh = Math.round(recommendedKwp * 1780);
  const co2AvoidedTons = ((annualGenerationKwh * 0.42) / 1000).toFixed(1);
  const treesEquivalent = Math.round((annualGenerationKwh * 0.42) / 22);

  const sendWhatsApp = (e?: React.FormEvent, customMessage?: string) => {
    if (e) e.preventDefault();

    const propertyLabel =
      propertyType === 'hogar'
        ? 'Residencial / Hogar'
        : propertyType === 'comercio'
        ? 'Comercio / Bodega / PyME'
        : propertyType === 'agro'
        ? 'Agro / Bombeo Solar / Off-Grid'
        : 'Mantenimiento Preventivo (O&M)';

    const text =
      customMessage ||
      `Hola Greenside! Mi nombre es ${formName.trim() || 'un interesado'}${
        formPhone.trim() ? ` (Tel: ${formPhone.trim()})` : ''
      }. Me contacto desde ${
        formLoc.trim() || 'Mendoza'
      } por una consulta de: ${propertyLabel}. ${
        formMsg.trim()
          ? `Detalle: ${formMsg.trim()}`
          : 'Me interesa recibir asesoramiento y coordinar un relevamiento técnico (con el 100% de descuento al adquirir el equipo).'
      }`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const selectKitAndScroll = (
    type: PropertyType,
    mode: SystemMode,
    billPreset: number,
    kitTitle: string
  ) => {
    setPropertyType(type);
    setSystemMode(mode);
    setMonthlyBill(billPreset);
    setFormMsg(
      type === 'mantenimiento'
        ? `Hola! Ya cuento con un sistema solar instalado y me interesa cotizar el ${kitTitle} (limpieza técnica de paneles, revisión de tableros/protecciones y control de rendimiento).`
        : `Hola! Me interesa recibir cotización por ${kitTitle} y coordinar el relevamiento técnico (100% bonificado al adquirir el equipo).`
    );
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stepPhoto = (delta: number) => {
    setActivePhotoIndex(
      (prev) => (prev + delta + featuredProject.photos.length) % featuredProject.photos.length
    );
  };

  const currentRegion = MENDOZA_REGIONS[selectedRegion];

  const navItems = [
    ...(SHOW_SIMULATOR ? [{ id: 'calculadora', label: 'Simulador Solar' }] : []),
    { id: 'obras', label: 'Obra Uspallata', badge: 'Última' },
    { id: 'soluciones', label: 'Soluciones' },
    { id: 'mantenimiento', label: 'Planes O&M' },
    { id: 'arquitecturas', label: 'Tecnologías' },
    { id: 'potencial', label: 'Potencial Cuyo' },
    { id: 'historia', label: 'Nosotros' },
    { id: 'faq', label: 'Preguntas' },
  ];

  return (
    <div className="min-h-screen bg-[#070b09] text-slate-100 selection:bg-emerald-500 selection:text-white">
      {/* Top Banner con Beneficio de Relevamiento Técnico */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-[#1c1608] border-b border-emerald-500/25 py-2.5 px-3 sm:px-4 text-center text-[11px] sm:text-sm font-medium text-emerald-100 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 leading-snug">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          Beneficio Greenside
        </span>
        <span>
          <strong>
            El costo del relevamiento técnico se descuenta al 100% del valor total al adquirir tu
            equipo.
          </strong>
        </span>
        <a
          href="#contacto"
          className="underline decoration-emerald-400/70 hover:text-emerald-300 font-semibold inline-flex items-center gap-0.5 transition-colors"
        >
          Solicitar visita técnica <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
        </a>
      </div>

      {/* Navbar Flotante */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#080d0a]/88 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-2.5 sm:gap-4">
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="relative bg-white rounded-xl px-1.5 sm:px-2 py-1 sm:py-1.5 shadow-[0_0_22px_rgba(16,185,129,0.22)] group-hover:shadow-[0_0_30px_rgba(16,185,129,0.42)] transition-all duration-300 flex-shrink-0">
              <img
                src={ASSETS.logo}
                alt="Greenside Energía Solar"
                width="44"
                height="44"
                fetchPriority="high"
                className="h-8 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105 duration-300"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-white font-display flex flex-wrap items-center gap-1 sm:gap-1.5 leading-tight">
                <span>Greenside</span>
                <span className="text-emerald-400 text-[10px] sm:text-[11px] font-sans font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 whitespace-nowrap">
                  Energía Solar
                </span>
              </span>
              <span className="text-[9px] sm:text-[10px] text-emerald-400/80 tracking-[0.12em] sm:tracking-[0.16em] font-semibold uppercase leading-tight mt-0.5">
                Ingeniería & O&M • Mendoza
              </span>
            </div>
          </a>

          {/* Menú Desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-slate-300"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`transition-colors flex items-center gap-1.5 py-1 ${
                    isActive ? 'text-emerald-400 font-semibold' : 'hover:text-emerald-400'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 leading-none">
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA Header */}
          <div className="hidden sm:flex items-center gap-2.5 flex-shrink-0">
            <a
              href="#obras"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/10 transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Obra en Uspallata</span>
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.28)] hover:shadow-[0_0_34px_rgba(16,185,129,0.48)] transition-all transform hover:-translate-y-0.5"
            >
              <span>Pedir Relevamiento</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Botón Menú Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="xl:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Drawer Mobile */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0a110d] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
            <div className="grid gap-1.5 text-sm font-medium text-slate-200">
              {[
                ...(SHOW_SIMULATOR
                  ? [{ href: '#calculadora', label: 'Simulador Solar & ROI' }]
                  : []),
                { href: '#obras', label: 'Último Trabajo Realizado: Uspallata' },
                { href: '#soluciones', label: 'Soluciones y Kits Solares' },
                { href: '#mantenimiento', label: 'Planes de Mantenimiento (O&M)' },
                { href: '#arquitecturas', label: 'Comparativa On-Grid / Híbrido / Off-Grid' },
                { href: '#potencial', label: 'Atlas Solar de Mendoza y Alta Montaña' },
                { href: '#historia', label: 'Quiénes Somos (Agustín Vaca Cornejo)' },
                { href: '#tecnologia', label: 'Método de Ingeniería en 4 Etapas' },
                { href: '#faq', label: 'Preguntas Frecuentes' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl hover:bg-white/5 hover:text-emerald-400 transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-white/10 grid sm:grid-cols-2 gap-2.5">
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-center text-sm shadow-lg"
              >
                Coordinar Relevamiento Técnico
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  sendWhatsApp();
                }}
                className="w-full py-3 rounded-xl font-semibold bg-white/5 border border-emerald-500/30 text-emerald-300 text-center text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Directo</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-10 pb-20 md:pt-16 md:pb-24 overflow-hidden bg-engineering-grid">
          {/* Ambient radial lighting */}
          <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-emerald-500/12 rounded-full blur-[150px] pointer-events-none"></div>
          <div className="absolute top-12 right-8 w-[420px] h-[420px] bg-amber-500/10 rounded-full blur-[135px] pointer-events-none"></div>
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070b09] to-transparent pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Columna Izquierda: Propuesta de Valor */}
              <div className="lg:col-span-7 text-center lg:text-left space-y-5 sm:space-y-6 min-w-0">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full bg-emerald-950/90 border border-emerald-500/30 text-emerald-300 text-[11px] sm:text-xs font-medium backdrop-blur-md leading-snug">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>Ingeniería Fotovoltaica, Térmica & O&M en Mendoza</span>
                  </div>
                  <a
                    href="#obras"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/12 hover:bg-amber-500/20 border border-amber-400/35 text-amber-200 text-[11px] sm:text-xs font-semibold transition-colors"
                  >
                    <Mountain className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>Última obra: Uspallata</span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  </a>
                </div>

                <h1 className="text-[2rem] sm:text-5xl lg:text-[3.55rem] font-extrabold tracking-tight leading-[1.1] sm:leading-[1.06] text-white break-words">
                  Transformá el sol de Mendoza en{' '}
                  <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                    rentabilidad y soberanía energética
                  </span>
                  .
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                  En <strong className="text-emerald-400">Greenside</strong> proyectamos,
                  instalamos, habilitamos y mantenemos sistemas solares de estándar{' '}
                  <strong>Tier-1</strong> para hogares, bodegas, comercios, agro y propiedades de
                  alta montaña. Reducí hasta un <strong>90% tu factura eléctrica</strong> con
                  ingeniería real comprobada en terreno.
                </p>

                {/* Callout Relevamiento Técnico 100% descontable */}
                <div className="p-4 sm:p-4.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-amber-500/10 border border-emerald-400/35 max-w-2xl mx-auto lg:mx-0 flex items-center gap-3.5 text-left shadow-[0_0_32px_rgba(16,185,129,0.12)]">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 flex-shrink-0">
                    <BadgePercent className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      Garantía Comercial Greenside
                    </div>
                    <p className="text-xs sm:text-sm text-white font-semibold mt-0.5">
                      El costo del relevamiento técnico se descuenta al 100% del valor total al
                      adquirir tu equipo.
                    </p>
                  </div>
                </div>

                {/* Botones principales */}
                <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                  <a
                    href={SHOW_SIMULATOR ? '#calculadora' : '#contacto'}
                    className="w-full sm:w-auto px-7 py-4 rounded-xl font-bold bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 shadow-[0_10px_30px_rgba(16,185,129,0.35)] flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 text-sm sm:text-base"
                  >
                    <Sun className="w-5 h-5 text-slate-950 fill-slate-950" />
                    <span>
                      {SHOW_SIMULATOR
                        ? 'Simular mi Ahorro y Potencia'
                        : 'Agendar Relevamiento Técnico'}
                    </span>
                  </a>
                  <a
                    href="#obras"
                    className="w-full sm:w-auto px-6 py-4 rounded-xl font-semibold bg-white/[0.06] hover:bg-white/10 text-white border border-white/15 hover:border-emerald-400/45 flex items-center justify-center gap-2 transition-all text-sm sm:text-base"
                  >
                    <Camera className="w-4 h-4 text-emerald-400" />
                    <span>Ver Última Obra en Uspallata</span>
                    <ChevronRight className="w-4 h-4 text-emerald-400" />
                  </a>
                </div>

                {/* Métricas de Confianza */}
                <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto lg:mx-0">
                  <div className="text-left">
                    <div className="text-2xl font-bold text-white font-display">Hasta 90%</div>
                    <div className="text-xs text-slate-400">Ahorro en factura</div>
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-emerald-400 font-display">
                      100% Bonif.
                    </div>
                    <div className="text-xs text-slate-400">Relevamiento al comprar</div>
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-amber-400 font-display">25+ Años</div>
                    <div className="text-xs text-slate-400">Vida útil certificada</div>
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-teal-300 font-display">Planes O&M</div>
                    <div className="text-xs text-slate-400">Soporte multimarca</div>
                  </div>
                </div>
              </div>

              {/* Columna Derecha: Tarjeta Showcase Real (Obra Uspallata + Ingeniería) */}
              <div className="lg:col-span-5 relative min-w-0">
                <div className="relative mx-auto max-w-lg lg:max-w-none">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 rounded-3xl blur-xl opacity-25 pointer-events-none"></div>

                  <div className="relative rounded-3xl bg-gradient-to-b from-[#121d17] to-[#090f0c] border border-white/15 p-4 sm:p-6 shadow-2xl space-y-4">
                    {/* Header de Showcase */}
                    <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-white/10">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="flex h-2.5 w-2.5 relative flex-shrink-0 mt-1">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                        </span>
                        <div className="min-w-0">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block">
                            Último Trabajo Entregado
                          </span>
                          <h2 className="text-sm font-bold text-white leading-snug">
                            Valle de Uspallata • Alta Montaña, Mendoza
                          </h2>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 rounded-full flex-shrink-0">
                        ~1.950 m s.n.m.
                      </span>
                    </div>

                    {/* Imagen Real con proporción 4:3 nativa para respetar el logo completo sin recortes */}
                    <a
                      href="#obras"
                      className="group block relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#060a08]"
                    >
                      <img
                        src={ASSETS.obraUspallataPanoramica}
                        alt="Último trabajo solar realizado por Greenside en Uspallata, Mendoza"
                        fetchPriority="high"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/45 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap sm:flex-nowrap items-end justify-between gap-2">
                        <div className="min-w-0">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
                            <MapPin className="w-3 h-3 text-amber-400 flex-shrink-0" /> Uspallata,
                            Las Heras
                          </span>
                          <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                            Sistema Fotovoltaico N-Type + Termotanque Solar
                          </p>
                        </div>
                        <span className="px-2.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-bold flex items-center gap-1 flex-shrink-0 shadow-md group-hover:bg-emerald-400 transition-colors">
                          <span>Ver ficha</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </a>

                    {/* Indicadores Técnicos de Obra & Servicio */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-[#070b09] p-3.5 rounded-2xl border border-white/8">
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                          <Sun className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" /> Radiación en
                          Altura
                        </div>
                        <div className="text-base sm:text-lg font-bold text-emerald-400 font-mono mt-1 leading-tight">
                          ~6.0 HSP / día
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          Óptimo rendimiento térmico
                        </div>
                      </div>
                      <div className="bg-[#070b09] p-3.5 rounded-2xl border border-white/8">
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                          <BatteryCharging className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />{' '}
                          Respaldo & Red
                        </div>
                        <div className="text-base sm:text-lg font-bold text-amber-300 font-mono mt-1 leading-tight">
                          Ley 27.424 + Litio
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          On-Grid, Híbrido y Off-Grid
                        </div>
                      </div>
                    </div>

                    {/* Pie de tarjeta con sello de habilitación */}
                    <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center gap-3">
                      <ShieldCheck className="w-8 h-8 text-emerald-400 flex-shrink-0" />
                      <div className="text-xs">
                        <span className="font-bold text-white block">
                          Ingeniería Certificada Viento Zonda, Heladas y Granizo
                        </span>
                        <span className="text-slate-300 text-[11px]">
                          Habilitación Usuario-Generador y abonos periódicos O&M en todo Cuyo.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BANDA DE ESTÁNDARES DE INGENIERÍA Y NORMATIVAS */}
        <section
          aria-label="Certificaciones y estándares técnicos"
          className="border-y border-white/8 bg-[#09100c]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {ENGINEERING_STANDARDS.map((std) => (
                <div
                  key={std.code}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.02] border border-white/6"
                >
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/12 border border-emerald-500/25 text-emerald-300 font-mono text-[11px] font-bold flex-shrink-0 mt-0.5">
                    {std.code}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white">{std.title}</div>
                    <p className="text-[11px] text-slate-400 leading-snug mt-0.5">{std.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OBRAS REALIZADAS — CASO DESTACADO EN USPALLATA */}
        <section id="obras" className="py-20 md:py-28 relative border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5" /> Obras Realizadas • Portfolio Real en Mendoza
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Nuestro último trabajo en{' '}
                <span className="bg-gradient-to-r from-emerald-400 to-amber-300 bg-clip-text text-transparent">
                  Uspallata, Mendoza
                </span>
              </h2>
              <p className="text-slate-400 text-base">
                Ingeniería solar comprobada en terreno cordillerano. Cada instalación de Greenside
                combina prolijidad constructiva, sujeción anodizada certificada y máxima captación
                anual.
              </p>
            </div>

            {/* Ficha Integral de la Obra en Uspallata */}
            <div className="rounded-3xl bg-gradient-to-b from-[#121c17] to-[#0a100d] border border-white/15 p-5 sm:p-8 lg:p-10 shadow-2xl">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Columna Galería (Proporción nativa 4:3 sin recortar logos ni marcas de agua) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#060a08] shadow-xl">
                    <div
                      onClick={() => setLightboxIndex(activePhotoIndex)}
                      className="group relative aspect-[4/3] w-full overflow-hidden cursor-zoom-in bg-black"
                    >
                      <img
                        src={currentProjectPhoto.src}
                        alt={`${featuredProject.title} - ${currentProjectPhoto.title}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain sm:object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                      />

                      {/* Controles laterales discretos */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepPhoto(-1);
                        }}
                        aria-label="Fotografía anterior"
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-emerald-500 text-white hover:text-slate-950 border border-white/20 backdrop-blur-md transition-all cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepPhoto(1);
                        }}
                        aria-label="Fotografía siguiente"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-emerald-500 text-white hover:text-slate-950 border border-white/20 backdrop-blur-md transition-all cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      {/* Botón Ampliar en esquina superior derecha */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex(activePhotoIndex);
                        }}
                        className="absolute top-3.5 right-3.5 px-3 py-1.5 rounded-xl bg-black/70 hover:bg-emerald-500 hover:text-slate-950 text-white border border-white/20 text-xs font-semibold backdrop-blur-md flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Pantalla completa</span>
                      </button>
                    </div>

                    {/* Barra dedicada de descripción debajo de la foto (no tapa la foto ni el logo) */}
                    <div className="p-4 sm:p-5 bg-[#090f0c] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            Toma 0{activePhotoIndex + 1}/0{featuredProject.photos.length} •{' '}
                            {currentProjectPhoto.tag}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-white">
                          {currentProjectPhoto.title}
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {currentProjectPhoto.caption}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Miniaturas de selección de toma */}
                  <div className="grid grid-cols-2 gap-3">
                    {featuredProject.photos.map((photo, index) => {
                      const isActive = activePhotoIndex === index;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setActivePhotoIndex(index)}
                          className={`group rounded-2xl overflow-hidden border text-left transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 p-2.5 ${
                            isActive
                              ? 'bg-emerald-500/15 border-emerald-400 shadow-lg shadow-emerald-500/10'
                              : 'bg-white/[0.02] border-white/10 hover:bg-white/5 hover:border-white/25'
                          }`}
                        >
                          <div className="w-full sm:w-24 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 border border-white/10 bg-black">
                            <img
                              src={photo.src}
                              alt={photo.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="min-w-0">
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider block leading-snug ${
                                isActive ? 'text-emerald-300' : 'text-slate-400'
                              }`}
                            >
                              Toma 0{index + 1} • {index === 0 ? 'Panorámica' : 'Cenital Aérea'}
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-white block leading-snug mt-0.5">
                              {photo.title}
                            </span>
                            <span className="text-[11px] text-slate-400 hidden sm:block mt-0.5">
                              Uspallata, Mendoza
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Columna Ficha Técnica de Ingeniería */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6 min-w-0">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
                        {featuredProject.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" /> {featuredProject.location}
                      </span>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-start gap-1.5 leading-snug">
                        <Mountain className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                        <span>{featuredProject.category}</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 leading-tight">
                        {featuredProject.title}
                      </h3>
                      <p className="text-xs text-emerald-300/90 font-medium mt-1">
                        {featuredProject.altitude} • {featuredProject.status}
                      </p>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {featuredProject.description}
                    </p>

                    {/* Grilla de Especificaciones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {featuredProject.specs.map((spec, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-2xl bg-[#070b09] border border-white/10"
                        >
                          <div className="text-[10px] text-slate-400 uppercase font-semibold tracking-wide">
                            {spec.label}
                          </div>
                          <div className="text-xs sm:text-[13px] font-bold text-white mt-1 leading-snug">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Puntos clave de ejecución */}
                    <div className="space-y-2.5 pt-1">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        <span>Ingeniería aplicada en Uspallata:</span>
                      </div>
                      {featuredProject.highlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA directo de Obra */}
                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        selectKitAndScroll(
                          'hogar',
                          'hibrido',
                          150000,
                          'un Proyecto Similar a la Obra de Uspallata (Fotovoltaico + Termosolar)'
                        )
                      }
                      className="w-full py-3.5 px-5 rounded-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                    >
                      <span>Cotizar un Proyecto como la Obra de Uspallata</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[11px] text-center text-slate-400">
                      Visitamos Uspallata, Potrerillos, Gran Mendoza, Valle de Uco, Este y Sur (100%
                      bonificado con tu compra).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CALCULADORA DE AHORRO Y DIMENSIONAMIENTO 2.0 (Oculta temporalmente vía SHOW_SIMULATOR) */}
        {SHOW_SIMULATOR && (
          <section
            id="calculadora"
            className="py-20 md:py-28 relative bg-[#090f0c] border-b border-white/5"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  <BarChart3 className="w-3.5 h-3.5" /> Simulador Solar & Dimensionamiento
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  Calculá tu{' '}
                  <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">
                    potencial de ahorro y equipo ideal
                  </span>
                </h2>
              </div>

              <div className="max-w-6xl mx-auto bg-gradient-to-b from-[#111a14] to-[#0a100d] border border-emerald-500/25 rounded-3xl p-6 sm:p-10 shadow-2xl">
                <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <label
                          htmlFor="bill-range"
                          className="text-xs font-semibold text-slate-300 uppercase tracking-wider"
                        >
                          Factura eléctrica mensual aprox:
                        </label>
                        <span className="text-xl font-extrabold font-mono text-emerald-400">
                          ${monthlyBill.toLocaleString('es-AR')} ARS
                        </span>
                      </div>
                      <input
                        id="bill-range"
                        type="range"
                        min="40000"
                        max="2500000"
                        step="10000"
                        value={monthlyBill}
                        onChange={(e) => setMonthlyBill(Number(e.target.value))}
                        className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                      />
                    </div>
                    <div className="text-xs text-slate-300">
                      Factura remanente estimada: ${remainingBillMonthly.toLocaleString('es-AR')} /
                      mes
                    </div>
                  </div>
                  <div className="lg:col-span-6 bg-[#070b09] border border-white/10 rounded-2xl p-6 space-y-4">
                    <div className="text-2xl font-extrabold text-emerald-400 font-mono">
                      ${estimatedSavingsMonthly.toLocaleString('es-AR')} / mes (Anual: $
                      {estimatedSavingsAnnual.toLocaleString('es-AR')})
                    </div>
                    <div className="text-xs text-slate-300 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-amber-300" />
                      <span>
                        {recommendedKwp} kWp • {panelCount} paneles (~{roofAreaM2} m²) •{' '}
                        {annualGenerationKwh.toLocaleString('es-AR')} kWh/año •{' '}
                        {(estimatedSavings5Years / 1000000).toFixed(1)}M ARS 5 años •{' '}
                        {co2AvoidedTons} t CO₂ (+{treesEquivalent} árboles)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SOLUCIONES INTEGRALES, KITS DE REFERENCIA & PLANES O&M */}
        <section
          id="soluciones"
          className="py-20 md:py-28 bg-[#090f0c] border-b border-white/5 relative"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" /> Soluciones Llave en Mano & Mantenimiento O&M
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Ingeniería solar a la medida de cada escala
              </h2>
              <p className="text-slate-400 text-base">
                Desde residencias familiares y casas de montaña como en Uspallata hasta plantas
                industriales, bombeo agrícola y mantenimiento preventivo multimarca.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Tarjeta 1: Residencial */}
              <div className="rounded-3xl bg-gradient-to-b from-[#121c17] to-[#0c130f] border border-white/10 hover:border-emerald-500/40 p-7 transition-all group hover:-translate-y-1 duration-300 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <Home className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      2.5 a 12 kWp
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">Hogares, Quintas & Montaña</h3>
                    <p className="text-xs text-emerald-400 font-medium mt-0.5">
                      On-Grid, Híbridos LiFePO4 y Termosolar
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Blindá la economía familiar frente a subas tarifarias y asegurá energía continua
                    y agua caliente ante cortes por tormentas o viento Zonda.
                  </p>

                  <ul className="space-y-2 text-xs text-slate-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Paneles N-Type monocristalinos Tier-1</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Inyección de excedentes (Ley 27.424)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Opcional Termotanque Solar de alta montaña</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Relevamiento 100% descontable con tu compra</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() =>
                      selectKitAndScroll(
                        'hogar',
                        'hibrido',
                        150000,
                        'el Pack Residencial / Montaña Smart (2.5 a 12 kWp)'
                      )
                    }
                    className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 font-bold text-xs flex items-center justify-center gap-2 border border-emerald-500/30 transition-all cursor-pointer"
                  >
                    <span>Cotizar Residencial</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tarjeta 2: Comercial, Bodegas e Industrial */}
              <div className="rounded-3xl bg-gradient-to-b from-[#142019] to-[#0d1410] border border-emerald-500/40 p-7 relative shadow-[0_10px_40px_rgba(16,185,129,0.12)] transition-all group hover:-translate-y-1 duration-300 flex flex-col justify-between">
                <div className="absolute -top-3.5 right-5 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                  Máximo ROI Corporativo
                </div>

                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                      15 a 250+ kWp
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">Comercios, Bodegas & PyMEs</h3>
                    <p className="text-xs text-emerald-400 font-medium mt-0.5">
                      Plantas Trifásicas de Autoconsumo
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Tu mayor demanda ocurre de día, cuando el sol brilla en su punto máximo.
                    Convertí tu costo eléctrico fijo en un activo de alta rentabilidad.
                  </p>

                  <ul className="space-y-2 text-xs text-slate-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Abatimiento de cargos de energía y potencia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Certificación de Huella de Carbono</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Ingeniería y trámites EPRE / Distribuidora</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Relevamiento 100% bonificado con tu compra</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() =>
                      selectKitAndScroll(
                        'comercio',
                        'ongrid',
                        650000,
                        'un Proyecto Comercial / Bodega / Industrial (15 a 250+ kWp)'
                      )
                    }
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                  >
                    <span>Estudio Corporativo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tarjeta 3: Agro y Bombeo Solar */}
              <div className="rounded-3xl bg-gradient-to-b from-[#121c17] to-[#0c130f] border border-white/10 hover:border-emerald-500/40 p-7 transition-all group hover:-translate-y-1 duration-300 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <Tractor className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                      3 HP a 60+ HP
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">Agro, Fincas & Bombeo Solar</h3>
                    <p className="text-xs text-amber-400 font-medium mt-0.5">
                      Variadores MPPT & Sistemas Off-Grid
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Riego agrícola, llenado de represas y extracción de pozo profundo sin gasto en
                    gasoil ni limitaciones de línea eléctrica rural.
                  </p>

                  <ul className="space-y-2 text-xs text-slate-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Compatible con bombas sumergibles existentes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Reemplazo directo de generadores a diésel</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Estructuras reforzadas para suelo o galpón</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Relevamiento en finca 100% descontable</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() =>
                      selectKitAndScroll(
                        'agro',
                        'aislado',
                        900000,
                        'un Sistema Agro / Bombeo Solar para Finca'
                      )
                    }
                    className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-amber-400 hover:text-slate-950 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 border border-amber-500/30 transition-all cursor-pointer"
                  >
                    <span>Cotizar Bombeo / Agro</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tarjeta 4: Planes de Mantenimiento Preventivo (O&M) */}
              <div className="rounded-3xl bg-gradient-to-b from-[#131f1b] to-[#0a120f] border border-teal-400/35 hover:border-teal-400/70 p-7 relative shadow-[0_10px_35px_rgba(20,184,166,0.1)] transition-all group hover:-translate-y-1 duration-300 flex flex-col justify-between">
                <div className="absolute -top-3.5 right-5 bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                  Para Sistemas Instalados
                </div>

                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-300 group-hover:scale-110 transition-transform">
                      <Wrench className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-teal-300 bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/25">
                      Abonos O&M
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">Planes de Mantenimiento (O&M)</h3>
                    <p className="text-xs text-teal-300 font-medium mt-0.5">
                      Servicio Preventivo Periódico Multimarca
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    En Mendoza, la tierra en suspensión reduce hasta un{' '}
                    <strong>25% la generación solar</strong>. Protegé tu planta con abonos
                    periódicos (hayas instalado con nosotros o con terceros).
                  </p>

                  <ul className="space-y-2 text-xs text-slate-300 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                      <span>Limpieza técnica de paneles sin abrasión</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                      <span>Revisión de tableros, fusibles y DPS AC/DC</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                      <span>Control de rendimiento, curvas MPPT y baterías</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                      <span>Chequeo de anclajes post-viento Zonda/granizo</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() =>
                      selectKitAndScroll(
                        'mantenimiento',
                        'ongrid',
                        150000,
                        'Abono de Mantenimiento Preventivo (O&M)'
                      )
                    }
                    className="w-full py-3 px-4 rounded-xl bg-teal-500/15 hover:bg-teal-400 hover:text-slate-950 text-teal-300 font-bold text-xs flex items-center justify-center gap-2 border border-teal-400/40 transition-all cursor-pointer"
                  >
                    <span>Consultar Abono O&M</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* BLOQUE DETALLADO DE PLANES DE MANTENIMIENTO PREVENTIVO (O&M) */}
            <div
              id="mantenimiento"
              className="mt-16 rounded-3xl bg-gradient-to-br from-[#101c16] via-[#0c1410] to-[#090f0c] border border-emerald-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="grid lg:grid-cols-12 gap-8 items-start relative z-10">
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/25 text-teal-300 text-xs font-semibold uppercase tracking-wider">
                    <Wrench className="w-3.5 h-3.5" /> Operación y Mantenimiento Solar (O&M)
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    ¿Ya tenés paneles solares instalados? Asegurá su{' '}
                    <span className="text-emerald-400">máxima generación y vida útil</span>.
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    Un sistema solar sin mantenimiento en el clima árido de Mendoza pierde entre un{' '}
                    <strong>15% y un 30% de producción anual</strong> por acumulación de polvo (
                    <em>soiling</em>), además de sufrir fatiga térmica en borneras, conectores MC4 o
                    descargadores de sobretensión.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-2xl bg-[#070b09]/90 border border-white/10 flex items-start gap-3">
                      <Droplets className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-white">Limpieza Técnica</div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Protocolo sin choque térmico ni abrasión del vidrio antirreflejo.
                        </p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#070b09]/90 border border-white/10 flex items-start gap-3">
                      <ClipboardCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-white">Tableros y Protecciones</div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Torqueo de conexiones, test de DPS, fusibles DC/AC y puesta a tierra.
                        </p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#070b09]/90 border border-white/10 flex items-start gap-3">
                      <Activity className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-white">Auditoría de Rendimiento</div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Medición de curvas MPPT, tensión de strings y salud de baterías.
                        </p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#070b09]/90 border border-white/10 flex items-start gap-3">
                      <CalendarCheck className="w-5 h-5 text-teal-300 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-white">Cobertura Multimarca</div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Atendemos plantas instaladas por Greenside o por otros proveedores.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
                  {OM_PLANS.map((plan) => (
                    <div
                      key={plan.id}
                      className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
                        plan.featured
                          ? 'bg-gradient-to-b from-[#14251d] to-[#0b130f] border-emerald-400/50 shadow-lg shadow-emerald-500/10'
                          : 'bg-[#070b09]/90 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="space-y-3.5">
                        <div>
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-2">
                            {plan.frequency}
                          </span>
                          <h4 className="text-base font-extrabold text-white font-display">
                            {plan.name}
                          </h4>
                          <p className="text-[11px] text-amber-300/90 font-medium mt-0.5">
                            {plan.idealFor}
                          </p>
                        </div>

                        <ul className="space-y-2 text-[11px] text-slate-300 pt-2 border-t border-white/10">
                          {plan.features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          selectKitAndScroll(
                            'mantenimiento',
                            'ongrid',
                            150000,
                            `${plan.name} (${plan.frequency})`
                          )
                        }
                        className={`mt-5 w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          plan.featured
                            ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-md'
                            : 'bg-white/5 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        <span>Pedir este Abono</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPARATIVA DE ARQUITECTURAS SOLARES (ON-GRID vs HÍBRIDO vs OFF-GRID) */}
        <section id="arquitecturas" className="py-20 md:py-24 relative border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5" /> Arquitecturas de Ingeniería
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                ¿Qué sistema solar necesita tu propiedad?
              </h2>
              <p className="text-slate-400 text-base">
                Seleccionamos la topología eléctrica exacta según la calidad de red de tu zona, tu
                perfil de consumo horario y tu necesidad de autonomía.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {SOLAR_ARCHITECTURES.map((arch) => (
                <div
                  key={arch.id}
                  className={`rounded-3xl p-7 border flex flex-col justify-between transition-all ${
                    arch.highlighted
                      ? 'bg-gradient-to-b from-[#13221a] to-[#0a120e] border-emerald-400/45 shadow-[0_12px_40px_rgba(16,185,129,0.12)]'
                      : 'bg-[#0e1612] border-white/10 hover:border-emerald-500/30'
                  }`}
                >
                  <div className="space-y-4">
                    <span
                      className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        arch.highlighted
                          ? 'bg-emerald-400 text-slate-950'
                          : 'bg-white/8 text-emerald-300 border border-white/10'
                      }`}
                    >
                      {arch.badge}
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold text-white">{arch.title}</h3>
                      <p className="text-xs text-amber-300 font-medium mt-1">{arch.subtitle}</p>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {arch.benefit}
                    </p>
                    <div className="pt-3 border-t border-white/10 space-y-2 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Almacenamiento:</span>
                        <span className="text-white font-semibold">{arch.backup}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Ideal para:</span>
                        <span className="text-slate-200">{arch.ideal}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      selectKitAndScroll(arch.type, arch.mode, 180000, `un Sistema ${arch.title}`)
                    }
                    className="mt-6 w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-emerald-300 border border-emerald-500/30 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Consultar por {arch.title.split(' ')[0]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* POTENCIAL SOLAR DE MENDOZA POR REGIÓN (INCLUYENDO USPALLATA & ALTA MONTAÑA) */}
        <section id="potencial" className="py-20 md:py-28 relative bg-[#090f0c]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <CloudSun className="w-3.5 h-3.5" /> Atlas de Radiación Cuyo & Cordillera
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Mendoza tiene uno de los{' '}
                <span className="text-amber-400">mayores recursos solares</span> del planeta
              </h2>
              <p className="text-slate-400 text-base">
                Con niveles de irradiación de <strong>5.5 a 6.1 kWh/m²/día</strong> y baja humedad
                relativa, el mismo panel instalado en Mendoza produce hasta un{' '}
                <strong>70% más de energía</strong> que en Europa Central.
              </p>
            </div>

            {/* Selector de 5 Zonas Clave de Mendoza */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 mb-8">
              {(Object.keys(MENDOZA_REGIONS) as RegionKey[]).map((key) => {
                const reg = MENDOZA_REGIONS[key];
                const active = selectedRegion === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedRegion(key)}
                    className={`p-3 sm:p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      key === 'uspallata_montana' ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      active
                        ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border-emerald-400 text-white shadow-lg shadow-emerald-500/10'
                        : 'bg-white/[0.03] border-white/10 text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1">
                        <span>{key === 'uspallata_montana' ? 'Alta Montaña' : 'Oasis Solar'}</span>
                      </div>
                      <div className="text-xs sm:text-[13px] font-bold mt-0.5 leading-snug">
                        {reg.shortLabel}
                      </div>
                    </div>
                    <MapPin
                      className={`w-4 h-4 flex-shrink-0 ${
                        active ? 'text-amber-400' : 'text-slate-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Panel de Región Seleccionada */}
            <div className="rounded-3xl bg-gradient-to-br from-[#121c17] via-[#0d1511] to-[#090f0c] border border-white/12 p-5 sm:p-10 shadow-2xl">
              <div className="grid lg:grid-cols-12 gap-7 sm:gap-8 items-center">
                <div className="lg:col-span-7 space-y-5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-start sm:items-center gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold leading-snug">
                      <Sun className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 sm:mt-0" />
                      <span>{currentRegion.zones}</span>
                    </div>
                    {currentRegion.hasFeaturedWork && (
                      <a
                        href="#obras"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
                      >
                        <Camera className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Ver última obra en Uspallata →</span>
                      </a>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {currentRegion.name}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {currentRegion.highlight}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Aplicaciones de mayor rentabilidad en la zona:
                    </div>
                    {currentRegion.idealFor.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 grid gap-4 min-w-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#070b09] border border-white/10">
                      <div className="text-xs text-slate-400">Irradiación Media</div>
                      <div className="text-base sm:text-lg font-extrabold text-amber-400 font-mono mt-1 leading-snug">
                        {currentRegion.hsp}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">Promedio anual diario</div>
                    </div>
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#070b09] border border-white/10">
                      <div className="text-xs text-slate-400">Rendimiento Específico</div>
                      <div className="text-base sm:text-lg font-extrabold text-emerald-400 font-mono mt-1 leading-snug">
                        {currentRegion.yieldPerKwp}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">Energía limpia anual</div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                      <Gauge className="w-4 h-4" /> Ventaja Competitiva Cuyo
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {currentRegion.comparison}. Además, nuestras estructuras de aluminio anodizado
                      y paneles con vidrio templado de <strong>3.2 mm</strong> están certificados
                      para soportar <strong>heladas, viento Zonda y granizo</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HISTORIA DE AGUSTÍN VACA CORNEJO & GREENSIDE */}
        <section id="historia" className="py-20 md:py-28 relative border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Foto Retrato de Agustín Vaca Cornejo */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative group max-w-md mx-auto">
                  <div className="absolute -inset-1.5 bg-gradient-to-tr from-amber-500/25 via-emerald-500/25 to-teal-500/25 rounded-3xl blur-xl opacity-70 pointer-events-none"></div>
                  <div className="relative rounded-3xl bg-[#111915] border border-white/15 p-5 sm:p-6 overflow-hidden shadow-2xl">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden relative border border-white/10 group-hover:border-emerald-500/40 transition-all bg-[#0b110e]">
                      <img
                        src={ASSETS.agustin}
                        alt="Agustín Vaca Cornejo - Fundador y Director de Greenside Energía Solar"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-[50%_55%] transform group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>

                      <div className="absolute top-4 right-4 bg-black/65 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 text-[11px] text-amber-300 font-medium flex items-center gap-1.5">
                        <Sun className="w-3.5 h-3.5" /> Liderazgo Joven en Cuyo
                      </div>

                      <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-2.5 z-10">
                        <div className="min-w-0">
                          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/90 border border-emerald-500/30 px-2.5 py-0.5 rounded-full mb-1.5">
                            Fundador & Director
                          </span>
                          <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                            Agustín Vaca Cornejo
                          </h3>
                          <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                            Greenside Energía Solar • Mendoza
                          </p>
                        </div>
                        <div className="bg-white rounded-xl p-1 sm:p-1.5 shadow-lg flex-shrink-0">
                          <img
                            src={ASSETS.logo}
                            alt="Greenside"
                            loading="lazy"
                            className="h-7 sm:h-9 w-auto object-contain"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5 text-xs text-slate-300">
                        <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span>Trato directo de principio a fin</span>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-2.5 text-xs text-slate-300">
                        <Zap className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <span>Ingeniería exacta y equipos Tier-1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Texto de la Historia y Propósito */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
                  <Compass className="w-3.5 h-3.5" /> Nuestra Historia & Propósito
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Visión mendocina con vocación de{' '}
                  <span className="text-emerald-400">transformar la matriz energética</span>.
                </h2>

                <p className="text-base text-slate-300 leading-relaxed">
                  Desde el llano productivo hasta el Valle de Uspallata en plena cordillera, Mendoza
                  cuenta con uno de los recursos solares más privilegiados del mundo. Sin embargo,
                  durante años familias, comercios y productores vieron crecer sus costos
                  energéticos sin un acompañamiento técnico transparente.
                </p>

                <p className="text-base text-slate-300 leading-relaxed">
                  Así nació <strong>Greenside</strong>, fundada por{' '}
                  <strong>Agustín Vaca Cornejo</strong> con una premisa firme: acercar ingeniería
                  solar de estándar internacional con atención personalizada, ejecución impecable en
                  cubierta y respaldo postventa permanente.
                </p>

                <blockquote className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 to-transparent border-l-4 border-emerald-400 text-slate-200 text-sm sm:text-base italic shadow-lg">
                  “Nuestro compromiso no es solo montar paneles solares; es diseñar una planta que
                  se pague sola con la energía que genera, cuidarla con mantenimiento preventivo y
                  brindar previsibilidad económica por más de 25 años en cada rincón de Mendoza.”
                  <span className="block not-italic text-xs text-emerald-400 font-bold mt-2">
                    — Agustín Vaca Cornejo, Fundador de Greenside
                  </span>
                </blockquote>

                <div className="pt-2 grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/8 flex items-start gap-3">
                    <FileCheck2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Relevamiento 100% Descontable
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        El costo del relevamiento técnico se descuenta al 100% del valor total al
                        adquirir tu equipo.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/8 flex items-start gap-3">
                    <Wrench className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Soporte y Planes O&M Locales</h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Limpieza técnica, termografía y seguimiento continuo de generación en toda
                        la provincia.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECNOLOGÍA & PROCESO DE TRABAJO EN 4 ETAPAS */}
        <section
          id="tecnologia"
          className="py-20 md:py-28 bg-[#090f0c] border-t border-white/5 relative"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Método Greenside
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Tu proyecto solar en 4 etapas claras
              </h2>
              <p className="text-slate-400 text-base">
                Nos ocupamos del 100% de la ingeniería, el montaje en sitio, la habilitación legal y
                el mantenimiento periódico.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  badge: '100% Descontable',
                  title: 'Relevamiento Técnico',
                  desc: 'Evaluamos tu curva de consumo, orientación, sombras y estructura de cubierta en sitio. El costo del relevamiento se descuenta al 100% al adquirir tu equipo.',
                },
                {
                  step: '02',
                  badge: 'Simulación Exacta',
                  title: 'Ingeniería a Medida',
                  desc: 'Dimensionamos la planta con datos reales de radiación de tu localidad (desde Gran Mendoza hasta Uspallata o el Sur), optimizando cada Watt instalado.',
                },
                {
                  step: '03',
                  badge: 'Montaje Certificado',
                  title: 'Instalación Limpia',
                  desc: 'Estructuras coplanares de aluminio anodizado aptas para viento Zonda, canalización estanca UV, tableros normalizados AEA e inversores Tier-1.',
                },
                {
                  step: '04',
                  badge: 'Ley 27.424 + O&M',
                  title: 'Habilitación y O&M',
                  desc: 'Configuramos el monitoreo en tu celular, gestionamos el medidor bidireccional y protegemos tu inversión con abonos periódicos de mantenimiento.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-[#111915] border border-white/10 relative group hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl font-extrabold text-emerald-400/30 font-display group-hover:text-emerald-400/65 transition-colors">
                        {item.step}
                      </span>
                      <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Banner de Transparencia Comercial */}
            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/75 via-[#0e1713] to-amber-950/30 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex-shrink-0">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Compromiso de Transparencia: Relevamiento 100% Bonificado en tu Compra
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    El costo del relevamiento técnico se descuenta al 100% del valor total al
                    adquirir tu equipo, garantizando un presupuesto cerrado y respaldado por
                    ingeniería real.
                  </p>
                </div>
              </div>
              <a
                href="#contacto"
                className="w-full md:w-auto px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all flex items-center justify-center gap-2 text-center sm:whitespace-nowrap shadow-lg"
              >
                <span>Agendar Relevamiento Ahora</span>
                <ExternalLink className="w-4 h-4 flex-shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES (FAQ ACORDEÓN ACCESIBLE) */}
        <section id="faq" className="py-20 md:py-28 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Preguntas Frecuentes
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Resolvemos las consultas clave sobre energía solar, instalaciones en alta montaña,
                mantenimiento O&M y normativa en Mendoza.
              </p>
            </div>

            <div className="space-y-3.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? 'bg-[#111a15] border-emerald-500/40 shadow-lg'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-white flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span>{faq.q}</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-emerald-400 flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5">
                        <div className="pt-4">{faq.a}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FORMULARIO DE CONTACTO Y COTIZACIÓN */}
        <section
          id="contacto"
          className="py-20 md:py-28 bg-[#090f0c] border-t border-white/5 relative overflow-hidden"
        >
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Info de Contacto Directo */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                  <PhoneCall className="w-3.5 h-3.5" /> Contacto Directo
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Demos el primer paso hacia tu propia energía solar.
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Comunicate directamente con <strong>Agustín Vaca Cornejo</strong> y el equipo
                  técnico de <strong>Greenside</strong> para dimensionar tu proyecto residencial, de
                  alta montaña, comercial, agrícola o programar un abono de mantenimiento O&M.
                </p>

                <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-emerald-900/20 border border-emerald-500/35 space-y-1.5 shadow-lg">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                    <BadgePercent className="w-4 h-4" /> Beneficio Confirmado
                  </div>
                  <p className="text-xs sm:text-sm text-white font-semibold leading-relaxed">
                    El costo del relevamiento técnico se descuenta al 100% del valor total al
                    adquirir tu equipo.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10 text-sm text-slate-300">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-white font-semibold">
                        Cobertura Integral en Mendoza
                      </span>
                      <span className="text-xs text-slate-400">
                        Gran Mendoza, Uspallata y Alta Montaña, Valle de Uco, Zona Este y Sur
                        Mendocino
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-white font-semibold">
                        Obras Llave en Mano & Planes O&M
                      </span>
                      <span className="text-xs text-slate-400">
                        Fotovoltaica • Solar Térmica • Mantenimiento Preventivo Multimarca
                      </span>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 group hover:bg-white/[0.03] p-2 -m-2 rounded-xl transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-white font-semibold group-hover:text-emerald-400 transition-colors">
                        WhatsApp Directo: {WHATSAPP_DISPLAY}
                      </span>
                      <span className="text-xs text-slate-400">
                        Respuesta ágil para cotizaciones, abonos O&M y visitas técnicas
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Formulario Interactivo */}
              <div className="lg:col-span-7">
                <div className="bg-[#111915] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        Solicitar Propuesta, Relevamiento o Abono O&M
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Completá tus datos y te respondemos de inmediato por WhatsApp con atención
                        técnica directa.
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-1.5 shadow-md hidden sm:block flex-shrink-0">
                      <img
                        src={ASSETS.logo}
                        alt="Greenside"
                        loading="lazy"
                        className="h-9 w-auto object-contain"
                      />
                    </div>
                  </div>

                  <form onSubmit={sendWhatsApp} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          Nombre y Apellido / Empresa
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Ej: Marcos Suárez"
                          className="w-full bg-[#090f0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          Teléfono / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          placeholder="Ej: +54 9 261 123-4567"
                          className="w-full bg-[#090f0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-loc"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          Localidad en Mendoza
                        </label>
                        <input
                          id="contact-loc"
                          type="text"
                          value={formLoc}
                          onChange={(e) => setFormLoc(e.target.value)}
                          placeholder="Ej: Uspallata, Luján, Maipú, Valle de Uco..."
                          className="w-full bg-[#090f0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-type"
                          className="block text-xs font-semibold text-slate-300 mb-1.5"
                        >
                          Tipo de Proyecto o Servicio
                        </label>
                        <select
                          id="contact-type"
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                          className="w-full bg-[#090f0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                          <option value="hogar">Residencial / Casa o Montaña</option>
                          <option value="comercio">Comercio / Bodega / Industria</option>
                          <option value="agro">Finca / Bombeo y Riego Agrícola</option>
                          <option value="mantenimiento">
                            Plan de Mantenimiento (O&M) para sistema instalado
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-msg"
                        className="block text-xs font-semibold text-slate-300 mb-1.5"
                      >
                        Comentarios o consulta específica
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={3}
                        value={formMsg}
                        onChange={(e) => setFormMsg(e.target.value)}
                        placeholder="Contanos tu consumo aproximado, si buscás un equipo como el de Uspallata, o cuántos paneles tenés para mantenimiento O&M..."
                        className="w-full bg-[#090f0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-4 rounded-xl font-bold bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 text-sm sm:text-base shadow-[0_10px_30px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 text-center leading-snug transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 flex-shrink-0" />
                      <span>Solicitar Presupuesto / Relevamiento por WhatsApp</span>
                    </button>

                    <p className="text-[11px] text-center text-slate-400">
                      ✓ El costo del relevamiento técnico se descuenta al 100% del valor total al
                      adquirir tu equipo.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal a pantalla completa con soporte de teclado */}
      {lightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92dvh] flex flex-col bg-[#0c1410] border border-white/20 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between px-4 sm:px-5 py-3.5 border-b border-white/10 gap-3 flex-shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-emerald-400 uppercase tracking-wider block leading-snug">
                  {lightboxPhoto.tag}
                </span>
                <h3 className="text-sm sm:text-lg font-bold text-white leading-snug mt-0.5">
                  {lightboxPhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer flex-shrink-0"
                aria-label="Cerrar visor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center flex-1 min-h-0 overflow-hidden">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.title}
                className="w-full h-auto max-h-[65dvh] sm:max-h-[72dvh] object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + featuredProject.photos.length) %
                      featuredProject.photos.length
                  )
                }
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-emerald-500 text-white hover:text-slate-950 border border-white/20 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % featuredProject.photos.length)
                }
                aria-label="Foto siguiente"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-emerald-500 text-white hover:text-slate-950 border border-white/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#090f0c] border-t border-white/10">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lightboxPhoto.caption}
              </p>
              <div className="flex items-center gap-2 flex-shrink-0">
                {featuredProject.photos.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      lightboxIndex === idx
                        ? 'bg-emerald-500 text-slate-950 font-bold'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    }`}
                  >
                    Toma 0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#050806] border-t border-white/10 pt-12 pb-24 sm:pb-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="bg-white rounded-xl p-1.5 shadow-md flex-shrink-0">
                <img
                  src={ASSETS.logo}
                  alt="Greenside Logo"
                  loading="lazy"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <span className="font-bold text-white text-sm font-display">
                  Greenside Energía Solar
                </span>
                <p className="text-[11px] text-slate-400">
                  Fundado por Agustín Vaca Cornejo • Mendoza, Argentina • WhatsApp:{' '}
                  {WHATSAPP_DISPLAY}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-slate-400">
              <a href="#obras" className="hover:text-emerald-400 transition-colors">
                Obra Uspallata
              </a>
              <a href="#soluciones" className="hover:text-emerald-400 transition-colors">
                Soluciones
              </a>
              <a href="#mantenimiento" className="hover:text-emerald-400 transition-colors">
                Planes O&M
              </a>
              <a href="#arquitecturas" className="hover:text-emerald-400 transition-colors">
                Tecnologías
              </a>
              <a href="#potencial" className="hover:text-emerald-400 transition-colors">
                Potencial Mendoza
              </a>
              <a href="#historia" className="hover:text-emerald-400 transition-colors">
                Quiénes Somos
              </a>
              <a href="#contacto" className="hover:text-emerald-400 transition-colors">
                Contacto
              </a>
            </div>

            <div className="text-center md:text-right text-slate-500 text-[11px]">
              © {new Date().getFullYear()} Greenside Energía Solar. Todos los derechos reservados.
              <br />
              Ingeniería fotovoltaica, termosolar y O&M desde Mendoza.
            </div>
          </div>
        </div>
      </footer>

      {/* Botón Flotante de WhatsApp */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => sendWhatsApp()}
          className="flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-[0_6px_26px_rgba(16,185,129,0.45)] hover:shadow-[0_8px_32px_rgba(16,185,129,0.65)] transition-all transform hover:scale-105 cursor-pointer"
          title="Hablar con Greenside por WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-slate-950" />
          <span className="text-xs hidden sm:inline-block">Asesoramiento Solar WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
