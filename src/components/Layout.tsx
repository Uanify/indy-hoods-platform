import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Flame,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { useIndy } from '../context/IndyContext';

const INDIANA_CITIES = [
  'Indianapolis, IN',
  'Carmel, IN',
  'Fishers, IN',
  'Noblesville, IN',
  'Greenwood, IN',
  'Avon / Plainfield, IN',
  'Bloomington / Lafayette, IN',
  'Other Indiana Location',
];

/* ============================================================================
   1. SERVICE & INSPECTION QUOTE MODAL (FIXED HEADER & FIXED FOOTER)
   ============================================================================ */
function ServiceQuoteModal() {
  const {
    quoteModalOpen,
    quotePreselectService,
    closeQuoteModal,
    services,
    addLead,
    t,
  } = useIndy();

  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);

  const [facilityType, setFacilityType] = useState('Full-Service Restaurant');
  const [serviceSelected, setServiceSelected] = useState('Turn-Key Hood & Fire Suppression Installation');
  const [city, setCity] = useState('Indianapolis, IN');
  const [timeline, setTimeline] = useState('Within 30 Days');
  const [notes, setNotes] = useState('');

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (quotePreselectService) {
      setServiceSelected(quotePreselectService);
    }
  }, [quotePreselectService]);

  useEffect(() => {
    if (quoteModalOpen) {
      setStep(1);
      setSubmitted(false);
    }
  }, [quoteModalOpen]);

  if (!quoteModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    if (!fullName.trim() || !phone.trim() || !email.trim()) return;
    addLead({
      kind: 'Service & Inspection Quote',
      fullName: fullName.trim(),
      businessName: businessName.trim() || facilityType,
      phone: phone.trim(),
      email: email.trim(),
      city,
      timeline,
      serviceOrSummary: serviceSelected,
      technicalDetails: `Facility: ${facilityType} · Service: ${serviceSelected} · Notes: ${
        notes.trim() || 'Requested project consultation / inspection scheduling.'
      }`,
    });
    setSubmitted(true);
    setFullName('');
    setBusinessName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuoteModal();
      }}
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-5"
    >
      <div className="indy-modal-animate flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-white shadow-2xl">
        {/* Fixed Header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-zinc-800 bg-[#0C0C0E] px-6 py-4 text-white">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#F28D35]">
              <Flame className="h-3.5 w-3.5 text-[#EC2637]" />
              <span>{t('Central Indiana Dispatch & Estimating', 'Estimaciones y Despacho Central Indiana')}</span>
            </div>
            <h2 className="font-heading text-lg font-bold tracking-tight text-white sm:text-xl">
              {submitted
                ? t('Request Received — We Will Call You Shortly', 'Solicitud Recibida — Le Contactaremos Pronto')
                : t('Request Free Consultation or Inspection', 'Solicitar Cotización o Inspección Certificada')}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeQuoteModal}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-zinc-200 transition hover:bg-[#EC2637] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        {submitted ? (
          <div className="space-y-4 overflow-y-auto p-6 text-center sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-zinc-900">
              {t('Pass Inspection Guaranteed — Our Team Is On It!', '¡Garantía de Aprobar Inspección — Nuestro Equipo Está Listo!')}
            </h3>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-600">
              {t(
                'Your inquiry has been logged directly with our Indianapolis estimating and dispatch desk. Need urgent same-day fan or fire-suppression assistance? Call (317) 731-7170 now.',
                'Su solicitud fue registrada directamente con nuestra mesa de despacho en Indianápolis. ¿Tiene una urgencia el día de hoy? Llame al (317) 731-7170.'
              )}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={closeQuoteModal}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0C0C0E] px-7 font-heading text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#EC2637]"
              >
                {t('Done', 'Cerrar')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="space-y-4 overflow-y-auto p-5 sm:p-6">
              {/* Step Indicator */}
              <div className="flex items-center gap-2 rounded-xl bg-zinc-100 p-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`flex-1 rounded-lg py-1.5 text-center transition ${
                    step === 1 ? 'bg-[#0C0C0E] text-white shadow-sm' : 'text-zinc-600'
                  }`}
                >
                  1. {t('Service & Kitchen Type', 'Servicio y Tipo de Cocina')}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`flex-1 rounded-lg py-1.5 text-center transition ${
                    step === 2 ? 'bg-[#0C0C0E] text-white shadow-sm' : 'text-zinc-600'
                  }`}
                >
                  2. {t('Contact & Location', 'Contacto y Ubicación')}
                </button>
              </div>

              {step === 1 ? (
                <>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                      {t('Service Needed *', 'Servicio Requerido *')}
                    </span>
                    <select
                      value={serviceSelected}
                      onChange={(e) => setServiceSelected(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm font-medium text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.titleEn}>
                          {t(s.titleEn, s.titleEs)}
                        </option>
                      ))}
                      <option value="Same-Day Emergency Exhaust Fan / Motor Repair">
                        {t('Same-Day Emergency Exhaust Fan / Motor Repair', 'Reparación Urgente el Mismo Día de Extractor / Motor')}
                      </option>
                    </select>
                  </label>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                        {t('Establishment Type', 'Tipo de Establecimiento')}
                      </span>
                      <select
                        value={facilityType}
                        onChange={(e) => setFacilityType(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                      >
                        <option value="Full-Service Restaurant">{t('Restaurant / Bar', 'Restaurante / Bar')}</option>
                        <option value="Quick-Service Franchise">{t('QSR / Franchise', 'Franquicia / Comida Rápida')}</option>
                        <option value="Food Truck / Mobile Trailer">{t('Food Truck / Trailer', 'Food Truck / Remolque')}</option>
                        <option value="Ghost Kitchen / Commissary">{t('Ghost Kitchen / Commissary', 'Ghost Kitchen / Comisariato')}</option>
                        <option value="School / Hospital / Institutional">{t('School / Healthcare / Church', 'Escuela / Hospital / Institución')}</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                        {t('Urgency / Timeline', 'Urgencia / Fecha Estimada')}
                      </span>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                      >
                        <option value="Emergency / Same-Day Needed">{t('Emergency / Same-Day', 'Emergencia / Hoy Mismo')}</option>
                        <option value="This Week (Inspection Due)">{t('This Week (Inspection Due)', 'Esta Semana (Inspección Próxima)')}</option>
                        <option value="Within 30 Days">{t('Within 30 Days', 'Próximos 30 Días')}</option>
                        <option value="New Buildout (1–3 Months)">{t('New Buildout (1–3 Months)', 'Proyecto Nuevo (1–3 Meses)')}</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                      {t('Project or Equipment Notes (Optional)', 'Detalles o Notas del Equipo (Opcional)')}
                    </span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t(
                        'e.g., 10 ft hood cleaning + semi-annual Ansul tag renewal, or noisy rooftop exhaust fan...',
                        'Ej. Limpieza de campana de 10 pies + etiqueta semestral Ansul, o extractor con vibración...'
                      )}
                      className="w-full rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-sm text-zinc-900 focus:border-[#EC2637] focus:bg-white focus:outline-none"
                    />
                  </label>
                </>
              ) : (
                <>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                        {t('Your Full Name *', 'Nombre Completo *')}
                      </span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Alex Morgan"
                        className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                        {t('Restaurant / Business Name *', 'Nombre del Restaurante / Negocio *')}
                      </span>
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g., Broad Ripple Grill"
                        className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                        {t('Direct Phone *', 'Teléfono Directo *')}
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(317) 555-0100"
                        className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                        {t('Email Address *', 'Correo Electrónico *')}
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="owner@restaurant.com"
                        className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                      {t('City / Service Area', 'Ciudad en Indiana')}
                    </span>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                    >
                      {INDIANA_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}
            </div>

            {/* Fixed Footer */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:px-6">
              {step === 2 ? (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[42px] rounded-full border border-zinc-300 bg-white px-5 text-xs font-bold uppercase tracking-wider text-zinc-700 hover:bg-zinc-100"
                >
                  {t('← Back', '← Atrás')}
                </button>
              ) : (
                <span className="text-xs font-medium text-zinc-500">
                  {t('BBB A+ · Pass Inspection Guaranteed', 'BBB A+ · Inspección Garantizada')}
                </span>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#EC2637] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#EC2637]/25 transition hover:bg-[#0C0C0E]"
              >
                <span>
                  {step === 1
                    ? t('Continue to Contact →', 'Continuar →')
                    : t('Submit Request', 'Enviar Solicitud')}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   2. PARTS & SAFETY EQUIPMENT ORDER REQUEST DRAWER
   ============================================================================ */
function PartsOrderDrawer() {
  const {
    cart,
    catalog,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    addLead,
    t,
  } = useIndy();

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Indianapolis, IN');
  const [fulfillment, setFulfillment] = useState('Local Delivery / Drop-off with Service');
  const [orderDone, setOrderDone] = useState(false);

  if (!cartDrawerOpen) return null;

  const detailedLines = cart
    .map((entry) => {
      const item = catalog.find((c) => c.id === entry.itemId);
      if (!item) return null;
      return { item, qty: entry.qty, lineTotal: item.price * entry.qty };
    })
    .filter(Boolean) as { item: (typeof catalog)[number]; qty: number; lineTotal: number }[];

  const subtotal = detailedLines.reduce((acc, l) => acc + l.lineTotal, 0);

  const handleCheckoutRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailedLines.length || !fullName.trim() || !phone.trim() || !email.trim()) return;
    const summary = detailedLines
      .map((l) => `${l.qty}× ${l.item.nameEn} ($${l.lineTotal.toLocaleString()})`)
      .join(' + ');
    const skuBreakdown = detailedLines
      .map((l) => `(${l.qty}) ${l.item.sku} - ${l.item.nameEn} @ $${l.item.price} = $${l.lineTotal}`)
      .join(' · ');

    addLead({
      kind: 'Parts Catalog Order',
      fullName: fullName.trim(),
      businessName: businessName.trim() || 'Commercial Kitchen Order',
      phone: phone.trim(),
      email: email.trim(),
      city,
      timeline: fulfillment,
      serviceOrSummary: summary,
      technicalDetails: `Fulfillment: ${fulfillment} · Items: ${skuBreakdown}`,
      estimatedValue: `$${subtotal.toLocaleString()}.00`,
    });

    clearCart();
    setOrderDone(true);
    setFullName('');
    setBusinessName('');
    setPhone('');
    setEmail('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setOrderDone(false);
          setCartDrawerOpen(false);
        }
      }}
      className="fixed inset-0 z-[9992] flex justify-end bg-black/70 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Fixed Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-zinc-800 bg-[#0C0C0E] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F28D35]" />
            <div>
              <h2 className="font-heading text-base font-bold uppercase tracking-wide">
                {t('Parts & Equipment Order List', 'Pedido de Repuestos y Equipos')}
              </h2>
              <p className="text-[11px] text-zinc-400">
                {t('Fast Indianapolis Pickup, Delivery, or Tech Drop-Off', 'Entrega en Indianápolis o recolección en bodega')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderDone(false);
              setCartDrawerOpen(false);
            }}
            aria-label="Close drawer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-zinc-200 hover:bg-[#EC2637]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderDone ? (
            <div className="space-y-4 py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-heading text-xl font-bold text-zinc-900">
                {t('Parts Order Request Sent!', '¡Solicitud de Pedido Enviada!')}
              </h3>
              <p className="text-sm text-zinc-600">
                {t(
                  'Our Indianapolis warehouse team has received your parts list and will confirm availability, delivery/pickup timing, and invoice details right away.',
                  'Nuestro almacén en Indianápolis recibió su lista de equipos y confirmará disponibilidad y entrega de inmediato.'
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderDone(false);
                  setCartDrawerOpen(false);
                }}
                className="min-h-[42px] rounded-full bg-[#0C0C0E] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white hover:bg-[#EC2637]"
              >
                {t('Close', 'Cerrar')}
              </button>
            </div>
          ) : detailedLines.length === 0 ? (
            <div className="space-y-4 py-14 text-center">
              <Package className="mx-auto h-11 w-11 text-zinc-300" />
              <p className="text-sm font-medium text-zinc-600">
                {t('Your parts request list is currently empty.', 'Su lista de repuestos está vacía.')}
              </p>
              <Link
                to="/catalog"
                onClick={() => setCartDrawerOpen(false)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#EC2637] px-5 font-heading text-xs font-bold uppercase tracking-wider text-white"
              >
                {t('Browse Filters, Extinguishers & Parts', 'Ver Filtros, Extintores y Repuestos')}
              </Link>
            </div>
          ) : (
            <form id="partsOrderForm" onSubmit={handleCheckoutRequest} className="space-y-5">
              <div className="space-y-2.5">
                {detailedLines.map(({ item, qty, lineTotal }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.nameEn}
                      className="h-12 w-12 shrink-0 rounded-lg border border-zinc-200 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-zinc-900">
                        {t(item.nameEn, item.nameEs)}
                      </p>
                      <p className="font-mono-code text-[11px] text-zinc-500">
                        ${item.price.toLocaleString()} × {qty} ={' '}
                        <strong className="text-zinc-900">${lineTotal.toLocaleString()}</strong>
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, qty - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center font-mono-code text-xs font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, qty + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="ml-1 flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-3">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-zinc-800">
                  {t('Delivery or Warehouse Pickup Details', 'Datos para Entrega o Recolección')}
                </p>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t('Contact Full Name *', 'Nombre Completo *')}
                  className="min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 text-xs focus:border-[#EC2637] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={t('Restaurant / Kitchen Name *', 'Nombre del Restaurante *')}
                  className="min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 text-xs focus:border-[#EC2637] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('Phone *', 'Teléfono *')}
                    className="min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 text-xs focus:border-[#EC2637] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('Email *', 'Correo *')}
                    className="min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 text-xs focus:border-[#EC2637] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="min-h-[40px] w-full rounded-lg border border-zinc-300 bg-white px-2.5 text-xs focus:border-[#EC2637] focus:outline-none"
                  >
                    {INDIANA_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <select
                    value={fulfillment}
                    onChange={(e) => setFulfillment(e.target.value)}
                    className="min-h-[40px] w-full rounded-lg border border-zinc-300 bg-white px-2.5 text-xs focus:border-[#EC2637] focus:outline-none"
                  >
                    <option value="Warehouse Pickup (1367 Sadlier Cir)">
                      {t('Indy Warehouse Pickup', 'Recoger en Bodega Indy')}
                    </option>
                    <option value="Local Delivery / Drop-off with Service">
                      {t('Local Delivery / Tech Drop-off', 'Entrega a Domicilio / Técnico')}
                    </option>
                  </select>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Fixed Footer */}
        {detailedLines.length > 0 && !orderDone && (
          <div className="shrink-0 border-t border-zinc-200 bg-zinc-50 p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-zinc-600">
                {t('Estimated Equipment Subtotal', 'Subtotal Estimado de Equipos')}
              </span>
              <span className="font-heading text-lg font-extrabold text-zinc-900">
                ${subtotal.toLocaleString()}.00
              </span>
            </div>
            <button
              type="submit"
              form="partsOrderForm"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#EC2637] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#EC2637]/25 transition hover:bg-[#0C0C0E]"
            >
              <span>{t('Submit Parts Order Request', 'Enviar Pedido de Equipos')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   3. PUBLIC SHELL + HEADER + FOOTER (HIDDEN ON STANDALONE /admin)
   ============================================================================ */
export function Layout() {
  const {
    lang,
    setLang,
    t,
    settings,
    services,
    cart,
    setCartDrawerOpen,
    openQuoteModal,
    toast,
  } = useIndy();

  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const totalCartItems = cart.reduce((acc, c) => acc + c.qty, 0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Dynamic Indianapolis SEO Title Fix (replaces broken "Indy Hoods |")
  useEffect(() => {
    const p = location.pathname;
    const map: Record<string, string> = {
      '/': 'Commercial Kitchen Hoods, UL-300 Fire Suppression & Hood Cleaning in Indianapolis | Indy Hoods',
      '/services': 'Turn-Key Commercial Hood Installation, Cleaning & Fire Suppression Services | Indy Hoods',
      '/hood-builder': 'Interactive 2D Commercial Kitchen Hood & CFM Configurator | Indy Hoods Indianapolis',
      '/catalog': 'Commercial Kitchen Baffle Filters, Class K Extinguishers & Exhaust Parts | Indy Hoods',
      '/shop': 'Commercial Kitchen Baffle Filters, Class K Extinguishers & Exhaust Parts | Indy Hoods',
      '/projects': 'Commercial Kitchen Hood & Fire Suppression Project Portfolio in Indiana | Indy Hoods',
      '/about': 'About Indy Hoods, LLC · Nancy Guzman & Certified NFPA 96 Technicians | BBB A+',
      '/blog': 'Indiana NFPA 96, Fire Marshal Inspection & Commercial Kitchen Hood Guides | Indy Hoods',
      '/contact-us': 'Contact Indy Hoods · Free Estimate & Same-Day Exhaust Fan Service | (317) 731-7170',
      '/admin': 'Indy Hoods Workspace · Content, Catalog & Quotes Control Center',
    };
    document.title = map[p] || 'Indy Hoods, LLC | Commercial Kitchen Hoods & Fire Suppression in Indianapolis, IN';
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/', label: t('Home', 'Inicio') },
    { to: '/services', label: t('Services', 'Servicios') },
    { to: '/hood-builder', label: t('2D Hood Builder', 'Diseñar Campana'), highlight: true },
    { to: '/catalog', label: t('Parts & Filters', 'Equipos y Filtros') },
    { to: '/projects', label: t('Projects', 'Proyectos') },
    { to: '/about', label: t('About & Team', 'Nosotros') },
    { to: '/blog', label: t('Guides', 'Guías NFPA') },
    { to: '/contact-us', label: t('Contact', 'Contacto') },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[9999] flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-[#0C0C0E] px-4 py-3 text-xs font-semibold text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {!isAdminRoute && (
        <>
          {/* TOP COMPLIANCE, DISPATCH & EN/ES BAR */}
          <div className="border-b border-white/10 bg-[#0C0C0E] text-xs text-zinc-300">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F28D35]" />
                  {t(
                    '100% Pass Inspection Guaranteed · UL-300 & NFPA 96 Certified · BBB A+',
                    'Garantía 100% Aprobar Inspección · Certificados UL-300 y NFPA 96 · BBB A+'
                  )}
                </span>
                <span className="hidden text-zinc-500 xl:inline">|</span>
                <span className="hidden items-center gap-1.5 text-[#F28D35] xl:inline-flex">
                  <Clock className="h-3.5 w-3.5" />
                  {t(settings.emergencyNoteEn, settings.emergencyNoteEs)}
                </span>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <a
                  href={`https://wa.me/${settings.whatsappNumber}?text=Hello%20Indy%20Hoods%2C%20I%20need%20a%20commercial%20kitchen%20hood%20or%20fire%20suppression%20quote.`}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden items-center gap-1.5 font-semibold text-emerald-400 transition hover:text-emerald-300 sm:inline-flex"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp: {settings.phoneDispatch}</span>
                </a>

                {/* Instant Bilingual EN / ES Switch */}
                <div
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 font-mono-code text-[11px]"
                  role="group"
                  aria-label="Language Switcher"
                >
                  <Globe className="ml-1.5 mr-1 h-3 w-3 text-zinc-400" />
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`rounded-full px-2 py-0.5 font-bold transition ${
                      lang === 'en' ? 'bg-[#EC2637] text-white' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('es')}
                    className={`rounded-full px-2 py-0.5 font-bold transition ${
                      lang === 'es' ? 'bg-[#EC2637] text-white' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    ES
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* STANDARDIZED STICKY CONVERSION HEADER */}
          <header className="sticky top-0 z-50 border-b border-zinc-200/90 bg-white/95 backdrop-blur-md shadow-xs">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Indy Hoods Home">
                <img
                  src={settings.logoColor}
                  alt={settings.companyName}
                  className="h-13 w-auto object-contain sm:h-14"
                />
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden items-center gap-1 xl:flex" aria-label="Main Navigation">
                {navItems.map((item) => {
                  const active =
                    item.to === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-heading text-[13.5px] font-bold tracking-wide transition ${
                        active
                          ? 'bg-[#0C0C0E] text-white'
                          : item.highlight
                          ? 'bg-[#EC2637]/10 text-[#EC2637] hover:bg-[#EC2637] hover:text-white'
                          : 'text-zinc-800 hover:bg-zinc-100'
                      }`}
                    >
                      {item.highlight && <Wrench className="h-3.5 w-3.5" />}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Right Action Cluster */}
              <div className="flex items-center gap-2 sm:gap-2.5">
                <a
                  href={`tel:${settings.phoneOffice.replace(/[^0-9]/g, '')}`}
                  className="hidden items-center gap-1.5 rounded-full border border-zinc-300 bg-zinc-50 px-3.5 py-2 font-heading text-xs font-bold text-zinc-900 transition hover:border-[#EC2637] hover:text-[#EC2637] md:inline-flex"
                >
                  <Phone className="h-3.5 w-3.5 text-[#EC2637]" />
                  <span>{settings.phoneOffice}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setCartDrawerOpen(true)}
                  aria-label="Open Parts Order List"
                  className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3 text-xs font-bold text-zinc-800 transition hover:border-[#0C0C0E]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#EC2637]" />
                  <span className="hidden sm:inline">{t('Parts', 'Pedido')}</span>
                  {totalCartItems > 0 && (
                    <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#EC2637] px-1.5 font-mono-code text-[10px] font-bold text-white">
                      {totalCartItems}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-[#EC2637] px-5 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#EC2637]/25 transition hover:bg-[#0C0C0E] sm:inline-flex"
                >
                  <span>{t('Get Free Quote', 'Cotizar Ahora')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label="Toggle Menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-300 bg-zinc-50 text-zinc-900 xl:hidden"
                >
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Mobile & Tablet Navigation Drawer */}
            {mobileMenuOpen && (
              <div className="border-t border-zinc-200 bg-white px-4 py-4 shadow-xl xl:hidden">
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 font-heading text-sm font-bold ${
                        location.pathname === item.to
                          ? 'bg-[#0C0C0E] text-white'
                          : 'bg-zinc-50 text-zinc-900 hover:bg-zinc-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-60" />
                    </Link>
                  ))}
                </div>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={`tel:${settings.phoneOffice.replace(/[^0-9]/g, '')}`}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white font-heading text-xs font-bold uppercase text-zinc-900"
                  >
                    <Phone className="h-4 w-4 text-[#EC2637]" />
                    <span>{settings.phoneOffice}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openQuoteModal();
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#EC2637] font-heading text-xs font-bold uppercase tracking-wider text-white"
                  >
                    <span>{t('Request Free Quote', 'Solicitar Cotización')}</span>
                  </button>
                </div>
              </div>
            )}
          </header>
        </>
      )}

      {/* MAIN PAGE VIEWPORT */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* STANDARDIZED INDUSTRIAL FOOTER */}
      {!isAdminRoute && (
        <>
          <footer className="border-t border-zinc-800 bg-[#0C0C0E] text-zinc-300">
            {/* Pre-Footer Conversion Band */}
            <div className="border-b border-white/10 bg-gradient-to-r from-[#141418] via-[#1b1215] to-[#141418]">
              <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
                <div>
                  <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#F28D35]">
                    {t(
                      'INDIANAPOLIS · CARMEL · FISHERS · GREENWOOD · STATEWIDE INDIANA',
                      'INDIANÁPOLIS · CARMEL · FISHERS · GREENWOOD · TODO INDIANA'
                    )}
                  </span>
                  <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                    {t(
                      'Pass Your Next Fire & Health Inspection Guaranteed.',
                      'Apruebe su Próxima Inspección de Incendios y Salud 100% Garantizado.'
                    )}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/hood-builder"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#EC2637] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[#EC2637]/30 transition hover:bg-[#F28D35] hover:text-zinc-950"
                  >
                    <Wrench className="h-4 w-4" />
                    <span>{t('Launch 2D Hood Builder', 'Abrir Configurador 2D')}</span>
                  </Link>
                  <a
                    href={`tel:${settings.phoneOffice.replace(/[^0-9]/g, '')}`}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 font-heading text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-zinc-950"
                  >
                    <Phone className="h-4 w-4 text-emerald-400" />
                    <span>{settings.phoneOffice}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 4-Column Footer Grid */}
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
              {/* Col 1: Brand & BBB Accreditation */}
              <div className="space-y-4 lg:col-span-4">
                <Link to="/" className="inline-flex items-center rounded-xl bg-white px-3.5 py-2">
                  <img
                    src={settings.logoColor}
                    alt={settings.companyName}
                    className="h-10 w-auto object-contain"
                  />
                </Link>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {t(
                    "Central Indiana's turn-key commercial kitchen ventilation and fire prevention partner. Custom Type I & II stainless hoods, UL-300 Ansul suppression, NFPA 96 bare-metal cleaning, semi-annual inspections, and replacement parts.",
                    'Aliado llave en mano en ventilación comercial y prevención de incendios en Indiana. Campanas Tipo I y II, sistemas Ansul UL-300, limpieza profunda NFPA 96, inspecciones semestrales y repuestos.'
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={settings.bbbUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#F28D35]"
                  >
                    <img
                      src="https://indyhoods.com/wp-content/uploads/2023/09/Indy-Hoods-BBB-icon.png"
                      alt="BBB Accredited A+"
                      className="h-6 w-auto brightness-0 invert"
                    />
                    <span>BBB A+ Accredited</span>
                  </a>
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-white"
                  >
                    Facebook ↗
                  </a>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-white"
                  >
                    Instagram ↗
                  </a>
                </div>
                <div className="pt-2">
                  <img
                    src="https://indyhoods.com/wp-content/uploads/2023/07/Indy-Hoods-Payment-Img.png"
                    alt="Accepted Payment Methods: Visa, Mastercard, Discover, Zelle, Cash App, Check"
                    className="h-7 w-auto rounded bg-white/95 px-2 py-1 object-contain"
                  />
                </div>
              </div>

              {/* Col 2: Core Divisions */}
              <div className="lg:col-span-3">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  {t('Turn-Key Services', 'Divisiones de Servicio')}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                  {services
                    .filter((s) => s.visible)
                    .map((s) => (
                      <li key={s.id}>
                        <Link to="/services" className="transition hover:text-white">
                          {t(s.titleEn, s.titleEs)}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Col 3: Quick Tools & Resources */}
              <div className="lg:col-span-2">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  {t('Tools & Company', 'Herramientas')}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                  <li>
                    <Link to="/hood-builder" className="font-semibold text-[#F28D35] hover:text-white">
                      {t('2D Hood Configurator', 'Configurador 2D')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/catalog" className="hover:text-white">
                      {t('Parts & Filters Catalog', 'Catálogo de Filtros y Extintores')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/projects" className="hover:text-white">
                      {t('Project Case Studies', 'Portafolio de Proyectos')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-white">
                      {t('About & Leadership', 'Nosotros y Equipo')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:text-white">
                      {t('NFPA 96 & Cost Guides', 'Guías NFPA 96 y Costos')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact-us" className="hover:text-white">
                      {t('Contact & Dispatch', 'Contacto y Despacho')}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 4: Indianapolis HQ & Dispatch */}
              <div className="lg:col-span-3">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  {t('Indianapolis Headquarters', 'Sede Central Indianápolis')}
                </h3>
                <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs">
                  <div>
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                      {t('FACILITY & WAREHOUSE', 'OFICINA Y BODEGA')}
                    </span>
                    <a
                      href="https://maps.google.com/?q=1367+Sadlier+Circle+South+Drive+Indianapolis+IN+46239"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 flex items-start gap-1.5 font-medium text-zinc-200 hover:text-[#F28D35]"
                    >
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EC2637]" />
                      <span>{settings.address}</span>
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-2.5">
                    <div>
                      <span className="font-mono-code text-[10px] uppercase text-zinc-400">
                        {t('OFFICE & QUOTES', 'OFICINA')}
                      </span>
                      <a
                        href={`tel:${settings.phoneOffice.replace(/[^0-9]/g, '')}`}
                        className="mt-0.5 block font-bold text-white hover:text-[#F28D35]"
                      >
                        {settings.phoneOffice}
                      </a>
                    </div>
                    <div>
                      <span className="font-mono-code text-[10px] uppercase text-zinc-400">
                        {t('FIELD / WHATSAPP', 'DESPACHO / WA')}
                      </span>
                      <a
                        href={`tel:${settings.phoneDispatch.replace(/[^0-9]/g, '')}`}
                        className="mt-0.5 block font-bold text-emerald-400 hover:text-emerald-300"
                      >
                        {settings.phoneDispatch}
                      </a>
                    </div>
                  </div>
                  <div className="border-t border-white/10 pt-2.5">
                    <span className="font-mono-code text-[10px] uppercase text-zinc-400">EMAIL</span>
                    <a href={`mailto:${settings.email}`} className="mt-0.5 block text-zinc-200 hover:text-white">
                      {settings.email}
                    </a>
                  </div>
                  <div className="border-t border-white/10 pt-2.5">
                    <span className="font-mono-code text-[10px] uppercase text-zinc-400">
                      {t('HOURS', 'HORARIO')}
                    </span>
                    <p className="mt-0.5 text-zinc-200">{t(settings.hoursEn, settings.hoursEs)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Legal & Staff Portal Bar */}
            <div className="border-t border-white/10 bg-[#08080a]">
              <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-zinc-400 sm:flex-row sm:px-6 lg:px-8">
                <p>
                  © {new Date().getFullYear()} {settings.companyName}. {t('All Rights Reserved.', 'Todos los derechos reservados.')}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link to="/privacy-policy" className="hover:text-white">
                    {t('Privacy Policy', 'Política de Privacidad')}
                  </Link>
                  <span>·</span>
                  <Link to="/terms-of-service" className="hover:text-white">
                    {t('Terms of Service', 'Términos del Servicio')}
                  </Link>
                  <span>·</span>
                  <Link to="/admin" className="inline-flex items-center gap-1 text-zinc-400 hover:text-white">
                    <span>{t('Staff Portal', 'Portal Interno')}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </footer>

          {/* Floating Mobile/Desktop Quick Actions (WhatsApp + Scroll Top — Zero overlapping with forms!) */}
          <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
            {showTopBtn && (
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Scroll to top"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-[#0C0C0E]/90 text-white shadow-lg transition hover:bg-[#EC2637]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            )}
            <a
              href={`https://wa.me/${settings.whatsappNumber}?text=Hello%20Indy%20Hoods%2C%20I%20would%20like%20a%20quote%20for%20my%20commercial%20kitchen.`}
              target="_blank"
              rel="noreferrer"
              title="WhatsApp Direct Dispatch"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 font-heading text-xs font-bold text-zinc-950 shadow-xl transition hover:scale-105"
            >
              <MessageCircle className="h-4 w-4 fill-zinc-950" />
              <span className="hidden sm:inline">{t('WhatsApp Dispatch', 'WhatsApp Directo')}</span>
            </a>
          </div>
        </>
      )}

      {/* Global Modals & Drawers */}
      <ServiceQuoteModal />
      <PartsOrderDrawer />
    </div>
  );
}
