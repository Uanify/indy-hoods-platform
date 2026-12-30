import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Flame,
  ImagePlus,
  Inbox,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Users,
  Wand2,
  Wrench,
  X,
} from 'lucide-react';
import { slugify, useIndy } from '../context/IndyContext';
import { compressImageToDataUrl } from '../lib/imageUtils';
import type {
  BlogPost,
  CatalogItem,
  CustomerReview,
  LeadKind,
  LeadRecord,
  LeadStatus,
  ProjectCaseStudy,
  ServiceDivision,
  TeamMember,
} from '../data/indyData';

type AdminTab = 'leads' | 'catalog' | 'blog' | 'projects' | 'team' | 'settings';

const BLOG_CATEGORIES = [
  'Custom Hoods & Pricing',
  'Fire Suppression & Inspections',
  'NFPA 96 Hood Cleaning',
  'Engineering & Codes',
  'Food Trucks & Ghost Kitchens',
  'Exhaust Fan Maintenance',
];

const LEAD_STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'Site Visit Scheduled',
  'Quoted',
  'Won',
];

export function AdminDashboard() {
  const {
    settings,
    updateSettings,
    services,
    saveService,
    toggleServiceVisibility,
    catalog,
    saveCatalogItem,
    toggleCatalogVisibility,
    deleteCatalogItem,
    projects,
    saveProject,
    toggleProjectVisibility,
    deleteProject,
    team,
    saveTeamMember,
    toggleTeamVisibility,
    reorderTeam,
    deleteTeamMember,
    reviews,
    saveReview,
    toggleReviewVisibility,
    deleteReview,
    blogs,
    saveBlogPost,
    toggleBlogVisibility,
    deleteBlogPost,
    generateAiBlogPost,
    leads,
    updateLeadStatus,
    deleteLead,
    resetAllData,
    notify,
  } = useIndy();

  const [activeTab, setActiveTab] = useState<AdminTab>('leads');

  // Filter & Search States
  const [leadFilter, setLeadFilter] = useState<'ALL' | LeadKind>('ALL');
  const [leadSearch, setLeadSearch] = useState('');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [blogSearch, setBlogSearch] = useState('');

  // AI Blog Generator State
  const [aiTopic, setAiTopic] = useState('');
  const [aiCategory, setAiCategory] = useState(BLOG_CATEGORIES[0]);
  const [aiTone, setAiTone] = useState('Practical & Code-Focused (For Restaurant Owners)');
  const [aiAuthor, setAiAuthor] = useState('Nancy Guzman · Founder & CEO');
  const [aiCover, setAiCover] = useState('');

  // Modals State
  const [inspectingLead, setInspectingLead] = useState<LeadRecord | null>(null);
  const [editingCatalog, setEditingCatalog] = useState<CatalogItem | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectCaseStudy | null>(null);
  const [editingService, setEditingService] = useState<ServiceDivision | null>(null);
  const [editingTeam, setEditingTeam] = useState<TeamMember | null>(null);
  const [editingReview, setEditingReview] = useState<CustomerReview | null>(null);

  // Unified Delete / Reset Confirmation State
  const [confirmAction, setConfirmAction] = useState<{
    kind: 'lead' | 'catalog' | 'blog' | 'project' | 'team' | 'review' | 'reset';
    id: string;
    label: string;
  } | null>(null);

  // Local editable settings form
  const [draftSettings, setDraftSettings] = useState(settings);

  const handleUploadPhoto = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onDone: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const webp = await compressImageToDataUrl(file);
      onDone(webp);
      notify('Image optimized & uploaded.');
    } catch {
      notify('Please select a valid image file (PNG, JPG, WebP).');
    } finally {
      e.target.value = '';
    }
  };

  const tabsMeta: { id: AdminTab; label: string; icon: React.ElementType; count?: number }[] = [
    { id: 'leads', label: 'Quotes & Orders', icon: Inbox, count: leads.length },
    { id: 'catalog', label: 'Parts Catalog', icon: ShoppingBag, count: catalog.length },
    { id: 'blog', label: 'SEO Blog Studio', icon: Wand2, count: blogs.length },
    { id: 'projects', label: 'Projects & Services', icon: Briefcase, count: projects.length },
    { id: 'team', label: 'Team & Reviews', icon: Users, count: team.length + reviews.length },
    { id: 'settings', label: 'Company Settings', icon: Settings },
  ];

  const currentTabMeta = tabsMeta.find((t) => t.id === activeTab)!;

  const filteredLeads = leads.filter((l) => {
    const kindOk = leadFilter === 'ALL' || l.kind === leadFilter;
    const q = leadSearch.trim().toLowerCase();
    const textOk =
      !q ||
      l.fullName.toLowerCase().includes(q) ||
      l.businessName.toLowerCase().includes(q) ||
      l.city.toLowerCase().includes(q) ||
      l.serviceOrSummary.toLowerCase().includes(q) ||
      l.id.toLowerCase().includes(q);
    return kindOk && textOk;
  });

  const filteredCatalog = catalog.filter((c) => {
    const q = catalogSearch.trim().toLowerCase();
    return (
      !q ||
      c.nameEn.toLowerCase().includes(q) ||
      c.sku.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  });

  const filteredBlogs = blogs.filter((b) => {
    const q = blogSearch.trim().toLowerCase();
    return (
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q)
    );
  });

  const statusBadgeColor = (st: LeadStatus) => {
    switch (st) {
      case 'New':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Contacted':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'Site Visit Scheduled':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      case 'Quoted':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Won':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5F7] text-[#172B4D] lg:flex-row">
      {/* ====================================================================
          LEFT DARK JIRA WORKSPACE RAIL (DESKTOP lg+)
          ==================================================================== */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-zinc-800 bg-[#0C0C0E] p-4 text-zinc-200 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <Link to="/" className="inline-flex items-center rounded-lg bg-white px-2.5 py-1.5">
              <img
                src={settings.logoColor}
                alt="Indy Hoods"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <span className="rounded-md bg-[#EC2637]/20 px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#ff9ea6]">
              ADMIN
            </span>
          </div>

          <nav className="space-y-1" aria-label="Admin Navigation">
            {tabsMeta.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-bold transition ${
                    active
                      ? 'bg-[#EC2637] text-white shadow-md shadow-[#EC2637]/25'
                      : 'text-zinc-300 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                  </span>
                  {tab.count !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] ${
                        active ? 'bg-black/25 text-white' : 'bg-white/10 text-zinc-300'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-4">
          <Link
            to="/"
            className="flex min-h-[38px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-bold text-white transition hover:bg-white hover:text-zinc-950"
          >
            <span>Return to Public Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>

      {/* ====================================================================
          RIGHT WORKSPACE SHELL + FIXED TOP UTILITY BAR
          ==================================================================== */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* MOBILE / TABLET STICKY TOPBAR */}
        <div className="sticky top-0 z-30 border-b border-zinc-800 bg-[#0C0C0E] px-4 py-3 text-white lg:hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#EC2637]" />
              <span className="font-heading text-sm font-bold">Indy Hoods Admin</span>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
          <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1">
            {tabsMeta.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                    active ? 'bg-[#EC2637] text-white' : 'bg-white/10 text-zinc-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP FIXED JIRA UTILITY BAR */}
        <header className="sticky top-0 z-30 hidden h-14 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-7 lg:flex">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-mono-code text-xs font-semibold text-zinc-400">
              Indy Hoods Workspace
            </span>
            <span className="text-zinc-300">/</span>
            <h1 className="font-heading text-base font-extrabold text-[#172B4D]">
              {currentTabMeta.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-mono-code text-[11px] font-semibold text-emerald-700 border border-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Auto-Save Active
            </span>
            <Link
              to="/hood-builder"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-bold text-zinc-700 hover:border-[#EC2637] hover:text-[#EC2637]"
            >
              <Wrench className="h-3.5 w-3.5" />
              <span>2D Hood Builder</span>
            </Link>
            <Link
              to="/catalog"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-bold text-zinc-700 hover:border-[#EC2637] hover:text-[#EC2637]"
            >
              <span>Preview Catalog</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </header>

        {/* WORKSPACE MAIN BODY */}
        <div className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-7">
          {/* ================================================================
              TAB 1: QUOTES, 2D HOOD CONFIGURATIONS & PARTS ORDERS INBOX
              ================================================================ */}
          {activeTab === 'leads' && (
            <div className="space-y-5">
              {/* Top KPI Summary Row */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-zinc-200 bg-white p-4">
                  <span className="font-mono-code text-[10.5px] font-bold uppercase text-zinc-400">
                    Total Inquiries
                  </span>
                  <div className="mt-1 font-heading text-2xl font-extrabold text-[#172B4D]">
                    {leads.length}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-4">
                  <span className="font-mono-code text-[10.5px] font-bold uppercase text-[#EC2637]">
                    2D Hood Specs
                  </span>
                  <div className="mt-1 font-heading text-2xl font-extrabold text-[#EC2637]">
                    {leads.filter((l) => l.kind === 'Hood Configurator').length}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-4">
                  <span className="font-mono-code text-[10.5px] font-bold uppercase text-amber-600">
                    Parts Orders
                  </span>
                  <div className="mt-1 font-heading text-2xl font-extrabold text-amber-700">
                    {leads.filter((l) => l.kind === 'Parts Catalog Order').length}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-4">
                  <span className="font-mono-code text-[10.5px] font-bold uppercase text-emerald-700">
                    New / Action Needed
                  </span>
                  <div className="mt-1 font-heading text-2xl font-extrabold text-emerald-700">
                    {leads.filter((l) => l.status === 'New').length}
                  </div>
                </div>
              </div>

              {/* Dense Jira Table Card */}
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
                <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 p-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        'ALL',
                        'Hood Configurator',
                        'Parts Catalog Order',
                        'Service & Inspection Quote',
                      ] as const
                    ).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setLeadFilter(k)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                          leadFilter === k
                            ? 'bg-[#172B4D] text-white'
                            : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                        }`}
                      >
                        {k === 'ALL' ? 'All Records' : k}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="text"
                      value={leadSearch}
                      onChange={(e) => setLeadSearch(e.target.value)}
                      placeholder="Filter client, city, ID..."
                      className="h-9 w-full rounded-lg border border-zinc-300 bg-zinc-50 pl-8 pr-3 text-xs focus:border-[#EC2637] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="indy-dense-scroll overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-[#FAFBFC] font-mono-code text-[10.5px] uppercase tracking-wider text-zinc-500">
                        <th className="px-4 py-2.5">ID / Date</th>
                        <th className="px-4 py-2.5">Source</th>
                        <th className="px-4 py-2.5">Client &amp; Business</th>
                        <th className="px-4 py-2.5">Summary &amp; Est. Value</th>
                        <th className="px-4 py-2.5">City</th>
                        <th className="px-4 py-2.5">Status</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-zinc-50/80">
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <strong className="block font-mono-code text-xs text-[#172B4D]">
                              {lead.id}
                            </strong>
                            <span className="text-[11px] text-zinc-500">{lead.createdAt}</span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <span
                              className={`inline-flex rounded-md px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                                lead.kind === 'Hood Configurator'
                                  ? 'bg-[#EC2637]/10 text-[#EC2637]'
                                  : lead.kind === 'Parts Catalog Order'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-zinc-100 text-zinc-800'
                              }`}
                            >
                              {lead.kind}
                            </span>
                          </td>
                          <td className="px-4 py-2.5">
                            <strong className="block text-xs text-[#172B4D]">
                              {lead.businessName}
                            </strong>
                            <span className="text-[11px] text-zinc-500">
                              {lead.fullName} · {lead.phone}
                            </span>
                          </td>
                          <td className="max-w-xs px-4 py-2.5">
                            <p className="truncate font-semibold text-[#172B4D]">
                              {lead.serviceOrSummary}
                            </p>
                            {lead.estimatedValue && (
                              <span className="font-mono-code text-[11px] font-bold text-emerald-700">
                                {lead.estimatedValue}
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                            {lead.city}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <select
                              value={lead.status}
                              onChange={(e) =>
                                updateLeadStatus(lead.id, e.target.value as LeadStatus)
                              }
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-bold focus:outline-none ${statusBadgeColor(
                                lead.status
                              )}`}
                            >
                              {LEAD_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setInspectingLead(lead)}
                                className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#172B4D] hover:border-[#EC2637] hover:text-[#EC2637]"
                              >
                                View Specs
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmAction({
                                    kind: 'lead',
                                    id: lead.id,
                                    label: `${lead.id} — ${lead.businessName}`,
                                  })
                                }
                                title="Delete Lead"
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 2: PARTS & SAFETY EQUIPMENT CATALOG MANAGER
              ================================================================ */}
          {activeTab === 'catalog' && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-heading text-lg font-extrabold text-[#172B4D]">
                    Equipment &amp; Replacement Parts Catalog
                  </h2>
                  <p className="text-xs text-zinc-500">
                    Replaces broken Shopify &amp; old /shop/ page. Manage filters, Class K extinguishers, hinge kits &amp; pricing.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="text"
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                      placeholder="Search SKU or part..."
                      className="h-9 rounded-lg border border-zinc-300 bg-zinc-50 pl-8 pr-3 text-xs focus:border-[#EC2637] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingCatalog({
                        id: `cat-${Date.now()}`,
                        sku: `IH-PRT-${Math.floor(100 + Math.random() * 900)}`,
                        nameEn: '',
                        nameEs: '',
                        category: 'Baffle Grease Filters',
                        price: 45,
                        unitLabelEn: 'per unit',
                        unitLabelEs: 'por unidad',
                        specsEn: '',
                        specsEs: '',
                        inStock: true,
                        visible: true,
                        badge: '',
                        image:
                          'https://indyhoods.com/wp-content/uploads/2025/12/Services_3-scaled.jpg',
                      })
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#EC2637] px-4 text-xs font-bold text-white shadow-xs hover:bg-[#0C0C0E]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Product</span>
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
                <div className="indy-dense-scroll overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-[#FAFBFC] font-mono-code text-[10.5px] uppercase tracking-wider text-zinc-500">
                        <th className="px-4 py-2.5">Product</th>
                        <th className="px-4 py-2.5">SKU</th>
                        <th className="px-4 py-2.5">Category</th>
                        <th className="px-4 py-2.5">Price</th>
                        <th className="px-4 py-2.5">Stock</th>
                        <th className="px-4 py-2.5">Visibility</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {filteredCatalog.map((item) => (
                        <tr key={item.id} className="hover:bg-zinc-50/80">
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt={item.nameEn}
                                className="h-10 w-12 shrink-0 rounded-md border border-zinc-200 object-cover"
                              />
                              <div>
                                <strong className="block text-xs text-[#172B4D]">
                                  {item.nameEn}
                                </strong>
                                {item.badge && (
                                  <span className="font-mono-code text-[10px] font-bold text-[#EC2637]">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 font-mono-code text-[11px] text-zinc-600">
                            {item.sku}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                            {item.category}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 font-mono-code font-bold text-[#172B4D]">
                            ${item.price.toLocaleString()}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold ${
                                item.inStock
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {item.inStock ? 'In Stock' : 'Built to Order'}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => toggleCatalogVisibility(item.id)}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                item.visible
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-zinc-100 text-zinc-500'
                              }`}
                            >
                              {item.visible ? (
                                <>
                                  <Eye className="h-3 w-3" /> Live
                                </>
                              ) : (
                                <>
                                  <EyeOff className="h-3 w-3" /> Hidden
                                </>
                              )}
                            </button>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setEditingCatalog({ ...item })}
                                title="Edit Product"
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-[#EC2637] hover:text-[#EC2637]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmAction({
                                    kind: 'catalog',
                                    id: item.id,
                                    label: `${item.sku} — ${item.nameEn}`,
                                  })
                                }
                                title="Delete Product"
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 3: CENTRAL INDIANA SEO BLOG STUDIO
              ================================================================ */}
          {activeTab === 'blog' && (
            <div className="grid gap-6 xl:grid-cols-12">
              {/* Left Column: 1-Click Local SEO Generator */}
              <div className="xl:col-span-5">
                <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EC2637]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EC2637]">
                      <Wand2 className="h-3.5 w-3.5" /> 1-Click Local SEO Writer
                    </span>
                    <span className="font-mono-code text-[11px] text-zinc-400">Central IN SEO</span>
                  </div>

                  <div>
                    <h2 className="font-heading text-lg font-extrabold text-[#172B4D]">
                      Generate &amp; Publish Indiana Compliance Guide
                    </h2>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      Enter a topic below to draft and publish structured NFPA 96 / Indianapolis restaurant articles in seconds.
                    </p>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                      Article Topic *
                    </span>
                    <textarea
                      rows={3}
                      value={aiTopic}
                      onChange={(e) => setAiTopic(e.target.value)}
                      placeholder="e.g., Food Truck Fire Suppression & Propane Solenoid Interlock Rules in Marion County, Indiana"
                      className="w-full rounded-xl border border-zinc-300 bg-[#FAFBFC] p-3 text-xs text-[#172B4D] focus:border-[#EC2637] focus:bg-white focus:outline-none"
                    />
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                        Category
                      </span>
                      <select
                        value={aiCategory}
                        onChange={(e) => setAiCategory(e.target.value)}
                        className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-xs font-semibold"
                      >
                        {BLOG_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                        Editorial Tone
                      </span>
                      <select
                        value={aiTone}
                        onChange={(e) => setAiTone(e.target.value)}
                        className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-xs font-semibold"
                      >
                        <option value="Practical & Code-Focused (For Restaurant Owners)">
                          Restaurant Owners
                        </option>
                        <option value="Technical & Permitting (For General Contractors)">
                          General Contractors
                        </option>
                        <option value="Cost & ROI Breakdown">Pricing &amp; ROI Guide</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                      Author Attribution
                    </span>
                    <select
                      value={aiAuthor}
                      onChange={(e) => setAiAuthor(e.target.value)}
                      className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-xs font-semibold"
                    >
                      {team.map((m) => (
                        <option key={m.id} value={`${m.name} · ${m.roleEn}`}>
                          {m.name} — {m.roleEn}
                        </option>
                      ))}
                    </select>
                  </label>

                  {/* Upload-Only Cover Photo */}
                  <div>
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                      Cover Photo (Upload Only — Optional)
                    </span>
                    <div className="flex items-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-[#FAFBFC] p-3">
                      {aiCover ? (
                        <img
                          src={aiCover}
                          alt="Cover preview"
                          className="h-12 w-16 shrink-0 rounded-lg border border-zinc-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-zinc-200/70 text-zinc-500">
                          <ImagePlus className="h-4 w-4" />
                        </div>
                      )}
                      <label className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-3.5 text-xs font-bold text-white hover:bg-[#EC2637]">
                        <ImagePlus className="h-3.5 w-3.5" />
                        <span>{aiCover ? 'Replace Photo' : 'Upload Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleUploadPhoto(e, (url) => setAiCover(url))}
                          className="sr-only"
                        />
                      </label>
                      {aiCover && (
                        <button
                          type="button"
                          onClick={() => setAiCover('')}
                          className="text-xs font-semibold text-rose-600 hover:underline"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        generateAiBlogPost({
                          topic: aiTopic,
                          category: aiCategory,
                          author: aiAuthor,
                          tone: aiTone,
                          coverImage: aiCover || undefined,
                          publishImmediately: true,
                        });
                        setAiTopic('');
                        setAiCover('');
                      }}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#EC2637] px-4 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#0C0C0E]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Generate &amp; Publish</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const draft = generateAiBlogPost({
                          topic: aiTopic,
                          category: aiCategory,
                          author: aiAuthor,
                          tone: aiTone,
                          coverImage: aiCover || undefined,
                          publishImmediately: false,
                        });
                        setEditingBlog({ ...draft, visible: true });
                      }}
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 text-xs font-bold text-[#172B4D] hover:border-[#EC2637]"
                    >
                      Review First
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Dense Articles Table */}
              <div className="xl:col-span-7">
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 p-4">
                    <h3 className="font-heading text-base font-extrabold text-[#172B4D]">
                      Published &amp; Draft Articles ({blogs.length})
                    </h3>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={blogSearch}
                        onChange={(e) => setBlogSearch(e.target.value)}
                        placeholder="Search articles..."
                        className="h-8 rounded-lg border border-zinc-300 bg-zinc-50 px-3 text-xs focus:border-[#EC2637] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditingBlog({
                            id: `blg-${Date.now()}`,
                            slug: '',
                            title: '',
                            category: BLOG_CATEGORIES[0],
                            author: 'Nancy Guzman · Founder & CEO',
                            publishedDate: new Date().toISOString().slice(0, 10),
                            readTime: '5 min read',
                            excerpt: '',
                            coverImage:
                              'https://indyhoods.com/wp-content/uploads/2025/12/Services_5-scaled.jpg',
                            keywords: 'Indianapolis commercial kitchen hoods, NFPA 96',
                            visible: true,
                            sections: [
                              {
                                heading: 'Key Compliance Takeaways',
                                body: '',
                              },
                            ],
                          })
                        }
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#0C0C0E] px-3 text-xs font-bold text-white hover:bg-[#EC2637]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Manual Post</span>
                      </button>
                    </div>
                  </div>

                  <div className="indy-dense-scroll overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-zinc-200 bg-[#FAFBFC] font-mono-code text-[10.5px] uppercase text-zinc-500">
                          <th className="px-4 py-2.5">Article</th>
                          <th className="px-4 py-2.5">Category</th>
                          <th className="px-4 py-2.5">Status</th>
                          <th className="px-4 py-2.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200">
                        {filteredBlogs.map((post) => (
                          <tr key={post.id} className="hover:bg-zinc-50">
                            <td className="px-4 py-2.5">
                              <div className="flex items-center gap-3">
                                <img
                                  src={post.coverImage}
                                  alt=""
                                  className="h-10 w-14 shrink-0 rounded-md border border-zinc-200 object-cover"
                                />
                                <div>
                                  <strong className="line-clamp-1 text-xs text-[#172B4D]">
                                    {post.title}
                                  </strong>
                                  <span className="text-[11px] text-zinc-500">
                                    {post.publishedDate} · {post.author}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                              {post.category}
                            </td>
                            <td className="whitespace-nowrap px-4 py-2.5">
                              <button
                                type="button"
                                onClick={() => toggleBlogVisibility(post.id)}
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                  post.visible
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-zinc-100 text-zinc-500'
                                }`}
                              >
                                {post.visible ? (
                                  <>
                                    <Eye className="h-3 w-3" /> Published
                                  </>
                                ) : (
                                  <>
                                    <EyeOff className="h-3 w-3" /> Hidden
                                  </>
                                )}
                              </button>
                            </td>
                            <td className="whitespace-nowrap px-4 py-2.5 text-right">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => setEditingBlog({ ...post })}
                                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-[#EC2637] hover:text-[#EC2637]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmAction({
                                      kind: 'blog',
                                      id: post.id,
                                      label: post.title,
                                    })
                                  }
                                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 4: PROJECT PORTFOLIO & 6 SERVICE DIVISIONS MANAGER
              ================================================================ */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              {/* Projects Table */}
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 p-4">
                  <div>
                    <h2 className="font-heading text-base font-extrabold text-[#172B4D]">
                      Commercial Project Case Studies ({projects.length})
                    </h2>
                    <p className="text-xs text-zinc-500">
                      Showcase restaurant buildouts, franchise contracts, food trucks &amp; emergency rescues.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProject({
                        id: `prj-${Date.now()}`,
                        name: '',
                        vertical: 'Full-Service Restaurant',
                        city: 'Indianapolis, IN',
                        hoodSpec: '12 ft Type I Stainless Wall Canopy + Ansul UL-300',
                        cfmRating: '3,600 CFM Balanced',
                        turnaround: 'Passed Inspection Visit #1',
                        summaryEn: '',
                        summaryEs: '',
                        photos: [
                          'https://indyhoods.com/wp-content/uploads/2025/12/Services_5-scaled.jpg',
                        ],
                        visible: true,
                      })
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#EC2637] px-4 text-xs font-bold text-white hover:bg-[#0C0C0E]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="indy-dense-scroll overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-[#FAFBFC] font-mono-code text-[10.5px] uppercase text-zinc-500">
                        <th className="px-4 py-2.5">Project</th>
                        <th className="px-4 py-2.5">Vertical</th>
                        <th className="px-4 py-2.5">City</th>
                        <th className="px-4 py-2.5">Airflow / Result</th>
                        <th className="px-4 py-2.5">Visibility</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {projects.map((prj) => (
                        <tr key={prj.id} className="hover:bg-zinc-50">
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={prj.photos[0]}
                                alt=""
                                className="h-10 w-14 shrink-0 rounded-md border border-zinc-200 object-cover"
                              />
                              <div>
                                <strong className="block text-xs text-[#172B4D]">{prj.name}</strong>
                                <span className="text-[11px] text-zinc-500">{prj.hoodSpec}</span>
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                            {prj.vertical}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                            {prj.city}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 font-mono-code text-[11px]">
                            {prj.cfmRating}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => toggleProjectVisibility(prj.id)}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                prj.visible
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-zinc-100 text-zinc-500'
                              }`}
                            >
                              {prj.visible ? (
                                <>
                                  <Eye className="h-3 w-3" /> Live
                                </>
                              ) : (
                                <>
                                  <EyeOff className="h-3 w-3" /> Hidden
                                </>
                              )}
                            </button>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setEditingProject({ ...prj })}
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-[#EC2637] hover:text-[#EC2637]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmAction({
                                    kind: 'project',
                                    id: prj.id,
                                    label: prj.name,
                                  })
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 6 Service Divisions Table */}
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
                <div className="border-b border-zinc-200 p-4">
                  <h2 className="font-heading text-base font-extrabold text-[#172B4D]">
                    Core Turn-Key Service Divisions ({services.length})
                  </h2>
                </div>
                <div className="indy-dense-scroll overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-[#FAFBFC] font-mono-code text-[10.5px] uppercase text-zinc-500">
                        <th className="px-4 py-2.5">Code</th>
                        <th className="px-4 py-2.5">Division Name</th>
                        <th className="px-4 py-2.5">Compliance Badge</th>
                        <th className="px-4 py-2.5">Status</th>
                        <th className="px-4 py-2.5 text-right">Edit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {services.map((srv) => (
                        <tr key={srv.id} className="hover:bg-zinc-50">
                          <td className="px-4 py-2.5 font-mono-code font-bold text-[#EC2637]">
                            {srv.code}
                          </td>
                          <td className="px-4 py-2.5 font-bold text-[#172B4D]">{srv.titleEn}</td>
                          <td className="px-4 py-2.5 text-zinc-600">{srv.complianceBadge}</td>
                          <td className="px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => toggleServiceVisibility(srv.id)}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                srv.visible
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-zinc-100 text-zinc-500'
                              }`}
                            >
                              {srv.visible ? 'Active' : 'Hidden'}
                            </button>
                          </td>
                          <td className="px-4 py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => setEditingService({ ...srv })}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-[#EC2637] hover:text-[#EC2637]"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 5: LEADERSHIP / TEAM & 5-STAR REVIEWS MANAGER
              ================================================================ */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              {/* Team Directory */}
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 p-4">
                  <div>
                    <h2 className="font-heading text-base font-extrabold text-[#172B4D]">
                      Leadership &amp; Certified Field Crew ({team.length})
                    </h2>
                    <p className="text-xs text-zinc-500">
                      Add staff portraits, edit roles/certifications, reorder display, or hide/show profiles in 1 click.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingTeam({
                        id: `tm-${Date.now()}`,
                        name: '',
                        roleEn: '',
                        roleEs: '',
                        certifications: 'NFPA 96 · UL-300 Certified',
                        bioEn: '',
                        bioEs: '',
                        photo:
                          'https://indyhoods.com/wp-content/uploads/2025/12/About_Hero-scaled.jpg',
                        orderIndex: team.length,
                        visible: true,
                      })
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#EC2637] px-4 text-xs font-bold text-white hover:bg-[#0C0C0E]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Team Profile</span>
                  </button>
                </div>

                <div className="indy-dense-scroll overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-[#FAFBFC] font-mono-code text-[10.5px] uppercase text-zinc-500">
                        <th className="px-4 py-2.5">Order</th>
                        <th className="px-4 py-2.5">Name &amp; Role</th>
                        <th className="px-4 py-2.5">Certifications</th>
                        <th className="px-4 py-2.5">Visibility</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {[...team]
                        .sort((a, b) => a.orderIndex - b.orderIndex)
                        .map((member) => (
                          <tr key={member.id} className="hover:bg-zinc-50">
                            <td className="whitespace-nowrap px-4 py-2.5">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => reorderTeam(member.id, -1)}
                                  className="flex h-6 w-6 items-center justify-center rounded border border-zinc-200 bg-white hover:bg-zinc-100"
                                  title="Move Up"
                                >
                                  <ArrowUp className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => reorderTeam(member.id, 1)}
                                  className="flex h-6 w-6 items-center justify-center rounded border border-zinc-200 bg-white hover:bg-zinc-100"
                                  title="Move Down"
                                >
                                  <ArrowDown className="h-3 w-3" />
                                </button>
                              </div>
                            </td>
                            <td className="px-4 py-2.5">
                              <div className="flex items-center gap-3">
                                <img
                                  src={member.photo}
                                  alt=""
                                  className="h-9 w-9 shrink-0 rounded-full border border-zinc-200 object-cover"
                                />
                                <div>
                                  <strong className="block text-xs text-[#172B4D]">
                                    {member.name}
                                  </strong>
                                  <span className="text-[11px] text-zinc-500">{member.roleEn}</span>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-2.5 font-mono-code text-[11px] text-zinc-600">
                              {member.certifications}
                            </td>
                            <td className="px-4 py-2.5">
                              <button
                                type="button"
                                onClick={() => toggleTeamVisibility(member.id)}
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                  member.visible
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-zinc-100 text-zinc-500'
                                }`}
                              >
                                {member.visible ? (
                                  <>
                                    <Eye className="h-3 w-3" /> Visible
                                  </>
                                ) : (
                                  <>
                                    <EyeOff className="h-3 w-3" /> Hidden
                                  </>
                                )}
                              </button>
                            </td>
                            <td className="whitespace-nowrap px-4 py-2.5 text-right">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => setEditingTeam({ ...member })}
                                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-[#EC2637] hover:text-[#EC2637]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmAction({
                                      kind: 'team',
                                      id: member.id,
                                      label: member.name,
                                    })
                                  }
                                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5-Star Customer Reviews Table */}
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 p-4">
                  <div>
                    <h2 className="font-heading text-base font-extrabold text-[#172B4D]">
                      Verified 5-Star Customer Reviews ({reviews.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingReview({
                        id: `rev-${Date.now()}`,
                        author: '',
                        businessTypeEn: 'Restaurant Owner',
                        businessTypeEs: 'Propietario de Restaurante',
                        city: 'Indianapolis, IN',
                        rating: 5,
                        quoteEn: '',
                        quoteEs: '',
                        serviceTag: 'Turn-Key Hood & Suppression',
                        visible: true,
                      })
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-4 text-xs font-bold text-white hover:bg-[#EC2637]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Review</span>
                  </button>
                </div>

                <div className="indy-dense-scroll overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-[#FAFBFC] font-mono-code text-[10.5px] uppercase text-zinc-500">
                        <th className="px-4 py-2.5">Reviewer</th>
                        <th className="px-4 py-2.5">Quote Excerpt</th>
                        <th className="px-4 py-2.5">Service Tag</th>
                        <th className="px-4 py-2.5">Status</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {reviews.map((rev) => (
                        <tr key={rev.id} className="hover:bg-zinc-50">
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <strong className="block text-xs text-[#172B4D]">{rev.author}</strong>
                            <span className="text-[11px] text-zinc-500">{rev.city}</span>
                          </td>
                          <td className="max-w-md px-4 py-2.5">
                            <p className="truncate text-zinc-600">&ldquo;{rev.quoteEn}&rdquo;</p>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 font-mono-code text-[11px]">
                            {rev.serviceTag}
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => toggleReviewVisibility(rev.id)}
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                rev.visible
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-zinc-100 text-zinc-500'
                              }`}
                            >
                              {rev.visible ? 'Live' : 'Hidden'}
                            </button>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2.5 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setEditingReview({ ...rev })}
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:border-[#EC2637]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmAction({
                                    kind: 'review',
                                    id: rev.id,
                                    label: rev.author,
                                  })
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 6: COMPANY SETTINGS & DISPATCH LINES
              ================================================================ */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl space-y-6">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-2xs space-y-4">
                <div className="border-b border-zinc-200 pb-3">
                  <h2 className="font-heading text-lg font-extrabold text-[#172B4D]">
                    Company Contact, Dispatch &amp; Brand Counters
                  </h2>
                  <p className="text-xs text-zinc-500">
                    Updates apply immediately across the header, footer, WhatsApp button, and Home counters.
                  </p>
                </div>

                {/* Upload-Only Brand Logo */}
                <div className="flex items-center gap-4 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-4">
                  <img
                    src={draftSettings.logoColor}
                    alt="Logo"
                    className="h-12 w-auto rounded bg-white p-1.5 border border-zinc-200 object-contain"
                  />
                  <label className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-3.5 text-xs font-bold text-white hover:bg-[#EC2637]">
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>Upload Brand Logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUploadPhoto(e, (url) =>
                          setDraftSettings({ ...draftSettings, logoColor: url })
                        )
                      }
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold text-zinc-700">
                      Main Office Phone
                    </span>
                    <input
                      type="text"
                      value={draftSettings.phoneOffice}
                      onChange={(e) =>
                        setDraftSettings({ ...draftSettings, phoneOffice: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs font-semibold"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold text-zinc-700">
                      Field Dispatch / Truck Phone
                    </span>
                    <input
                      type="text"
                      value={draftSettings.phoneDispatch}
                      onChange={(e) =>
                        setDraftSettings({ ...draftSettings, phoneDispatch: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs font-semibold"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold text-zinc-700">
                      Public Email
                    </span>
                    <input
                      type="email"
                      value={draftSettings.email}
                      onChange={(e) =>
                        setDraftSettings({ ...draftSettings, email: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold text-zinc-700">
                      WhatsApp Digits (Country + Area)
                    </span>
                    <input
                      type="text"
                      value={draftSettings.whatsappNumber}
                      onChange={(e) =>
                        setDraftSettings({ ...draftSettings, whatsappNumber: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs font-mono-code"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block text-xs font-bold text-zinc-700">
                    Facility Address
                  </span>
                  <input
                    type="text"
                    value={draftSettings.address}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, address: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold text-zinc-700">
                      Installations Counter
                    </span>
                    <input
                      type="text"
                      value={draftSettings.statInstalls}
                      onChange={(e) =>
                        setDraftSettings({ ...draftSettings, statInstalls: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs font-bold"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold text-zinc-700">
                      5-Star Reviews Counter
                    </span>
                    <input
                      type="text"
                      value={draftSettings.statReviews}
                      onChange={(e) =>
                        setDraftSettings({ ...draftSettings, statReviews: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs font-bold"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold text-zinc-700">
                      Failed Inspections
                    </span>
                    <input
                      type="text"
                      value={draftSettings.statFailedInspections}
                      onChange={(e) =>
                        setDraftSettings({
                          ...draftSettings,
                          statFailedInspections: e.target.value,
                        })
                      }
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-xs font-bold"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmAction({
                        kind: 'reset',
                        id: 'all',
                        label: 'Restore all initial Indy Hoods data',
                      })
                    }
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-4 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restore Default Data</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateSettings(draftSettings)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#EC2637] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#0C0C0E]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Save Settings</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          MODALS (ALL STANDARDIZED WITH FIXED HEADER & FIXED FOOTER)
          ==================================================================== */}

      {/* 1. INSPECT LEAD / HOOD SPEC MODAL */}
      {inspectingLead && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspectingLead(null);
          }}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <div>
                <span className="font-mono-code text-[11px] font-bold text-[#F28D35]">
                  {inspectingLead.id} · {inspectingLead.kind}
                </span>
                <h3 className="font-heading text-lg font-bold">{inspectingLead.businessName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectingLead(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-6 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <div>
                  <span className="font-mono-code text-[10px] uppercase text-zinc-400">Contact</span>
                  <strong className="mt-0.5 block text-sm text-[#172B4D]">
                    {inspectingLead.fullName}
                  </strong>
                </div>
                <div>
                  <span className="font-mono-code text-[10px] uppercase text-zinc-400">Phone</span>
                  <a
                    href={`tel:${inspectingLead.phone.replace(/[^0-9]/g, '')}`}
                    className="mt-0.5 block text-sm font-bold text-[#EC2637]"
                  >
                    {inspectingLead.phone}
                  </a>
                </div>
                <div>
                  <span className="font-mono-code text-[10px] uppercase text-zinc-400">Email</span>
                  <a href={`mailto:${inspectingLead.email}`} className="mt-0.5 block text-[#172B4D]">
                    {inspectingLead.email}
                  </a>
                </div>
                <div>
                  <span className="font-mono-code text-[10px] uppercase text-zinc-400">
                    City &amp; Timeline
                  </span>
                  <span className="mt-0.5 block font-semibold text-[#172B4D]">
                    {inspectingLead.city} · {inspectingLead.timeline}
                  </span>
                </div>
              </div>

              <div>
                <span className="font-mono-code text-[10.5px] font-bold uppercase text-zinc-500">
                  Requested System / Order Summary
                </span>
                <p className="mt-1 rounded-xl border border-zinc-200 bg-white p-3 font-bold text-[#172B4D]">
                  {inspectingLead.serviceOrSummary}
                </p>
              </div>

              <div>
                <span className="font-mono-code text-[10.5px] font-bold uppercase text-zinc-500">
                  Full Engineering / SKU Breakdown
                </span>
                <p className="mt-1 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 leading-relaxed text-zinc-700">
                  {inspectingLead.technicalDetails}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <select
                value={inspectingLead.status}
                onChange={(e) => {
                  const st = e.target.value as LeadStatus;
                  updateLeadStatus(inspectingLead.id, st);
                  setInspectingLead({ ...inspectingLead, status: st });
                }}
                className="h-9 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-bold"
              >
                {LEAD_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    Status: {st}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setInspectingLead(null)}
                className="h-9 rounded-full bg-[#0C0C0E] px-5 text-xs font-bold text-white hover:bg-[#EC2637]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. EDIT CATALOG PRODUCT MODAL */}
      {editingCatalog && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingCatalog(null);
          }}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <div>
                <span className="font-mono-code text-[10.5px] font-bold uppercase text-[#F28D35]">
                  Parts &amp; Safety Equipment Catalog
                </span>
                <h3 className="font-heading text-lg font-bold">
                  {editingCatalog.nameEn || 'Add Catalog Item'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingCatalog(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5 overflow-y-auto p-6 text-xs">
              {/* Upload-only image */}
              <div className="flex items-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-3">
                <img
                  src={editingCatalog.image}
                  alt=""
                  className="h-14 w-18 shrink-0 rounded-lg border border-zinc-200 object-cover"
                />
                <label className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-3.5 text-xs font-bold text-white hover:bg-[#EC2637]">
                  <ImagePlus className="h-3.5 w-3.5" />
                  <span>Upload Product Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleUploadPhoto(e, (url) =>
                        setEditingCatalog({ ...editingCatalog, image: url })
                      )
                    }
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Product Name (EN) *</span>
                  <input
                    type="text"
                    value={editingCatalog.nameEn}
                    onChange={(e) =>
                      setEditingCatalog({
                        ...editingCatalog,
                        nameEn: e.target.value,
                        nameEs: editingCatalog.nameEs || e.target.value,
                      })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Product Name (ES)</span>
                  <input
                    type="text"
                    value={editingCatalog.nameEs}
                    onChange={(e) =>
                      setEditingCatalog({ ...editingCatalog, nameEs: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">SKU</span>
                  <input
                    type="text"
                    value={editingCatalog.sku}
                    onChange={(e) =>
                      setEditingCatalog({ ...editingCatalog, sku: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3 font-mono-code"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Price ($ USD)</span>
                  <input
                    type="number"
                    min={0}
                    value={editingCatalog.price}
                    onChange={(e) =>
                      setEditingCatalog({ ...editingCatalog, price: Number(e.target.value) })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3 font-bold"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Highlight Badge</span>
                  <input
                    type="text"
                    value={editingCatalog.badge || ''}
                    onChange={(e) =>
                      setEditingCatalog({ ...editingCatalog, badge: e.target.value })
                    }
                    placeholder="e.g. Code Required"
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Category</span>
                  <select
                    value={editingCatalog.category}
                    onChange={(e) =>
                      setEditingCatalog({
                        ...editingCatalog,
                        category: e.target.value as CatalogItem['category'],
                      })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3"
                  >
                    <option value="Baffle Grease Filters">Baffle Grease Filters</option>
                    <option value="Fire Extinguishers">Fire Extinguishers</option>
                    <option value="NFPA 96 Compliance Hardware">NFPA 96 Compliance Hardware</option>
                    <option value="Exhaust & Make-Up Air Parts">Exhaust &amp; Make-Up Air Parts</option>
                    <option value="Hood Packages">Hood Packages</option>
                  </select>
                </label>

                <label className="flex items-center gap-2 pt-5">
                  <input
                    type="checkbox"
                    checked={editingCatalog.inStock}
                    onChange={(e) =>
                      setEditingCatalog({ ...editingCatalog, inStock: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#EC2637]"
                  />
                  <span className="font-bold text-zinc-800">In Stock at Indianapolis Warehouse</span>
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Technical Specs (EN)</span>
                <textarea
                  rows={2}
                  value={editingCatalog.specsEn}
                  onChange={(e) =>
                    setEditingCatalog({
                      ...editingCatalog,
                      specsEn: e.target.value,
                      specsEs: editingCatalog.specsEs || e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-zinc-300 p-2.5"
                />
              </label>
            </div>

            <div className="flex shrink-0 justify-end gap-2.5 border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setEditingCatalog(null)}
                className="h-9 rounded-full border border-zinc-300 bg-white px-5 text-xs font-bold text-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!editingCatalog.nameEn.trim()) return;
                  saveCatalogItem(editingCatalog);
                  setEditingCatalog(null);
                }}
                className="h-9 rounded-full bg-[#EC2637] px-6 text-xs font-bold uppercase text-white hover:bg-[#0C0C0E]"
              >
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. EDIT BLOG ARTICLE MODAL */}
      {editingBlog && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingBlog(null);
          }}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <div>
                <span className="font-mono-code text-[10.5px] font-bold uppercase text-[#F28D35]">
                  SEO Blog Editor
                </span>
                <h3 className="font-heading text-lg font-bold">
                  {editingBlog.title || 'Create Article'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5 overflow-y-auto p-6 text-xs">
              <div className="flex items-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-3">
                <img
                  src={editingBlog.coverImage}
                  alt=""
                  className="h-14 w-20 shrink-0 rounded-lg border border-zinc-200 object-cover"
                />
                <label className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-3.5 text-xs font-bold text-white hover:bg-[#EC2637]">
                  <ImagePlus className="h-3.5 w-3.5" />
                  <span>Upload Cover Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleUploadPhoto(e, (url) =>
                        setEditingBlog({ ...editingBlog, coverImage: url })
                      )
                    }
                    className="sr-only"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Headline *</span>
                <input
                  type="text"
                  value={editingBlog.title}
                  onChange={(e) =>
                    setEditingBlog({
                      ...editingBlog,
                      title: e.target.value,
                      slug: slugify(e.target.value),
                    })
                  }
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3 font-semibold"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Category</span>
                  <select
                    value={editingBlog.category}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, category: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3"
                  >
                    {BLOG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Author</span>
                  <input
                    type="text"
                    value={editingBlog.author}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, author: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Summary Excerpt</span>
                <textarea
                  rows={2}
                  value={editingBlog.excerpt}
                  onChange={(e) =>
                    setEditingBlog({ ...editingBlog, excerpt: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-300 p-2.5"
                />
              </label>

              {editingBlog.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
                  <label className="block">
                    <span className="mb-1 block font-bold text-zinc-700">
                      Section {idx + 1} Subheading
                    </span>
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...editingBlog.sections];
                        next[idx] = { ...sec, heading: e.target.value };
                        setEditingBlog({ ...editingBlog, sections: next });
                      }}
                      className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 font-semibold"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block font-bold text-zinc-700">Paragraph Body</span>
                    <textarea
                      rows={3}
                      value={sec.body}
                      onChange={(e) => {
                        const next = [...editingBlog.sections];
                        next[idx] = { ...sec, body: e.target.value };
                        setEditingBlog({ ...editingBlog, sections: next });
                      }}
                      className="w-full rounded-lg border border-zinc-300 bg-white p-2.5"
                    />
                  </label>
                </div>
              ))}
            </div>

            <div className="flex shrink-0 justify-end gap-2.5 border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="h-9 rounded-full border border-zinc-300 bg-white px-5 text-xs font-bold text-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!editingBlog.title.trim()) return;
                  saveBlogPost({
                    ...editingBlog,
                    slug: editingBlog.slug || slugify(editingBlog.title),
                  });
                  setEditingBlog(null);
                }}
                className="h-9 rounded-full bg-[#EC2637] px-6 text-xs font-bold uppercase text-white hover:bg-[#0C0C0E]"
              >
                Save &amp; Publish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. EDIT PROJECT CASE STUDY MODAL */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingProject(null);
          }}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <div>
                <span className="font-mono-code text-[10.5px] font-bold uppercase text-[#F28D35]">
                  Project Case Study
                </span>
                <h3 className="font-heading text-lg font-bold">
                  {editingProject.name || 'Add Commercial Project'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5 overflow-y-auto p-6 text-xs">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-700">Project Photos (Upload Only)</span>
                  <label className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-3 text-xs font-bold text-white hover:bg-[#EC2637]">
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>Add Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUploadPhoto(e, (url) =>
                          setEditingProject({
                            ...editingProject,
                            photos: [...editingProject.photos, url],
                          })
                        )
                      }
                      className="sr-only"
                    />
                  </label>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {editingProject.photos.map((ph, idx) => (
                    <div key={idx} className="relative">
                      <img
                        src={ph}
                        alt=""
                        className="h-14 w-20 rounded-lg border border-zinc-200 object-cover"
                      />
                      {editingProject.photos.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProject({
                              ...editingProject,
                              photos: editingProject.photos.filter((_, i) => i !== idx),
                            })
                          }
                          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Project Title *</span>
                <input
                  type="text"
                  value={editingProject.name}
                  onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Kitchen Vertical</span>
                  <select
                    value={editingProject.vertical}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        vertical: e.target.value as ProjectCaseStudy['vertical'],
                      })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3"
                  >
                    <option value="Quick-Service Franchise">Quick-Service Franchise</option>
                    <option value="Full-Service Restaurant">Full-Service Restaurant</option>
                    <option value="Food Truck & Trailer">Food Truck &amp; Trailer</option>
                    <option value="Ghost Kitchen">Ghost Kitchen</option>
                    <option value="School & Healthcare">School &amp; Healthcare</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">City, IN</span>
                  <input
                    type="text"
                    value={editingProject.city}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, city: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Hood / System Spec</span>
                  <input
                    type="text"
                    value={editingProject.hoodSpec}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, hoodSpec: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">CFM / Turnaround</span>
                  <input
                    type="text"
                    value={editingProject.cfmRating}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, cfmRating: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Scope Summary</span>
                <textarea
                  rows={3}
                  value={editingProject.summaryEn}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      summaryEn: e.target.value,
                      summaryEs: editingProject.summaryEs || e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-zinc-300 p-2.5"
                />
              </label>
            </div>

            <div className="flex shrink-0 justify-end gap-2.5 border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="h-9 rounded-full border border-zinc-300 bg-white px-5 text-xs font-bold text-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!editingProject.name.trim()) return;
                  saveProject(editingProject);
                  setEditingProject(null);
                }}
                className="h-9 rounded-full bg-[#EC2637] px-6 text-xs font-bold uppercase text-white hover:bg-[#0C0C0E]"
              >
                Save Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. EDIT SERVICE DIVISION MODAL */}
      {editingService && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingService(null);
          }}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <h3 className="font-heading text-lg font-bold">{editingService.titleEn}</h3>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3.5 overflow-y-auto p-6 text-xs">
              <div className="flex items-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-3">
                <img
                  src={editingService.image}
                  alt=""
                  className="h-14 w-20 rounded-lg border border-zinc-200 object-cover"
                />
                <label className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-3.5 text-xs font-bold text-white hover:bg-[#EC2637]">
                  <ImagePlus className="h-3.5 w-3.5" />
                  <span>Upload Division Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleUploadPhoto(e, (url) =>
                        setEditingService({ ...editingService, image: url })
                      )
                    }
                    className="sr-only"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Service Title (EN)</span>
                <input
                  type="text"
                  value={editingService.titleEn}
                  onChange={(e) =>
                    setEditingService({ ...editingService, titleEn: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Compliance Badge</span>
                <input
                  type="text"
                  value={editingService.complianceBadge}
                  onChange={(e) =>
                    setEditingService({ ...editingService, complianceBadge: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Description (EN)</span>
                <textarea
                  rows={3}
                  value={editingService.descriptionEn}
                  onChange={(e) =>
                    setEditingService({ ...editingService, descriptionEn: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-300 p-2.5"
                />
              </label>
            </div>
            <div className="flex shrink-0 justify-end gap-2.5 border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="h-9 rounded-full border border-zinc-300 bg-white px-5 text-xs font-bold text-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  saveService(editingService);
                  setEditingService(null);
                }}
                className="h-9 rounded-full bg-[#EC2637] px-6 text-xs font-bold uppercase text-white"
              >
                Save Division
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. EDIT TEAM MEMBER MODAL */}
      {editingTeam && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingTeam(null);
          }}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <h3 className="font-heading text-lg font-bold">
                {editingTeam.name || 'Add Team Profile'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingTeam(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3.5 overflow-y-auto p-6 text-xs">
              <div className="flex items-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-3">
                <img
                  src={editingTeam.photo}
                  alt=""
                  className="h-14 w-14 rounded-full border border-zinc-200 object-cover"
                />
                <label className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0C0C0E] px-3.5 text-xs font-bold text-white hover:bg-[#EC2637]">
                  <ImagePlus className="h-3.5 w-3.5" />
                  <span>Upload Portrait</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleUploadPhoto(e, (url) =>
                        setEditingTeam({ ...editingTeam, photo: url })
                      )
                    }
                    className="sr-only"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Name / Crew Title *</span>
                <input
                  type="text"
                  value={editingTeam.name}
                  onChange={(e) => setEditingTeam({ ...editingTeam, name: e.target.value })}
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Role (EN)</span>
                <input
                  type="text"
                  value={editingTeam.roleEn}
                  onChange={(e) =>
                    setEditingTeam({
                      ...editingTeam,
                      roleEn: e.target.value,
                      roleEs: editingTeam.roleEs || e.target.value,
                    })
                  }
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Certifications</span>
                <input
                  type="text"
                  value={editingTeam.certifications}
                  onChange={(e) =>
                    setEditingTeam({ ...editingTeam, certifications: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Biography (EN)</span>
                <textarea
                  rows={3}
                  value={editingTeam.bioEn}
                  onChange={(e) =>
                    setEditingTeam({
                      ...editingTeam,
                      bioEn: e.target.value,
                      bioEs: editingTeam.bioEs || e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-zinc-300 p-2.5"
                />
              </label>
            </div>
            <div className="flex shrink-0 justify-end gap-2.5 border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setEditingTeam(null)}
                className="h-9 rounded-full border border-zinc-300 bg-white px-5 text-xs font-bold text-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!editingTeam.name.trim()) return;
                  saveTeamMember(editingTeam);
                  setEditingTeam(null);
                }}
                className="h-9 rounded-full bg-[#EC2637] px-6 text-xs font-bold uppercase text-white"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. EDIT CUSTOMER REVIEW MODAL */}
      {editingReview && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingReview(null);
          }}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex shrink-0 items-center justify-between bg-[#0C0C0E] px-6 py-4 text-white">
              <h3 className="font-heading text-lg font-bold">
                {editingReview.author || 'Add 5-Star Review'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingReview(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#EC2637]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3.5 overflow-y-auto p-6 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">Customer Name *</span>
                  <input
                    type="text"
                    value={editingReview.author}
                    onChange={(e) =>
                      setEditingReview({ ...editingReview, author: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-bold text-zinc-700">City</span>
                  <input
                    type="text"
                    value={editingReview.city}
                    onChange={(e) =>
                      setEditingReview({ ...editingReview, city: e.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Service Highlight Tag</span>
                <input
                  type="text"
                  value={editingReview.serviceTag}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, serviceTag: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3"
                />
              </label>
              <label className="block">
                <span className="mb-1 block font-bold text-zinc-700">Customer Quote *</span>
                <textarea
                  rows={3}
                  value={editingReview.quoteEn}
                  onChange={(e) =>
                    setEditingReview({
                      ...editingReview,
                      quoteEn: e.target.value,
                      quoteEs: editingReview.quoteEs || e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-zinc-300 p-2.5"
                />
              </label>
            </div>
            <div className="flex shrink-0 justify-end gap-2.5 border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setEditingReview(null)}
                className="h-9 rounded-full border border-zinc-300 bg-white px-5 text-xs font-bold text-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!editingReview.author.trim() || !editingReview.quoteEn.trim()) return;
                  saveReview(editingReview);
                  setEditingReview(null);
                }}
                className="h-9 rounded-full bg-[#EC2637] px-6 text-xs font-bold uppercase text-white"
              >
                Save Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. UNIFIED DELETE / RESET CONFIRMATION MODAL */}
      {confirmAction && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmAction(null);
          }}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="indy-modal-animate w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                  <Trash2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-extrabold text-zinc-900">
                    {confirmAction.kind === 'reset' ? 'Confirm Workspace Reset' : 'Confirm Deletion'}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {confirmAction.kind === 'reset'
                      ? 'Restore all sample data back to initial factory settings?'
                      : 'Are you sure you want to permanently remove this record?'}
                  </p>
                </div>
              </div>

              <p className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-[#172B4D]">
                &ldquo;{confirmAction.label}&rdquo;
              </p>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-zinc-200 bg-zinc-50 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="h-9 rounded-full border border-zinc-300 bg-white px-4 text-xs font-bold text-zinc-700 hover:bg-zinc-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmAction.kind === 'lead') deleteLead(confirmAction.id);
                  if (confirmAction.kind === 'catalog') deleteCatalogItem(confirmAction.id);
                  if (confirmAction.kind === 'blog') deleteBlogPost(confirmAction.id);
                  if (confirmAction.kind === 'project') deleteProject(confirmAction.id);
                  if (confirmAction.kind === 'team') deleteTeamMember(confirmAction.id);
                  if (confirmAction.kind === 'review') deleteReview(confirmAction.id);
                  if (confirmAction.kind === 'reset') resetAllData();
                  setConfirmAction(null);
                }}
                className="h-9 rounded-full bg-[#EC2637] px-5 text-xs font-bold text-white hover:bg-rose-700"
              >
                {confirmAction.kind === 'reset' ? 'Confirm Reset' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
