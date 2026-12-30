import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Flame,
  Gauge,
  Layers,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wind,
  Wrench,
} from 'lucide-react';
import { useIndy } from '../context/IndyContext';

type HoodDuty = 'type1' | 'type2';
type HoodStyle = 'wall' | 'island' | 'proximity' | 'foodtruck';

interface ApplianceOption {
  id: string;
  labelEn: string;
  labelEs: string;
  shortTag: string;
  cfmFactor: number;
  requiresType1: boolean;
}

const APPLIANCE_OPTIONS: ApplianceOption[] = [
  {
    id: 'fryer',
    labelEn: 'Deep Fat Fryers',
    labelEs: 'Freidoras Comerciales',
    shortTag: 'FRY',
    cfmFactor: 320,
    requiresType1: true,
  },
  {
    id: 'charbroiler',
    labelEn: 'Charbroiler / Open Flame Grill',
    labelEs: 'Parrilla Charbroiler / Flama Abierta',
    shortTag: 'GRILL',
    cfmFactor: 450,
    requiresType1: true,
  },
  {
    id: 'range',
    labelEn: '6-Burner Range / Stove',
    labelEs: 'Estufa Comercial 6 Quemadores',
    shortTag: 'RANGE',
    cfmFactor: 300,
    requiresType1: true,
  },
  {
    id: 'griddle',
    labelEn: 'Flat-Top Griddle / Plancha',
    labelEs: 'Plancha Comercial (Flat-Top)',
    shortTag: 'GRIDDLE',
    cfmFactor: 290,
    requiresType1: true,
  },
  {
    id: 'wok',
    labelEn: 'High-BTU Wok Station',
    labelEs: 'Estación Wok Alta Potencia',
    shortTag: 'WOK',
    cfmFactor: 420,
    requiresType1: true,
  },
  {
    id: 'oven',
    labelEn: 'Convection / Pizza Deck Oven',
    labelEs: 'Horno de Convección / Pizza',
    shortTag: 'OVEN',
    cfmFactor: 250,
    requiresType1: false,
  },
  {
    id: 'dish',
    labelEn: 'Commercial Dishwasher / Steam',
    labelEs: 'Lavavajillas / Vapor (Condensado)',
    shortTag: 'STEAM',
    cfmFactor: 210,
    requiresType1: false,
  },
];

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

