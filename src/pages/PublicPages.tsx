import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useIndy } from '../context/IndyContext';
import type { CatalogItem, ProjectCaseStudy } from '../data/indyData';

/* ============================================================================
   1. HOME PAGE (/) — EVOLVED INDY HOODS EXPERIENCE
   ============================================================================ */
export function HomePage() {
  const { settings, services, catalog, projects, reviews, blogs, addToCart, openQuoteModal, t } =
    useIndy();

  const visibleServices = services.filter((s) => s.visible);
  const featuredCatalog = catalog.filter((c) => c.visible).slice(0, 4);
  const featuredProjects = projects.filter((p) => p.visible).slice(0, 3);
  const visibleReviews = reviews.filter((r) => r.visible);
  const latestBlogs = blogs.filter((b) => b.visible).slice(0, 3);

  return (
    <div>
      {/* HERO SECTION (Fixes duplicate overlapping logo bug & broken Shop button) */}
      <section className="relative overflow-hidden bg-[#0C0C0E] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              'url("https://indyhoods.com/wp-content/uploads/2026/08/indy-website-4-scaled.jpg")',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E] via-[#0C0C0E]/88 to-[#0C0C0E]/55" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl indy-animate-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F28D35]/40 bg-[#F28D35]/15 px-3.5 py-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[#F28D35]">
              <Flame className="h-3.5 w-3.5 text-[#EC2637]" />
              <span>{t(settings.taglineEn, settings.taglineEs)}</span>
            </div>

            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl">
              {t('Fire-Proofing Your ', 'Protegemos Contra Incendios ')}
              <span className="text-[#EC2637]">{t('American Dream', 'Su Cocina Comercial')}</span>.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
              {t(
                'Custom Type I & II stainless commercial kitchen hoods, UL-300 Ansul fire suppression, NFPA 96 bare-metal exhaust cleaning, semi-annual inspections, and same-day rooftop fan repairs across Indianapolis & Central Indiana. Pass inspection guaranteed — or we make it right.',
                'Diseño e instalación llave en mano de campanas comerciales Tipo I y II, supresión Ansul UL-300, limpieza profunda NFPA 96, inspecciones semestrales y reparación urgente de extractores en Indianápolis y todo Indiana. Aprobación de inspección 100% garantizada.'
              )}
            </p>

            {/* Primary Conversion CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/hood-builder"
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#EC2637] px-7 font-heading text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-[#EC2637]/30 transition hover:bg-[#F28D35] hover:text-zinc-950"
              >
                <Wrench className="h-4 w-4" />
                <span>{t('Design Your Hood in 2D', 'Configurar Campana en 2D')}</span>
              </Link>

              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-white bg-white px-7 font-heading text-sm font-bold uppercase tracking-wider text-zinc-950 transition hover:border-[#EC2637] hover:bg-[#EC2637] hover:text-white"
              >
                <span>{t('Schedule Free Consultation', 'Agendar Cotización Gratis')}</span>
              </button>

              <Link
                to="/catalog"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 font-heading text-sm font-bold uppercase tracking-wider text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <ShoppingBag className="h-4 w-4 text-[#F28D35]" />
                <span>{t('Parts & Filters Store', 'Tienda de Filtros y Extintores')}</span>
              </Link>
            </div>

            {/* 4 Verified Compliance & Trust Badges */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  top: t('INSPECTION PASS', 'INSPECCIÓN OFICIAL'),
                  sub: t('100% Guaranteed', '100% Garantizada'),
                },
                {
                  top: 'UL-300 & NFPA 96',
                  sub: t('Code Compliant', 'Normativa Vigente'),
                },
                {
                  top: 'BBB A+ RATED',
                  sub: t('0 Complaints · Bonded', 'Acreditados · Asegurados'),
                },
                {
                  top: t('SAME-DAY RESCUE', 'RESCATE EL MISMO DÍA'),
                  sub: t('Emergency Fan Service', 'Motores y Extractores'),
                },
              ].map((b, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-3 backdrop-blur-xs"
                >
                  <div className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#F28D35]">
                    {b.top}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-white">{b.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* METRICS & PROOF STRIP ("OUR BLAZING HOT NUMBERS") */}
      <section className="border-b border-zinc-200 bg-zinc-950 py-10 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="border-l-2 border-[#EC2637] pl-4">
            <div className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
              {settings.statInstalls}
            </div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {t('Commercial Systems Installed', 'Sistemas Comerciales Instalados')}
            </div>
          </div>
          <div className="border-l-2 border-[#F28D35] pl-4">
            <div className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
              {settings.statReviews}
            </div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {t('Verified 5-Star Reviews', 'Reseñas de 5 Estrellas')}
            </div>
          </div>
          <div className="border-l-2 border-emerald-400 pl-4">
            <div className="font-heading text-3xl font-extrabold text-emerald-400 sm:text-4xl">
              {settings.statFailedInspections}
            </div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {t('Failed Final Fire Inspections', 'Inspecciones Finales Fallidas')}
            </div>
          </div>
          <div className="border-l-2 border-cyan-400 pl-4">
            <div className="font-heading text-3xl font-extrabold text-white sm:text-4xl">10+ Yrs</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {t('Serving Indianapolis & Indiana', 'Sirviendo a Indianápolis e Indiana')}
            </div>
          </div>
        </div>
      </section>

      {/* ALL 6 CORE TURN-KEY DIVISIONS (Readable, high-converting showcase cards) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#EC2637]">
                {t('ONE LOCAL TURN-KEY CONTRACTOR', 'UN SOLO CONTRATISTA LLAVE EN MANO')}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                {t(
                  'Complete Commercial Kitchen Ventilation & Fire Safety',
                  'Ventilación Comercial y Protección Contra Incendios Integral'
                )}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#EC2637] hover:text-zinc-900"
            >
              <span>{t('View Detailed Service Specs', 'Ver Especificaciones Completas')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((srv) => (
              <article
                key={srv.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                  <img
                    src={srv.image}
                    alt={srv.titleEn}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0C0C0E]/90 px-3 py-1 font-mono-code text-[10.5px] font-bold text-[#F28D35]">
                    {srv.complianceBadge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-zinc-900">
                      {t(srv.titleEn, srv.titleEs)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {t(srv.descriptionEn, srv.descriptionEs)}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs font-medium text-zinc-700">
                      {(t('en', 'es') === 'es' ? srv.highlightsEs : srv.highlightsEn).map(
                        (h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EC2637]" />
                            <span>{h}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                    <button
                      type="button"
                      onClick={() => openQuoteModal(srv.titleEn)}
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-[#EC2637] transition hover:text-zinc-950"
                    >
                      <span>{t('Request Estimate', 'Cotizar Servicio')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-zinc-500 hover:text-zinc-900"
                    >
                      {t('Details', 'Detalles')}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 2D HOOD BUILDER CALLOUT BANNER */}
      <section className="bg-[#0C0C0E] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EC2637]/20 px-3.5 py-1 font-mono-code text-xs font-bold uppercase tracking-wider text-[#ff9ea6]">
              <Wrench className="h-3.5 w-3.5 text-[#EC2637]" />
              <span>{t('NEW INTERACTIVE ENGINEERING TOOL', 'HERRAMIENTA INTERACTIVA DE INGENIERÍA')}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t(
                'Planning a New Kitchen Buildout or Food Truck? Configure Your Hood & CFM in 60 Seconds.',
                '¿Construyendo un Restaurante o Food Truck? Configure su Campana y CFM en 60 Segundos.'
              )}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              {t(
                'Select Wall Canopy, Island, Low-Ceiling Proximity, or Mobile Food Truck styles from 4 ft to 24+ ft. Check your cooking appliances to see live exhaust CFM, Make-Up Air sizing, SS baffle filter count, and integrated Ansul UL-300 fire suppression.',
                'Elija campana de pared, isla, techo bajo o food truck desde 4 hasta 24+ pies. Marque sus equipos de cocción para calcular CFM de extracción, inyección de aire, filtros baffle y supresión Ansul UL-300.'
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/hood-builder"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#EC2637] px-7 font-heading text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#EC2637]/30 transition hover:bg-[#F28D35] hover:text-zinc-950"
              >
                <span>{t('Launch 2D Hood Configurator →', 'Abrir Configurador Visual 2D →')}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-xs">
              <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#F28D35]">
                {t('BUILT FOR EVERY INDIANA KITCHEN VERTICAL', 'PARA TODO TIPO DE COCINA EN INDIANA')}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-semibold">
                {[
                  t('Full-Service Restaurants', 'Restaurantes y Bares'),
                  t('National QSR Franchises', 'Franquicias QSR'),
                  t('Food Trucks & Trailers', 'Food Trucks y Remolques'),
                  t('Ghost Kitchens & Commissaries', 'Ghost Kitchens'),
                  t('Schools & Universities', 'Escuelas y Universidades'),
                  t('Hospitals & Senior Living', 'Hospitales y Clínicas'),
                ].map((v, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-zinc-100"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATED PARTS & SAFETY EQUIPMENT SPOTLIGHT (Replaces Broken Shop!) */}
      <section className="bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#EC2637]">
                {t('IN-STOCK INDIANAPOLIS WAREHOUSE', 'INVENTARIO EN BODEGA INDIANÁPOLIS')}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                {t(
                  'Replacement Baffle Filters, Class K Extinguishers & NFPA 96 Parts',
                  'Filtros Baffle UL, Extintores Clase K y Repuestos NFPA 96'
                )}
              </h2>
            </div>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#EC2637] hover:text-zinc-900"
            >
              <span>{t('Browse All Equipment & Parts', 'Ver Catálogo Completo')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCatalog.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-zinc-100">
                    <img
                      src={item.image}
                      alt={item.nameEn}
                      className="h-full w-full object-cover"
                    />
                    {item.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#0C0C0E] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[#F28D35]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="font-mono-code text-[10.5px] text-zinc-500">{item.sku}</span>
                    <h3 className="mt-1 font-heading text-base font-bold leading-snug text-zinc-900">
                      {t(item.nameEn, item.nameEs)}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-zinc-600">
                      {t(item.specsEn, item.specsEs)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-3">
                  <div>
                    <span className="font-heading text-lg font-extrabold text-zinc-900">
                      ${item.price.toLocaleString()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(item.id, 1)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#0C0C0E] px-3.5 font-heading text-xs font-bold text-white transition hover:bg-[#EC2637]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>{t('Add to Order', 'Agregar')}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CENTRAL INDIANA PROJECT PORTFOLIO */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#EC2637]">
                {t('PROVEN ACROSS CENTRAL INDIANA', 'CASOS REALES EN CENTRAL INDIANA')}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                {t('Recent Commercial Kitchen Installations & Rescues', 'Instalaciones y Servicios Recientes')}
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#EC2637] hover:text-zinc-900"
            >
              <span>{t('Explore All Case Studies', 'Ver Todos los Proyectos')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((prj) => (
              <article
                key={prj.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs"
              >
                <div className="relative aspect-[16/10] bg-zinc-900">
                  <img
                    src={prj.photos[0]}
                    alt={prj.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#EC2637] px-3 py-1 font-mono-code text-[10.5px] font-bold text-white">
                    {prj.vertical}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
                    <MapPin className="h-3.5 w-3.5 text-[#EC2637]" />
                    <span>{prj.city}</span>
                  </div>
                  <h3 className="mt-1 font-heading text-lg font-bold text-zinc-900">{prj.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    {t(prj.summaryEn, prj.summaryEs)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-zinc-100 pt-3 font-mono-code text-[11px]">
                    <span className="rounded-md bg-zinc-100 px-2.5 py-1 font-semibold text-zinc-800">
                      {prj.cfmRating}
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800">
                      {prj.turnaround}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REAL 5-STAR CUSTOMER REVIEWS */}
      <section className="border-y border-zinc-200 bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#EC2637]">
              {t('121 FIVE-STAR GOOGLE & BBB REVIEWS', '121 RESEÑAS DE 5 ESTRELLAS EN GOOGLE Y BBB')}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-zinc-900 sm:text-4xl">
              {t(
                'Why Indiana Restaurant Owners Trust Indy Hoods',
                'Por Qué los Restaurantes de Indiana Confían en Indy Hoods'
              )}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {visibleReviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#F28D35]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-[#F28D35]" />
                      ))}
                    </div>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-zinc-700">
                      {rev.serviceTag}
                    </span>
                  </div>
                  <p className="mt-4 text-sm italic leading-relaxed text-zinc-700">
                    &ldquo;{t(rev.quoteEn, rev.quoteEs)}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-zinc-100 pt-3.5">
                  <strong className="block font-heading text-sm font-bold text-zinc-900">
                    {rev.author}
                  </strong>
                  <span className="text-xs text-zinc-500">
                    {t(rev.businessTypeEn, rev.businessTypeEs)} · {rev.city}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST NFPA 96 & COST GUIDES */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#EC2637]">
                {t('INDIANA RESTAURANT COMPLIANCE GUIDES', 'GUÍAS DE CUMPLIMIENTO NFPA 96 EN INDIANA')}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-zinc-900">
                {t('Pricing, Fire Marshal Checklists & Hood Engineering', 'Costos, Inspecciones e Ingeniería de Campanas')}
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#EC2637] hover:text-zinc-900"
            >
              <span>{t('Read All Guides', 'Ver Todas las Guías')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latestBlogs.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[16/9] overflow-hidden bg-zinc-900">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="font-mono-code text-[11px] font-bold uppercase text-[#EC2637]">
                      {post.category}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-zinc-900 group-hover:text-[#EC2637]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-500">
                    <span>{post.publishedDate}</span>
                    <span className="font-semibold text-zinc-800">{post.readTime} →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   2. SERVICES PAGE (/services) — WORKING ANCHOR BAR + ZERO FADED ROWS
   ============================================================================ */
export function ServicesPage() {
  const { services, openQuoteModal, t } = useIndy();
  const visibleServices = services.filter((s) => s.visible);

  return (
    <div className="bg-white pb-20">
      <section className="relative overflow-hidden bg-[#0C0C0E] py-14 text-white sm:py-18">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              'url("https://indyhoods.com/wp-content/uploads/2023/07/Indy-Hoods-Bg-3.jpg")',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#F28D35]">
            {t('TURN-KEY COMMERCIAL VENTILATION & FIRE SAFETY', 'SOLUCIONES LLAVE EN MANO EN TODO INDIANA')}
          </span>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            {t(
              'Six Licensed Divisions Under One Accountable Indianapolis Team',
              'Seis Divisiones Certificadas Bajo un Solo Equipo en Indianápolis'
            )}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-zinc-300">
            {t(
              'From custom stainless canopy fabrication and Indiana state permits to UL-300 Ansul suppression, bare-metal NFPA 96 degreasing, and emergency fan repairs.',
              'Desde fabricación de campanas a medida y permisos estatales hasta sistemas Ansul UL-300, limpieza NFPA 96 hasta el metal y rescate urgente de extractores.'
            )}
          </p>
        </div>
      </section>

      {/* Working Quick-Jump Anchor Bar (Fixes current site's fake unclickable crimson bar!) */}
      <div className="sticky top-20 z-30 border-b border-zinc-200 bg-zinc-950 text-white">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
          {visibleServices.map((s) => (
            <a
              key={s.id}
              href={`#${s.slug}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(s.slug)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-heading text-xs font-bold text-zinc-200 transition hover:border-[#EC2637] hover:bg-[#EC2637] hover:text-white"
            >
              {t(s.titleEn, s.titleEs)}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {visibleServices.map((srv, index) => (
          <section
            key={srv.id}
            id={srv.slug}
            className="scroll-mt-36 grid items-center gap-8 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-xs lg:grid-cols-12 lg:p-10"
          >
            <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-900 aspect-[4/3]">
                <img src={srv.image} alt={srv.titleEn} className="h-full w-full object-cover" />
              </div>
            </div>

            <div className={`space-y-4 lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EC2637] px-3 py-1 font-mono-code text-[11px] font-bold text-white">
                  {srv.code}
                </span>
                <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 font-mono-code text-[11px] font-semibold text-zinc-800">
                  {srv.complianceBadge}
                </span>
              </div>

              <h2 className="font-heading text-2xl font-extrabold text-zinc-900 sm:text-3xl">
                {t(srv.titleEn, srv.titleEs)}
              </h2>
              <p className="font-heading text-sm font-bold text-[#EC2637]">
                {t(srv.subtitleEn, srv.subtitleEs)}
              </p>
              <p className="text-sm leading-relaxed text-zinc-700 sm:text-base">
                {t(srv.descriptionEn, srv.descriptionEs)}
              </p>

              <ul className="grid gap-2 pt-1 sm:grid-cols-1">
                {(t('en', 'es') === 'es' ? srv.highlightsEs : srv.highlightsEn).map((h, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EC2637]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => openQuoteModal(srv.titleEn)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#EC2637] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#EC2637]/25 transition hover:bg-[#0C0C0E]"
                >
                  <span>{t('Request Estimate for This Service', 'Cotizar Este Servicio')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                {srv.slug === 'custom-hoods' && (
                  <Link
                    to="/hood-builder"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-zinc-900 bg-white px-6 font-heading text-xs font-bold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
                  >
                    <Wrench className="h-4 w-4" />
                    <span>{t('Open 2D Hood Configurator', 'Abrir Configurador 2D')}</span>
                  </Link>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   3. INTEGRATED EQUIPMENT & PARTS CATALOG (/catalog & /shop)
   ============================================================================ */
export function CatalogPage() {
  const { catalog, cart, addToCart, setCartDrawerOpen, t } = useIndy();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: Array<'ALL' | CatalogItem['category']> = [
    'ALL',
    'Baffle Grease Filters',
    'Fire Extinguishers',
    'NFPA 96 Compliance Hardware',
    'Exhaust & Make-Up Air Parts',
    'Hood Packages',
  ];

  const filtered = catalog.filter((item) => {
    if (!item.visible) return false;
    const catMatch = selectedCategory === 'ALL' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const textMatch =
      !q ||
      item.nameEn.toLowerCase().includes(q) ||
      item.nameEs.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.specsEn.toLowerCase().includes(q);
    return catMatch && textMatch;
  });

  const totalCartItems = cart.reduce((acc, c) => acc + c.qty, 0);

  return (
    <div className="bg-zinc-50 pb-20">
      <section className="bg-[#0C0C0E] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#F28D35]">
                {t('COMMERCIAL KITCHEN PARTS & FIRE SAFETY STORE', 'CATÁLOGO DE REPUESTOS Y EQUIPO CONTRA INCENDIOS')}
              </span>
              <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-5xl">
                {t(
                  'UL Stainless Baffle Filters, Extinguishers & Exhaust Parts',
                  'Filtros Baffle UL, Extintores Clase K y Repuestos de Extracción'
                )}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
                {t(
                  'Build your parts request online in seconds for fast pickup at our Indianapolis warehouse (1367 Sadlier Circle S Dr), local delivery, or technician drop-off during your scheduled hood service.',
                  'Seleccione cantidades y envíe su pedido en 1 clic para recolección en nuestra bodega de Indianápolis, entrega a domicilio o instalación con su próxima visita técnica.'
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 rounded-full bg-[#EC2637] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#EC2637]/30 transition hover:bg-[#F28D35] hover:text-zinc-950"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                {t('View Parts Order List', 'Ver Mi Pedido')} ({totalCartItems})
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-[#0C0C0E] text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {cat === 'ALL' ? t('All Equipment', 'Todos') : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Search filters, Class K, SKU...', 'Buscar filtro, Clase K, SKU...')}
              className="min-h-[40px] w-full rounded-xl border border-zinc-300 bg-zinc-50 pl-9 pr-3 text-xs font-medium focus:border-[#EC2637] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-12 text-center">
            <Package className="mx-auto h-10 w-10 text-zinc-300" />
            <p className="mt-3 font-heading text-base font-bold text-zinc-900">
              {t('No matching parts found', 'No se encontraron equipos con ese filtro')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="mt-3 rounded-full bg-[#0C0C0E] px-5 py-2 text-xs font-bold text-white"
            >
              {t('Reset Filters', 'Ver Todo el Catálogo')}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-zinc-100">
                    <img
                      src={item.image}
                      alt={item.nameEn}
                      className="h-full w-full object-cover"
                    />
                    {item.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#0C0C0E] px-3 py-1 font-mono-code text-[10px] font-bold text-[#F28D35]">
                        {item.badge}
                      </span>
                    )}
                    <span
                      className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold ${
                        item.inStock
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-500 text-zinc-950'
                      }`}
                    >
                      {item.inStock ? t('In Stock · Indy', 'En Stock · Indy') : t('Built to Order', 'Sobre Pedido')}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between font-mono-code text-[10.5px] text-zinc-500">
                      <span>{item.sku}</span>
                      <span>{item.category}</span>
                    </div>
                    <h2 className="mt-1.5 font-heading text-base font-bold leading-snug text-zinc-900">
                      {t(item.nameEn, item.nameEs)}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                      {t(item.specsEn, item.specsEs)}
                    </p>
                  </div>
                </div>

                <div className="border-t border-zinc-100 bg-zinc-50/70 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-heading text-xl font-extrabold text-zinc-900">
                      ${item.price.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      {t(item.unitLabelEn, item.unitLabelEs)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(item.id, 1)}
                    className="mt-3 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[#0C0C0E] px-4 font-heading text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EC2637]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>{t('Add to Order Request', 'Agregar al Pedido')}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   4. PROJECTS PORTFOLIO (/projects) — CASE STUDIES + PHOTO LIGHTBOX
   ============================================================================ */
export function ProjectsPage() {
  const { projects, openQuoteModal, t } = useIndy();
  const [filter, setFilter] = useState<string>('ALL');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);

  const verticals: Array<'ALL' | ProjectCaseStudy['vertical']> = [
    'ALL',
    'Quick-Service Franchise',
    'Full-Service Restaurant',
    'Food Truck & Trailer',
    'Ghost Kitchen',
    'School & Healthcare',
  ];

  const visible = projects.filter(
    (p) => p.visible && (filter === 'ALL' || p.vertical === filter)
  );

  return (
    <div className="bg-zinc-50 pb-20">
      <section className="bg-[#0C0C0E] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#F28D35]">
            {t('650+ COMMERCIAL SYSTEMS INSTALLED · 0 FAILED INSPECTIONS', '650+ SISTEMAS INSTALADOS · 0 INSPECCIONES FALLIDAS')}
          </span>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-5xl">
            {t('Indiana Commercial Kitchen Portfolio & Case Studies', 'Portafolio de Proyectos en Indiana')}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-zinc-300">
            {t(
              'Explore real hood installations, UL-300 Ansul integrations, franchise exhaust maintenance, food truck packages, and same-day emergency fan rescues.',
              'Conozca instalaciones reales de campanas a medida, sistemas Ansul UL-300, mantenimiento a franquicias, food trucks y rescates de emergencia en 5 horas.'
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {verticals.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setFilter(v)}
              className={`rounded-full px-4 py-2 font-heading text-xs font-bold transition ${
                filter === v
                  ? 'bg-[#EC2637] text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
              }`}
            >
              {v === 'ALL' ? t('All Projects', 'Todos los Proyectos') : v}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((prj) => (
            <article
              key={prj.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:shadow-lg"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveProject(prj)}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-zinc-900 text-left"
                >
                  <img
                    src={prj.photos[0]}
                    alt={prj.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0C0C0E]/90 px-3 py-1 font-mono-code text-[10px] font-bold text-[#F28D35]">
                    {prj.vertical}
                  </span>
                </button>

                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
                    <MapPin className="h-3.5 w-3.5 text-[#EC2637]" />
                    <span>{prj.city}</span>
                  </div>
                  <h2 className="mt-1 font-heading text-xl font-bold text-zinc-900">{prj.name}</h2>
                  <p className="mt-1 font-mono-code text-xs font-semibold text-[#EC2637]">
                    {prj.hoodSpec}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {t(prj.summaryEn, prj.summaryEs)}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-zinc-100 bg-zinc-50/60 p-5">
                <div className="flex flex-wrap gap-2 font-mono-code text-[11px]">
                  <span className="rounded-md bg-white px-2.5 py-1 font-semibold text-zinc-800 border border-zinc-200">
                    {prj.cfmRating}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 border border-emerald-200">
                    {prj.turnaround}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveProject(prj)}
                    className="text-xs font-bold text-zinc-800 hover:text-[#EC2637]"
                  >
                    {t('View Photos', 'Ver Fotos')} ({prj.photos.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuoteModal(prj.hoodSpec)}
                    className="font-heading text-xs font-bold uppercase text-[#EC2637] hover:text-zinc-950"
                  >
                    {t('Quote Similar Setup →', 'Cotizar Similar →')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
          className="fixed inset-0 z-[9994] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <div>
                <span className="font-mono-code text-[11px] text-[#F28D35]">
                  {activeProject.vertical} · {activeProject.city}
                </span>
                <h3 className="font-heading text-lg font-bold">{activeProject.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 overflow-y-auto p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {activeProject.photos.map((ph, idx) => (
                  <img
                    key={idx}
                    src={ph}
                    alt={`${activeProject.name} ${idx + 1}`}
                    className="aspect-[4/3] w-full rounded-xl border border-zinc-200 object-cover"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-zinc-700">
                {t(activeProject.summaryEn, activeProject.summaryEs)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   5. ABOUT & LEADERSHIP PAGE (/about) — NANCY GUZMAN & CERTIFIED TEAM
   ============================================================================ */
export function AboutPage() {
  const { team, settings, openQuoteModal, t } = useIndy();
  const visibleTeam = [...team]
    .filter((m) => m.visible)
    .sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <div className="bg-white pb-20">
      <section className="relative overflow-hidden bg-[#0C0C0E] py-16 text-white sm:py-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-28"
          style={{
            backgroundImage:
              'url("https://indyhoods.com/wp-content/uploads/2025/12/About_Hero-scaled.jpg")',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E] via-[#0C0C0E]/90 to-[#0C0C0E]/65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#F28D35]">
            {t('LOCALLY OWNED IN INDIANAPOLIS · BBB A+ ACCREDITED', 'ORGULLOSAMENTE LOCALES EN INDIANÁPOLIS · BBB A+')}
          </span>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            {t(
              "Indy's Only True Turn-Key Kitchen Hood & Fire Suppression Partner",
              'El Único Aliado Realmente Llave en Mano de Campanas y Supresión en Indy'
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-200">
            {t(
              'At Indy Hoods, our oath is simple: we create a safe, code-compliant, fire-proof environment so members of our Indiana community can run their kitchens stress-free—with passing inspections 100% guaranteed.',
              'En Indy Hoods nuestro compromiso es claro: entregar cocinas seguras, certificadas y libres de estrés para los empresarios gastronómicos de Indiana, garantizando el pase de inspección al 100%.'
            )}
          </p>
        </div>
      </section>

      {/* Our Oath & Credentials */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#EC2637]">
              {t('OUR OATH & PASS-INSPECTION GUARANTEE', 'NUESTRA PROMESA Y GARANTÍA DE INSPECCIÓN')}
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-zinc-900">
              {t(
                'Over a Decade Protecting Restaurants, Food Trucks & Institutional Kitchens Across Indiana',
                'Más de una Década Protegiendo Restaurantes, Food Trucks e Instituciones en Indiana'
              )}
            </h2>
            <p className="text-base leading-relaxed text-zinc-700">
              {t(
                'Opening or operating a restaurant is stressful enough without chasing three different contractors for permits, ductwork, and fire suppression tags. Founded in Indianapolis and led by CEO Nancy Guzman, Indy Hoods brings custom engineering, installation, UL-300 Ansul suppression, NFPA 96 bare-metal cleaning, and emergency repairs together under one accountable roof.',
                'Abrir u operar un restaurante ya exige demasiado como para perseguir a tres contratistas distintos para permisos, ductos y etiquetas contra incendios. Fundada en Indianápolis y dirigida por Nancy Guzman, Indy Hoods integra ingeniería, instalación, supresión Ansul UL-300, limpieza NFPA 96 y reparaciones urgentes en un solo equipo responsable.'
              )}
            </p>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <Award className="h-6 w-6 text-[#EC2637]" />
                <strong className="mt-2 block font-heading text-base font-bold text-zinc-900">
                  BBB A+ Rating
                </strong>
                <span className="text-xs text-zinc-600">
                  {t('Accredited since 2020 with zero customer complaints.', 'Acreditados con cero quejas registradas.')}
                </span>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <ShieldCheck className="h-6 w-6 text-[#EC2637]" />
                <strong className="mt-2 block font-heading text-base font-bold text-zinc-900">
                  UL-300 &amp; NFPA 96
                </strong>
                <span className="text-xs text-zinc-600">
                  {t('Licensed, insured & bonded across Indiana.', 'Licenciados, asegurados y afianzados en Indiana.')}
                </span>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <Truck className="h-6 w-6 text-[#EC2637]" />
                <strong className="mt-2 block font-heading text-base font-bold text-zinc-900">
                  {t('Stocked Indy Fleet', 'Flota Propia en Indy')}
                </strong>
                <span className="text-xs text-zinc-600">
                  {t('Fast dispatch from 1367 Sadlier Circle S Dr.', 'Despacho rápido desde Sadlier Circle S Dr.')}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-zinc-200 shadow-lg">
              <img
                src="https://indyhoods.com/wp-content/uploads/2025/12/About_22.jpg"
                alt="Indy Hoods Service Fleet in Indianapolis"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Named Leadership & Certified Field Divisions */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#EC2637]">
              {t('LEADERSHIP & CERTIFIED FIELD CREWS', 'LIDERAZGO Y EQUIPOS TÉCNICOS CERTIFICADOS')}
            </span>
            <h2 className="mt-1 font-heading text-3xl font-extrabold text-zinc-900">
              {t('Meet the Team Behind Indy Hoods', 'Conozca al Equipo Detrás de Indy Hoods')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="rounded-full bg-[#EC2637] px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0C0C0E]"
          >
            {t('Partner With Our Team', 'Trabajar con Nuestro Equipo')}
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTeam.map((member) => (
            <article
              key={member.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs"
            >
              <div className="aspect-[4/4] overflow-hidden bg-zinc-900">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-heading text-lg font-bold text-zinc-900">{member.name}</h3>
                  <p className="text-xs font-bold text-[#EC2637]">
                    {t(member.roleEn, member.roleEs)}
                  </p>
                  <p className="mt-2 font-mono-code text-[10.5px] text-zinc-500">
                    {member.certifications}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600">
                    {t(member.bioEn, member.bioEs)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-center text-sm text-zinc-700">
          {t('Questions for our Indianapolis headquarters? Call ', '¿Preguntas para nuestra oficina en Indianápolis? Llame al ')}
          <strong className="text-zinc-950">{settings.phoneOffice}</strong> {t('or email ', 'o escriba a ')}
          <a href={`mailto:${settings.email}`} className="font-bold text-[#EC2637] underline">
            {settings.email}
          </a>
          .
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   6. BLOG & NFPA 96 RESOURCE GUIDES (/blog & /blog/:slug)
   ============================================================================ */
export function BlogPage() {
  const { blogs, t } = useIndy();
  const [catFilter, setCatFilter] = useState('ALL');

  const visibleBlogs = blogs.filter((b) => b.visible);
  const categories = ['ALL', ...Array.from(new Set(visibleBlogs.map((b) => b.category)))];
  const filtered = visibleBlogs.filter(
    (b) => catFilter === 'ALL' || b.category === catFilter
  );

  return (
    <div className="bg-zinc-50 pb-20">
      <section className="bg-[#0C0C0E] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#F28D35]">
            {t('CENTRAL INDIANA NFPA 96 & KITCHEN ENGINEERING JOURNAL', 'CENTRO DE RECURSOS NFPA 96 Y VENTILACIÓN COMERCIAL')}
          </span>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-5xl">
            {t(
              'Commercial Hood Pricing, Fire Inspection Checklists & Code Guides',
              'Guías de Costos, Inspecciones contra Incendios y Normativa en Indiana'
            )}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-zinc-300">
            {t(
              'Practical field insights written for restaurant owners, general contractors, and facility managers across Indianapolis, Carmel, Fishers, and Greenwood.',
              'Guías prácticas para dueños de restaurantes, contratistas generales y gerentes de cocina en Indianápolis y Central Indiana.'
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`rounded-full px-4 py-1.5 font-heading text-xs font-bold transition ${
                catFilter === cat
                  ? 'bg-[#0C0C0E] text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
              }`}
            >
              {cat === 'ALL' ? t('All Articles', 'Todos los Artículos') : cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between font-mono-code text-[11px]">
                    <span className="font-bold uppercase text-[#EC2637]">{post.category}</span>
                    <span className="text-zinc-500">{post.readTime}</span>
                  </div>
                  <h2 className="mt-2 font-heading text-xl font-bold leading-snug text-zinc-900 group-hover:text-[#EC2637]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{post.excerpt}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50/60 px-6 py-3.5 text-xs text-zinc-500">
                <span>{post.author}</span>
                <span>{post.publishedDate}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams();
  const { blogs, openQuoteModal, t } = useIndy();
  const post = blogs.find((b) => b.slug === slug) || blogs[0];

  if (!post) return null;

  return (
    <div className="bg-white pb-20">
      <div className="bg-[#0C0C0E] py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F28D35] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t('Back to All NFPA 96 & Cost Guides', 'Volver a Todas las Guías')}</span>
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3 font-mono-code text-xs text-zinc-400">
            <span className="rounded-full bg-[#EC2637] px-3 py-0.5 font-bold text-white">
              {post.category}
            </span>
            <span>{post.publishedDate}</span>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>{post.author}</span>
          </div>
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            {post.title}
          </h1>
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <article className="space-y-6 lg:col-span-8">
          <img
            src={post.coverImage}
            alt={post.title}
            className="aspect-[16/9] w-full rounded-2xl border border-zinc-200 object-cover"
          />
          <p className="text-base font-medium leading-relaxed text-zinc-700">{post.excerpt}</p>

          {post.sections.map((sec, idx) => (
            <div key={idx} className="space-y-3 pt-2">
              <h2 className="font-heading text-2xl font-bold text-zinc-900">{sec.heading}</h2>
              <p className="text-base leading-relaxed text-zinc-700">{sec.body}</p>
              {sec.bullets && (
                <ul className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-zinc-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EC2637]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </article>

        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
            <span className="font-mono-code text-xs font-bold uppercase text-[#EC2637]">
              {t('NEED TURN-KEY HELP IN INDIANA?', '¿NECESITA APOYO EN INDIANA?')}
            </span>
            <h3 className="font-heading text-xl font-bold text-zinc-900">
              {t(
                'Pass Your Fire Marshal Inspection on the First Visit',
                'Apruebe su Inspección a la Primera Visita'
              )}
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600">
              {t(
                'Configure a new hood system in 2D or book a semi-annual UL-300 suppression tag & NFPA 96 bare-metal cleaning.',
                'Configure su campana en 2D o agende hoy su inspección UL-300 y limpieza NFPA 96.'
              )}
            </p>
            <Link
              to="/hood-builder"
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#EC2637] px-4 font-heading text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0C0C0E]"
            >
              <Wrench className="h-3.5 w-3.5" />
              <span>{t('Open 2D Hood Builder', 'Configurador 2D')}</span>
            </Link>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="flex min-h-[42px] w-full items-center justify-center rounded-full border border-zinc-900 bg-white px-4 font-heading text-xs font-bold uppercase tracking-wider text-zinc-900 hover:bg-zinc-900 hover:text-white"
            >
              {t('Request Free Estimate', 'Solicitar Cotización')}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
   7. CONTACT & EMERGENCY DISPATCH PAGE (/contact-us)
   ============================================================================ */
export function ContactPage() {
  const { settings, services, addLead, t } = useIndy();
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Indianapolis, IN');
  const [service, setService] = useState('Turn-Key Hood & Fire Suppression Installation');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) return;
    addLead({
      kind: 'Service & Inspection Quote',
      fullName: fullName.trim(),
      businessName: businessName.trim() || 'Direct Contact Inquiry',
      phone: phone.trim(),
      email: email.trim(),
      city,
      timeline: 'Direct Contact Form',
      serviceOrSummary: service,
      technicalDetails: message.trim() || 'Submitted inquiry from /contact-us page.',
    });
    setSent(true);
    setFullName('');
    setBusinessName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-zinc-50 pb-20">
      <section className="bg-[#0C0C0E] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#F28D35]">
            {t('INDIANAPOLIS HEADQUARTERS & FIELD DISPATCH', 'OFICINA CENTRAL Y DESPACHO EN INDIANÁPOLIS')}
          </span>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-5xl">
            {t('Contact Indy Hoods — Estimates, Inspections & Emergency Service', 'Contacto, Cotizaciones y Servicio Urgente')}
          </h1>
        </div>
      </section>

      <div className="mx-auto mt-10 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Unified Phone & Location Cards (Resolves the 2-phone-number confusion!) */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="font-heading text-xl font-bold text-zinc-900">
              {t('Direct Indianapolis Lines', 'Líneas Directas en Indianápolis')}
            </h2>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <span className="font-mono-code text-[10.5px] font-bold uppercase text-[#EC2637]">
                {t('MAIN OFFICE & PROJECT ESTIMATING', 'OFICINA PRINCIPAL Y COTIZACIONES')}
              </span>
              <a
                href={`tel:${settings.phoneOffice.replace(/[^0-9]/g, '')}`}
                className="mt-1 flex items-center gap-2 font-heading text-xl font-extrabold text-zinc-900 hover:text-[#EC2637]"
              >
                <Phone className="h-5 w-5 text-[#EC2637]" />
                <span>{settings.phoneOffice}</span>
              </a>
              <p className="mt-1 text-xs text-zinc-600">
                {t(
                  'New hood installations, UL-300 inspections, permitting & warehouse parts pickup.',
                  'Instalaciones nuevas, inspecciones UL-300, permisos y recolección en bodega.'
                )}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
              <span className="font-mono-code text-[10.5px] font-bold uppercase text-emerald-800">
                {t('FIELD DISPATCH, WHATSAPP & EMERGENCY FAN LINE', 'DESPACHO TÉCNICO, WHATSAPP Y EMERGENCIAS')}
              </span>
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex items-center gap-2 font-heading text-xl font-extrabold text-emerald-950 hover:text-emerald-700"
              >
                <MessageCircle className="h-5 w-5 text-emerald-600" />
                <span>{settings.phoneDispatch}</span>
              </a>
              <p className="mt-1 text-xs text-emerald-900">
                {t(
                  'Send kitchen photos/blueprints via WhatsApp or request urgent exhaust fan assistance.',
                  'Envíe fotos o planos de su cocina por WhatsApp o solicite soporte técnico urgente.'
                )}
              </p>
            </div>

            <div className="space-y-2 pt-2 text-xs text-zinc-700">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EC2637]" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#EC2637]" />
                <span>{t(settings.hoursEn, settings.hoursEs)}</span>
              </div>
            </div>
          </div>

          {/* Real Interactive Google Map Embed (Replaces static PNG screenshot!) */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs">
            <iframe
              title="Indy Hoods Indianapolis Facility Map"
              src="https://www.google.com/maps?q=1367+Sadlier+Circle+South+Drive,+Indianapolis,+IN+46239&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Direct Quote Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-heading text-2xl font-extrabold text-zinc-900">
              {t('Send Us Your Project or Service Details', 'Envíenos los Detalles de su Cocina o Servicio')}
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              {t(
                'Every inquiry goes straight to our Indianapolis estimating desk—no middlemen or call centers.',
                'Cada mensaje llega directo a nuestro equipo en Indianápolis, sin intermediarios.'
              )}
            </p>

            {sent ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-2 font-heading text-lg font-bold text-emerald-950">
                  {t('Message Received by Indy Hoods!', '¡Mensaje Recibido por Indy Hoods!')}
                </h3>
                <p className="mt-1 text-xs text-emerald-900">
                  {t(
                    'We will contact you shortly. For immediate assistance call (317) 731-7170.',
                    'Nos comunicaremos muy pronto. Para atención inmediata llame al (317) 731-7170.'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 rounded-full bg-[#0C0C0E] px-5 py-2 text-xs font-bold text-white"
                >
                  {t('Send Another Message', 'Enviar Otro Mensaje')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                      {t('Full Name *', 'Nombre Completo *')}
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                      {t('Restaurant / Company *', 'Restaurante / Empresa *')}
                    </span>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                      {t('Phone *', 'Teléfono *')}
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                      {t('Email *', 'Correo *')}
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                      {t('Service Needed', 'Servicio Requerido')}
                    </span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm focus:border-[#EC2637] focus:outline-none"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.titleEn}>
                          {t(s.titleEn, s.titleEs)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                      {t('Indiana City', 'Ciudad en Indiana')}
                    </span>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block text-xs font-bold uppercase text-zinc-700">
                    {t('How Can We Help?', '¿Cómo Podemos Ayudarle?')}
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t(
                      'Tell us about your hood size, inspection deadline, cleaning schedule, or fan issue...',
                      'Cuéntenos sobre el tamaño de su campana, fecha de inspección, limpieza o reparación...'
                    )}
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 p-3.5 text-sm focus:border-[#EC2637] focus:bg-white focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#EC2637] px-7 font-heading text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#EC2637]/30 transition hover:bg-[#0C0C0E]"
                >
                  <span>{t('Submit Request to Indy Hoods', 'Enviar Solicitud a Indy Hoods')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   8. LEGAL PAGES (/privacy-policy & /terms-of-service) — FIXES BROKEN 404 LINKS
   ============================================================================ */
export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const { settings, t } = useIndy();
  const isPrivacy = type === 'privacy';

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#EC2637]">
        {settings.companyName}
      </span>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-zinc-900">
        {isPrivacy
          ? t('Privacy Policy', 'Política de Privacidad')
          : t('Terms of Service', 'Términos del Servicio')}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-700">
        {isPrivacy ? (
          <>
            <p>
              <strong>{settings.companyName}</strong> ({settings.address}) respects your privacy. Information submitted through our consultation forms, 2D Hood Configurator, or Parts &amp; Equipment Catalog—including your name, business name, phone number, email address, and project specifications—is used exclusively to prepare project estimates, schedule inspections or cleanings, fulfill equipment orders, and provide customer support.
            </p>
            <p>
              We never sell or rent customer contact data to third-party lead brokers. For questions regarding your records, contact us at{' '}
              <a href={`mailto:${settings.email}`} className="font-bold text-[#EC2637]">
                {settings.email}
              </a>{' '}
              or {settings.phoneOffice}.
            </p>
          </>
        ) : (
          <>
            <p>
              All online estimates generated by the <strong>{settings.companyName}</strong> 2D Hood Configurator or Parts &amp; Equipment Catalog represent preliminary engineering ranges based on standard single-story installations in Central Indiana. Final fixed project pricing is confirmed following site verification or architectural plan review.
            </p>
            <p>
              Our <strong>Pass Inspection Guarantee</strong> covers workmanship and code compliance for systems designed and installed turn-key by {settings.companyName} in accordance with approved state and municipal permits, UL-300, and NFPA 96 standards.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