export function HoodBuilderPage() {
  const { addLead, settings, t } = useIndy();

  const [hoodDuty, setHoodDuty] = useState<HoodDuty>('type1');
  const [hoodStyle, setHoodStyle] = useState<HoodStyle>('wall');
  const [lengthFt, setLengthFt] = useState<number>(10);
  const [depthIn, setDepthIn] = useState<number>(48);
  const [ceilingFt, setCeilingFt] = useState<number>(10);
  const [selectedAppliances, setSelectedAppliances] = useState<string[]>([
    'fryer',
    'charbroiler',
    'griddle',
  ]);
  const [includeAnsul, setIncludeAnsul] = useState<boolean>(true);
  const [includeExhaustFan, setIncludeExhaustFan] = useState<boolean>(true);
  const [includeMakeUpAir, setIncludeMakeUpAir] = useState<boolean>(true);
  const [includePermits, setIncludePermits] = useState<boolean>(true);

  // Lead Contact State
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Indianapolis, IN');
  const [timeline, setTimeline] = useState('Opening in 30–60 Days');
  const [notes, setNotes] = useState('');
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const toggleAppliance = (id: string) => {
    setSelectedAppliances((prev) => {
      const next = prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id];
      const hasGrease = next.some(
        (item) => APPLIANCE_OPTIONS.find((o) => o.id === item)?.requiresType1
      );
      if (hasGrease && hoodDuty === 'type2') {
        setHoodDuty('type1');
        setIncludeAnsul(true);
      }
      return next;
    });
  };

  // Live Engineering Calculations
  const engineering = useMemo(() => {
    const chosen = APPLIANCE_OPTIONS.filter((a) => selectedAppliances.includes(a.id));
    const maxFactor = chosen.length
      ? Math.max(...chosen.map((c) => c.cfmFactor))
      : hoodDuty === 'type1'
      ? 300
      : 200;
    const styleMultiplier =
      hoodStyle === 'island' ? 1.28 : hoodStyle === 'proximity' ? 0.84 : hoodStyle === 'foodtruck' ? 0.82 : 1;

    const exhaustCfm = Math.round((lengthFt * maxFactor * styleMultiplier) / 50) * 50;
    const makeUpCfm = includeMakeUpAir ? Math.round((exhaustCfm * 0.8) / 50) * 50 : 0;
    const filterCount = hoodDuty === 'type1' ? Math.max(2, Math.ceil((lengthFt * 12) / 20)) : 0;
    const ductCollars = lengthFt >= 14 ? 2 : 1;
    const nozzleCount = hoodDuty === 'type1' && includeAnsul ? Math.max(3, Math.ceil(lengthFt * 0.75)) : 0;

    // Realistic Indianapolis Turn-Key Ballpark Range
    const basePerFt = hoodDuty === 'type1' ? 780 : 540;
    const depthAdj = depthIn >= 54 ? 1.14 : depthIn <= 36 ? 0.9 : 1;
    let low = Math.round(lengthFt * basePerFt * depthAdj);
    if (hoodStyle === 'island') low += 1400;
    if (hoodDuty === 'type1' && includeAnsul) low += 2800 + lengthFt * 135;
    if (includeExhaustFan) low += 1950;
    if (includeMakeUpAir) low += 3100;
    if (includePermits) low += 1450;

    const high = Math.round(low * 1.24);

    return {
      exhaustCfm,
      makeUpCfm,
      filterCount,
      ductCollars,
      nozzleCount,
      lowEstimate: Math.round(low / 100) * 100,
      highEstimate: Math.round(high / 100) * 100,
      chosenAppliances: chosen,
    };
  }, [
    selectedAppliances,
    hoodDuty,
    hoodStyle,
    lengthFt,
    depthIn,
    includeAnsul,
    includeExhaustFan,
    includeMakeUpAir,
    includePermits,
  ]);

  const styleLabels: Record<HoodStyle, { en: string; es: string }> = {
    wall: { en: 'Wall Canopy Hood', es: 'Campana de Pared (Wall Canopy)' },
    island: { en: 'Island Canopy (360° Line)', es: 'Campana Tipo Isla Central' },
    proximity: { en: 'Low-Ceiling Backshelf / Proximity', es: 'Techo Bajo / Backshelf' },
    foodtruck: { en: 'Food Truck / Mobile Compact', es: 'Compacta para Food Truck' },
  };

  const handleRequestSpecQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) return;

    const styleName = styleLabels[hoodStyle].en;
    const dutyName = hoodDuty === 'type1' ? 'Type I Grease (UL-710)' : 'Type II Heat/Condensate';
    const lineupText =
      engineering.chosenAppliances.map((a) => a.labelEn).join(', ') || 'Standard Cooking Line';
    const summary = `${lengthFt} ft × ${depthIn}" ${dutyName} ${styleName}${
      hoodDuty === 'type1' && includeAnsul ? ' + UL-300 Ansul' : ''
    }`;

    const record = addLead({
      kind: 'Hood Configurator',
      fullName: fullName.trim(),
      businessName: businessName.trim() || 'Commercial Kitchen Buildout',
      phone: phone.trim(),
      email: email.trim(),
      city,
      timeline,
      serviceOrSummary: summary,
      technicalDetails: `Style: ${styleName} · Duty: ${dutyName} · Dimensions: ${lengthFt} ft L × ${depthIn}" D · Ceiling: ${ceilingFt} ft · Appliances: ${lineupText} · Airflow: ~${engineering.exhaustCfm.toLocaleString()} Exhaust CFM / ${engineering.makeUpCfm.toLocaleString()} MUA CFM · Filters: ${engineering.filterCount} SS Baffles · Ansul UL-300: ${
        hoodDuty === 'type1' && includeAnsul ? 'Yes' : 'No'
      } · Exhaust Fan: ${includeExhaustFan ? 'Yes' : 'No'} · Make-Up Air: ${
        includeMakeUpAir ? 'Yes' : 'No'
      } · Turn-Key Install & Permits: ${includePermits ? 'Yes' : 'Equipment Only'}${
        notes.trim() ? ` · Notes: ${notes.trim()}` : ''
      }`,
      estimatedValue: `$${engineering.lowEstimate.toLocaleString()} – $${engineering.highEstimate.toLocaleString()}`,
    });

    setSubmittedLeadId(record.id);
    setFullName('');
    setBusinessName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  // Visual SVG Blueprint Dimensions
  const hoodPxWidth = Math.min(540, Math.max(230, lengthFt * 24));
  const hoodStartX = (640 - hoodPxWidth) / 2;
  const canopyHeight = hoodStyle === 'proximity' || hoodStyle === 'foodtruck' ? 54 : 68;

  return (
    <div className="bg-zinc-50 pb-20">
      {/* STANDARDIZED DARK INDUSTRIAL HERO */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-[#0C0C0E] py-12 text-white sm:py-16">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://indyhoods.com/wp-content/uploads/2025/12/CustomHoods_1-scaled.jpg")',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E] via-[#0C0C0E]/92 to-[#0C0C0E]/75" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EC2637]/40 bg-[#EC2637]/15 px-3.5 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-[#ff9ea6]">
            <Wrench className="h-3.5 w-3.5 text-[#EC2637]" />
            <span>
              {t(
                'Interactive 2D Commercial Hood & CFM Configurator',
                'Configurador Visual 2D de Campanas Comerciales y CFM'
              )}
            </span>
          </div>

          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t(
              'Design Your Custom Kitchen Hood & Fire Suppression System Live',
              'Diseñe su Campana Comercial y Sistema Contra Incendios en Vivo'
            )}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-zinc-300 sm:text-lg">
            {t(
              'Configure your exact hood style, dimensions, cooking appliances, and UL-300 Ansul package below. Watch your live architectural schematic and CFM specs update in real time—then receive an engineered Indianapolis quote.',
              'Seleccione estilo, medidas exactas, equipos de cocción y sistema Ansul UL-300. Visualice el plano técnico y flujo CFM en tiempo real y reciba su cotización llave en mano en Indiana.'
            )}
          </p>
        </div>
      </section>

      {/* MAIN SPLIT WORKSPACE: CONTROLS LEFT + STICKY LIVE 2D SCHEMATIC RIGHT */}
      <div className="mx-auto mt-8 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* LEFT COLUMN: CONFIGURATION CONTROLS */}
        <div className="space-y-6 lg:col-span-6">
          {/* Step 1: Duty & Mounting Style */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#EC2637]">
                {t('Step 01 · Code Classification & Style', 'Paso 01 · Clasificación y Estilo')}
              </span>
              <Layers className="h-4 w-4 text-zinc-400" />
            </div>

            <h2 className="mt-1 font-heading text-lg font-bold text-zinc-900">
              {t('Select Hood Duty & Mounting Configuration', 'Tipo de Campana y Montaje')}
            </h2>

            {/* Type I vs Type II */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setHoodDuty('type1');
                  setIncludeAnsul(true);
                }}
                className={`rounded-xl border p-3.5 text-left transition ${
                  hoodDuty === 'type1'
                    ? 'border-[#EC2637] bg-[#EC2637]/5 ring-2 ring-[#EC2637]/20'
                    : 'border-zinc-200 bg-zinc-50 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold text-zinc-900">
                    {t('Type I — Grease & Smoke', 'Tipo I — Grasa y Humo')}
                  </span>
                  <span className="rounded-full bg-[#EC2637] px-2 py-0.5 font-mono-code text-[10px] font-bold text-white">
                    UL-710
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-600">
                  {t(
                    'For fryers, grills, ranges, griddles & woks. Includes SS baffle filters.',
                    'Para freidoras, parrillas, estufas y planchas. Con filtros baffle.'
                  )}
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setHoodDuty('type2');
                  setIncludeAnsul(false);
                  setSelectedAppliances(['oven', 'dish']);
                }}
                className={`rounded-xl border p-3.5 text-left transition ${
                  hoodDuty === 'type2'
                    ? 'border-[#0C0C0E] bg-zinc-900/5 ring-2 ring-zinc-900/15'
                    : 'border-zinc-200 bg-zinc-50 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold text-zinc-900">
                    {t('Type II — Heat & Steam', 'Tipo II — Calor y Vapor')}
                  </span>
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 font-mono-code text-[10px] font-bold text-white">
                    CONDENSATE
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-600">
                  {t(
                    'For dishmachines, steam tables & non-grease electric ovens.',
                    'Para lavavajillas comerciales, vapor y hornos sin grasa.'
                  )}
                </p>
              </button>
            </div>

            {/* 4 Mounting Styles */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {(['wall', 'island', 'proximity', 'foodtruck'] as HoodStyle[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setHoodStyle(st);
                    if (st === 'foodtruck' && lengthFt > 12) setLengthFt(8);
                    if (st === 'foodtruck') setDepthIn(36);
                  }}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                    hoodStyle === st
                      ? 'border-[#0C0C0E] bg-[#0C0C0E] text-white'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'
                  }`}
                >
                  <span>{t(styleLabels[st].en, styleLabels[st].es)}</span>
                  {hoodStyle === st && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F28D35]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Exact Dimensions */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#EC2637]">
                {t('Step 02 · Canopy Dimensions & Ceiling', 'Paso 02 · Dimensiones Exactas')}
              </span>
              <Ruler className="h-4 w-4 text-zinc-400" />
            </div>

            <div className="mt-3 space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="hoodLengthRange" className="font-heading text-sm font-bold text-zinc-900">
                    {t('Total Hood Length (Linear Feet)', 'Largo Total de la Campana (Pies)')}
                  </label>
                  <span className="rounded-lg bg-[#0C0C0E] px-3 py-1 font-mono-code text-sm font-bold text-[#F28D35]">
                    {lengthFt} ft ({lengthFt * 12}&quot;)
                  </span>
                </div>
                <input
                  id="hoodLengthRange"
                  type="range"
                  min={4}
                  max={24}
                  step={1}
                  value={lengthFt}
                  onChange={(e) => setLengthFt(Number(e.target.value))}
                  className="mt-3 w-full accent-[#EC2637]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[6, 8, 10, 12, 14, 16, 20].map((ft) => (
                    <button
                      key={ft}
                      type="button"
                      onClick={() => setLengthFt(ft)}
                      className={`rounded-lg px-2.5 py-1 font-mono-code text-xs font-semibold transition ${
                        lengthFt === ft
                          ? 'bg-[#EC2637] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      {ft} ft
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                    {t('Front-to-Back Depth', 'Profundidad (Pulgadas)')}
                  </span>
                  <select
                    value={depthIn}
                    onChange={(e) => setDepthIn(Number(e.target.value))}
                    className="min-h-[42px] w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm font-semibold text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                  >
                    <option value={36}>36&quot; ({t('Compact / Food Truck', 'Compacta / Food Truck')})</option>
                    <option value={42}>42&quot; ({t('Light Line', 'Línea Ligera')})</option>
                    <option value={48}>48&quot; ({t('Standard Commercial', 'Estándar Comercial')})</option>
                    <option value={54}>54&quot; ({t('Deep Charbroiler / Wok', 'Parrilla Profunda')})</option>
                    <option value={60}>60&quot; ({t('Heavy Island / Dual', 'Isla / Uso Pesado')})</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700">
                    {t('Finished Ceiling Height', 'Altura de Techo')}
                  </span>
                  <select
                    value={ceilingFt}
                    onChange={(e) => setCeilingFt(Number(e.target.value))}
                    className="min-h-[42px] w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm font-semibold text-zinc-900 focus:border-[#EC2637] focus:outline-none"
                  >
                    <option value={8}>8 ft ({t('Low Clearance', 'Techo Bajo')})</option>
                    <option value={9}>9 ft</option>
                    <option value={10}>10 ft ({t('Standard', 'Estándar')})</option>
                    <option value={12}>12 ft</option>
                    <option value={14}>14+ ft ({t('High Bay', 'Doble Altura')})</option>
                  </select>
                </label>
              </div>
            </div>
          </div>

          {/* Step 3: Cooking Lineup & Fire / Fan Integration */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#EC2637]">
                {t('Step 03 · Cooking Lineup & UL-300 Package', 'Paso 03 · Equipos de Cocción y Supresión')}
              </span>
              <Flame className="h-4 w-4 text-[#EC2637]" />
            </div>

            <p className="mt-1 text-xs text-zinc-600">
              {t(
                'Check all appliances operating beneath this hood to size your recommended exhaust CFM and fire nozzles:',
                'Marque los equipos debajo de la campana para calcular el flujo CFM y boquillas contra incendio:'
              )}
            </p>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {APPLIANCE_OPTIONS.map((app) => {
                const active = selectedAppliances.includes(app.id);
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => toggleAppliance(app.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                      active
                        ? 'border-[#EC2637] bg-[#EC2637]/8 text-zinc-950'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-white'
                    }`}
                  >
                    <span>{t(app.labelEn, app.labelEs)}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                        active ? 'bg-[#EC2637] text-white' : 'bg-zinc-200 text-zinc-600'
                      }`}
                    >
                      {active ? 'ON' : '+'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Integrated Mechanical & Fire Options */}
            <div className="mt-5 space-y-2.5 border-t border-zinc-200 pt-4">
              <label className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <input
                  type="checkbox"
                  checked={hoodDuty === 'type1' && includeAnsul}
                  disabled={hoodDuty === 'type2'}
                  onChange={(e) => setIncludeAnsul(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#EC2637]"
                />
                <div className="text-xs">
                  <strong className="block text-zinc-900">
                    {t(
                      'Integrated UL-300 Ansul Wet-Chemical Fire Suppression System',
                      'Sistema Integrado Contra Incendios Ansul UL-300 (Agente Húmedo)'
                    )}
                  </strong>
                  <span className="text-zinc-600">
                    {t(
                      'Includes stainless tank cabinet, fusible-link detection line, manual pull station & appliance drop nozzles.',
                      'Incluye gabinete Ansul, línea de eslabones fusibles, estación manual y boquillas calibradas.'
                    )}
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <input
                  type="checkbox"
                  checked={includeExhaustFan}
                  onChange={(e) => setIncludeExhaustFan(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#EC2637]"
                />
                <div className="text-xs">
                  <strong className="block text-zinc-900">
                    {t(
                      'Upblast Rooftop Exhaust Fan + NFPA 96 Hinge Kit & Grease Box',
                      'Extractor de Techo Upblast + Kit de Bisagras NFPA 96 y Colector'
                    )}
                  </strong>
                  <span className="text-zinc-600">
                    {t(
                      'High-static UL-762 commercial grease extractor sized to your calculated CFM.',
                      'Extractor comercial UL-762 dimensionado exactamente a su caudal CFM.'
                    )}
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <input
                  type="checkbox"
                  checked={includeMakeUpAir}
                  onChange={(e) => setIncludeMakeUpAir(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#EC2637]"
                />
                <div className="text-xs">
                  <strong className="block text-zinc-900">
                    {t(
                      'Tempered Make-Up Air (MUA) Supply Fan Unit (~80% Replacement Air)',
                      'Unidad de Inyección de Aire Templado (Make-Up Air ~80% Balance)'
                    )}
                  </strong>
                  <span className="text-zinc-600">
                    {t(
                      'Prevents negative pressure, slamming doors, and Indiana winter cold drafts.',
                      'Evita presión negativa en el comedor y corrientes heladas en invierno.'
                    )}
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <input
                  type="checkbox"
                  checked={includePermits}
                  onChange={(e) => setIncludePermits(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#EC2637]"
                />
                <div className="text-xs">
                  <strong className="block text-zinc-900">
                    {t(
                      'Turn-Key Installation, Welded Ductwork & Indiana Permits (Pass Inspection Guaranteed)',
                      'Instalación Llave en Mano, Ductos Soldados y Permisos en Indiana (Garantía 100%)'
                    )}
                  </strong>
                </div>
              </label>
            </div>
          </div>

          {/* Step 4: Submit Configured Spec Sheet for Exact Quote */}
          <div className="rounded-2xl border-2 border-[#0C0C0E] bg-white p-6 shadow-md">
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#EC2637]">
              {t('Step 04 · Lock In Your Official Indy Hoods Quote', 'Paso 04 · Recibir Cotización Oficial')}
            </span>
            <h2 className="mt-1 font-heading text-xl font-extrabold text-zinc-900">
              {t(
                'Send This Blueprint Specification to Our Indianapolis Engineers',
                'Enviar Especificación Técnica a Nuestros Ingenieros en Indianápolis'
              )}
            </h2>

            {submittedLeadId ? (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
                <div className="flex items-center gap-2 font-heading text-base font-bold text-emerald-800">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>
                    {t(
                      `Configuration ${submittedLeadId} Logged With Indy Hoods!`,
                      `¡Configuración ${submittedLeadId} Registrada con Éxito!`
                    )}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-emerald-900">
                  {t(
                    'Nancy and our Indianapolis estimating team have received your exact hood dimensions, appliance CFM calculation, and Ansul package specs. We will reach out shortly to confirm site measurements.',
                    'Nuestro equipo en Indianápolis recibió las medidas exactas, cálculo CFM y paquete Ansul de su campana. Le contactaremos pronto para validar detalles.'
                  )}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSubmittedLeadId(null)}
                    className="rounded-full bg-[#0C0C0E] px-4 py-2 text-xs font-bold text-white hover:bg-[#EC2637]"
                  >
                    {t('Configure Another Hood', 'Configurar Otra Campana')}
                  </button>
                  <Link
                    to="/catalog"
                    className="rounded-full border border-emerald-700 px-4 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                  >
                    {t('Browse Filters & Extinguishers →', 'Ver Filtros y Extintores →')}
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRequestSpecQuote} className="mt-4 space-y-3.5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t('Your Full Name *', 'Su Nombre Completo *')}
                    className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={t('Restaurant / Project Name *', 'Nombre del Restaurante / Proyecto *')}
                    className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('Direct Phone * (Required)', 'Teléfono Directo * (Obligatorio)')}
                    className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('Email Address *', 'Correo Electrónico *')}
                    className="min-h-[44px] w-full rounded-xl border border-zinc-300 px-3.5 text-sm focus:border-[#EC2637] focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm focus:border-[#EC2637] focus:outline-none"
                  >
                    {INDIANA_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm focus:border-[#EC2637] focus:outline-none"
                  >
                    <option value="Urgent / Immediate Install">
                      {t('Urgent / Immediate Install', 'Urgente / Instalación Inmediata')}
                    </option>
                    <option value="Opening in 30–60 Days">
                      {t('Opening in 30–60 Days', 'Apertura en 30–60 Días')}
                    </option>
                    <option value="Bidding / Preconstruction (60–90+ Days)">
                      {t('Preconstruction (60–90+ Days)', 'Planeación / Planos (60–90+ Días)')}
                    </option>
                  </select>
                </div>

                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t(
                    'Optional: Single-story or multi-story building, gas/propane, or specific GC deadlines...',
                    'Opcional: Edificio de 1 o varios pisos, gas natural/propano o notas adicionales...'
                  )}
                  className="w-full rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-sm focus:border-[#EC2637] focus:bg-white focus:outline-none"
                />

                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#EC2637] px-6 font-heading text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#EC2637]/30 transition hover:bg-[#0C0C0E]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {t(
                      'Request Engineered Quote for This Configuration',
                      'Solicitar Cotización Exacta de Esta Configuración'
                    )}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY LIVE 2D ARCHITECTURAL SCHEMATIC & CFM TELEMETRY */}
        <div className="lg:col-span-6">
          <div className="sticky top-24 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#0B111B] text-white shadow-2xl">
              {/* Schematic Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0C0C0E] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-cyan-300">
                    {t('LIVE 2D SYSTEM SCHEMATIC', 'ESQUEMA TÉCNICO 2D EN VIVO')}
                  </span>
                </div>
                <span className="font-mono-code text-[11px] text-zinc-400">
                  {lengthFt}&apos;-0&quot; W × {depthIn}&quot; D · {hoodDuty === 'type1' ? 'TYPE I UL-710' : 'TYPE II'}
                </span>
              </div>

              {/* Interactive SVG Elevation Blueprint */}
              <div className="indy-blueprint-grid p-4 sm:p-6">
                <svg
                  viewBox="0 0 640 340"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Live 2D Commercial Kitchen Hood Blueprint"
                >
                  {/* Rooftop Line */}
                  <line x1="28" y1="54" x2="612" y2="54" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />
                  <text x="34" y="46" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    ROOF DECK / {ceilingFt} FT CEILING
                  </text>

                  {/* Rooftop Upblast Exhaust Fan(s) */}
                  {includeExhaustFan && (
                    <g>
                      {Array.from({ length: engineering.ductCollars }).map((_, idx) => {
                        const collarX =
                          engineering.ductCollars === 1
                            ? 320
                            : hoodStartX + (hoodPxWidth / 3) * (idx === 0 ? 1 : 2);
                        return (
                          <g key={idx}>
                            {/* Curb + Fan Bowl */}
                            <rect
                              x={collarX - 24}
                              y="16"
                              width="48"
                              height="38"
                              rx="4"
                              fill="#1e293b"
                              stroke="#38bdf8"
                              strokeWidth="1.5"
                            />
                            <polygon
                              points={`${collarX - 30},18 ${collarX + 30},18 ${collarX + 22},36 ${collarX - 22},36`}
                              fill="#0f172a"
                              stroke="#7dd3fc"
                              strokeWidth="1.5"
                            />
                            {/* Welded Grease Duct Riser */}
                            <rect
                              x={collarX - 16}
                              y="54"
                              width="32"
                              height="56"
                              fill="rgba(56, 189, 248, 0.14)"
                              stroke="#38bdf8"
                              strokeWidth="1.5"
                            />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {/* Tempered Make-Up Air Supply Unit */}
                  {includeMakeUpAir && (
                    <g>
                      <rect
                        x={Math.min(545, hoodStartX + hoodPxWidth - 36)}
                        y="22"
                        width="54"
                        height="32"
                        rx="4"
                        fill="#172554"
                        stroke="#4ade80"
                        strokeWidth="1.4"
                      />
                      <text
                        x={Math.min(545, hoodStartX + hoodPxWidth - 36) + 27}
                        y="41"
                        textAnchor="middle"
                        fill="#86efac"
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        MUA
                      </text>
                    </g>
                  )}

                  {/* Dimension Callout Bar Above Hood */}
                  <line
                    x1={hoodStartX}
                    y1="96"
                    x2={hoodStartX + hoodPxWidth}
                    y2="96"
                    stroke="#f28d35"
                    strokeWidth="1.5"
                  />
                  <line x1={hoodStartX} y1="90" x2={hoodStartX} y2="102" stroke="#f28d35" strokeWidth="1.5" />
                  <line
                    x1={hoodStartX + hoodPxWidth}
                    y1="90"
                    x2={hoodStartX + hoodPxWidth}
                    y2="102"
                    stroke="#f28d35"
                    strokeWidth="1.5"
                  />
                  <rect x="255" y="84" width="130" height="20" rx="5" fill="#0B111B" stroke="#f28d35" strokeWidth="1" />
                  <text
                    x="320"
                    y="98"
                    textAnchor="middle"
                    fill="#fbbf24"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {lengthFt} FT × {depthIn}&quot;
                  </text>

                  {/* Main Stainless Canopy Body */}
                  <rect
                    x={hoodStartX}
                    y="110"
                    width={hoodPxWidth}
                    height={canopyHeight}
                    rx="4"
                    fill="#1e293b"
                    stroke="#e2e8f0"
                    strokeWidth="2.2"
                  />
                  {/* Canopy Bevel Highlight */}
                  <line
                    x1={hoodStartX + 6}
                    y1="120"
                    x2={hoodStartX + hoodPxWidth - 6}
                    y2="120"
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth="1.5"
                  />

                  {/* UL Stainless Baffle Filters Row (for Type I) */}
                  {hoodDuty === 'type1' && engineering.filterCount > 0 && (
                    <g>
                      {Array.from({ length: Math.min(12, engineering.filterCount) }).map((_, i, arr) => {
                        const pad = 16;
                        const usable = hoodPxWidth - pad * 2;
                        const fw = usable / arr.length - 4;
                        const fx = hoodStartX + pad + i * (fw + 4);
                        return (
                          <rect
                            key={i}
                            x={fx}
                            y={110 + canopyHeight - 24}
                            width={Math.max(10, fw)}
                            height="17"
                            rx="2"
                            fill="#334155"
                            stroke="#94a3b8"
                            strokeWidth="1"
                          />
                        );
                      })}
                    </g>
                  )}

                  {/* UL-300 Ansul Red Suppression Tank + Piping & Drop Nozzles */}
                  {hoodDuty === 'type1' && includeAnsul && (
                    <g>
                      {/* Red Ansul Wall Cabinet */}
                      <rect
                        x={Math.max(16, hoodStartX - 44)}
                        y="124"
                        width="32"
                        height="62"
                        rx="4"
                        fill="#EC2637"
                        stroke="#fecdd3"
                        strokeWidth="1.5"
                      />
                      <text
                        x={Math.max(16, hoodStartX - 44) + 16}
                        y="158"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="8.5"
                        fontWeight="bold"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        UL300
                      </text>
                      {/* Horizontal Fire Pipe & Appliance Drop Nozzles */}
                      <line
                        x1={Math.max(16, hoodStartX - 12)}
                        y1={110 + canopyHeight + 8}
                        x2={hoodStartX + hoodPxWidth - 14}
                        y2={110 + canopyHeight + 8}
                        stroke="#EC2637"
                        strokeWidth="2"
                      />
                      {Array.from({ length: Math.min(8, engineering.nozzleCount) }).map((_, idx, arr) => {
                        const nx =
                          hoodStartX + 28 + (idx * (hoodPxWidth - 56)) / Math.max(1, arr.length - 1);
                        return (
                          <g key={idx}>
                            <line
                              x1={nx}
                              y1={110 + canopyHeight + 8}
                              x2={nx}
                              y2={110 + canopyHeight + 22}
                              stroke="#EC2637"
                              strokeWidth="2"
                            />
                            <polygon
                              points={`${nx - 4},${110 + canopyHeight + 24} ${nx + 4},${
                                110 + canopyHeight + 24
                              } ${nx},${110 + canopyHeight + 18}`}
                              fill="#F28D35"
                            />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {/* Cooking Lineup Appliances Under the Canopy */}
                  <g>
                    {(engineering.chosenAppliances.length
                      ? engineering.chosenAppliances
                      : [{ id: 'line', shortTag: 'COOK LINE' }]
                    ).map((app, idx, arr) => {
                      const usable = hoodPxWidth - 20;
                      const aw = usable / arr.length - 6;
                      const ax = hoodStartX + 10 + idx * (aw + 6);
                      return (
                        <g key={app.id}>
                          <rect
                            x={ax}
                            y="244"
                            width={Math.max(26, aw)}
                            height="64"
                            rx="5"
                            fill="#111827"
                            stroke="#64748b"
                            strokeWidth="1.5"
                          />
                          <line
                            x1={ax + 4}
                            y1="254"
                            x2={ax + Math.max(26, aw) - 4}
                            y2="254"
                            stroke={hoodDuty === 'type1' ? '#F28D35' : '#38bdf8'}
                            strokeWidth="2.5"
                          />
                          <text
                            x={ax + Math.max(26, aw) / 2}
                            y="282"
                            textAnchor="middle"
                            fill="#e2e8f0"
                            fontSize="9.5"
                            fontWeight="bold"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {app.shortTag}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  {/* Kitchen Floor Line */}
                  <line x1="28" y1="312" x2="612" y2="312" stroke="#475569" strokeWidth="2" />
                </svg>
              </div>

              {/* Calculated Engineering Telemetry Bar */}
              <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
                <div className="bg-[#0C0C0E] p-3.5">
                  <div className="flex items-center gap-1.5 font-mono-code text-[10px] uppercase text-zinc-400">
                    <Wind className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{t('Exhaust CFM', 'Extracción CFM')}</span>
                  </div>
                  <p className="mt-1 font-heading text-lg font-extrabold text-white">
                    ~{engineering.exhaustCfm.toLocaleString()}
                  </p>
                </div>

                <div className="bg-[#0C0C0E] p-3.5">
                  <div className="flex items-center gap-1.5 font-mono-code text-[10px] uppercase text-zinc-400">
                    <Gauge className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{t('Make-Up Air', 'Inyección MUA')}</span>
                  </div>
                  <p className="mt-1 font-heading text-lg font-extrabold text-emerald-400">
                    {includeMakeUpAir ? `~${engineering.makeUpCfm.toLocaleString()}` : '—'}
                  </p>
                </div>

                <div className="bg-[#0C0C0E] p-3.5">
                  <div className="font-mono-code text-[10px] uppercase text-zinc-400">
                    {t('SS Baffle Filters', 'Filtros Baffle UL')}
                  </div>
                  <p className="mt-1 font-heading text-lg font-extrabold text-white">
                    {hoodDuty === 'type1' ? `${engineering.filterCount} pcs` : 'Condensate'}
                  </p>
                </div>

                <div className="bg-[#0C0C0E] p-3.5">
                  <div className="font-mono-code text-[10px] uppercase text-zinc-400">
                    {t('UL-300 Nozzles', 'Boquillas Ansul')}
                  </div>
                  <p className="mt-1 font-heading text-lg font-extrabold text-[#F28D35]">
                    {hoodDuty === 'type1' && includeAnsul ? `${engineering.nozzleCount} drops` : 'None'}
                  </p>
                </div>
              </div>

              {/* Ballpark Estimate Range & Pass-Inspection Guarantee Banner */}
              <div className="border-t border-white/10 bg-gradient-to-r from-[#141418] to-[#1d1215] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono-code text-[10.5px] uppercase tracking-wider text-[#F28D35]">
                      {t('ESTIMATED CENTRAL INDIANA RANGE', 'RANGO ESTIMADO EN CENTRAL INDIANA')}
                    </span>
                    <div className="mt-0.5 font-heading text-2xl font-extrabold text-white">
                      ${engineering.lowEstimate.toLocaleString()} – ${engineering.highEstimate.toLocaleString()}
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-zinc-400">
                      {t(
                        'Ballpark guide based on standard single-story duct runs. Final fixed quote confirmed after site/plan review.',
                        'Guía preliminar para edificio de 1 nivel. Precio cerrado confirmado tras revisar planos o visita.'
                      )}
                    </p>
                  </div>
                  <a
                    href={`tel:${settings.phoneOffice.replace(/[^0-9]/g, '')}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 font-heading text-xs font-bold text-white transition hover:bg-[#EC2637]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#F28D35]" />
                    <span>{settings.phoneOffice}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Trust Card Below Schematic */}
            <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#EC2637]" />
              <div className="text-xs leading-relaxed text-zinc-600">
                <strong className="block text-sm font-bold text-zinc-900">
                  {t(
                    '100% Pass Inspection Guarantee Across All 92 Indiana Counties',
                    'Garantía 100% de Aprobar Inspección en Todo Indiana'
                  )}
                </strong>
                {t(
                  'Every custom hood package installed by Indy Hoods includes mechanical code verification, UL-300 / NFPA 96 compliance, and direct coordination with your local Fire Marshal and Health Department.',
                  'Cada sistema instalado por Indy Hoods incluye verificación mecánica, cumplimiento UL-300 / NFPA 96 y respaldo directo ante el Fire Marshal y Departamento de Salud.'
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
