import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BLOGS,
  INITIAL_CATALOG,
  INITIAL_LEADS,
  INITIAL_PROJECTS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_TEAM,
  type BlogPost,
  type CatalogItem,
  type CustomerReview,
  type Lang,
  type LeadRecord,
  type LeadStatus,
  type ProjectCaseStudy,
  type ServiceDivision,
  type SiteSettings,
  type TeamMember,
} from '../data/indyData';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export interface CartEntry {
  itemId: string;
  qty: number;
}

interface IndyContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (en: string, es: string) => string;

  settings: SiteSettings;
  updateSettings: (next: SiteSettings) => void;

  services: ServiceDivision[];
  saveService: (item: ServiceDivision) => void;
  toggleServiceVisibility: (id: string) => void;

  catalog: CatalogItem[];
  saveCatalogItem: (item: CatalogItem) => void;
  toggleCatalogVisibility: (id: string) => void;
  deleteCatalogItem: (id: string) => void;

  projects: ProjectCaseStudy[];
  saveProject: (item: ProjectCaseStudy) => void;
  toggleProjectVisibility: (id: string) => void;
  deleteProject: (id: string) => void;

  team: TeamMember[];
  saveTeamMember: (item: TeamMember) => void;
  toggleTeamVisibility: (id: string) => void;
  reorderTeam: (id: string, dir: -1 | 1) => void;
  deleteTeamMember: (id: string) => void;

  reviews: CustomerReview[];
  saveReview: (item: CustomerReview) => void;
  toggleReviewVisibility: (id: string) => void;
  deleteReview: (id: string) => void;

  blogs: BlogPost[];
  saveBlogPost: (item: BlogPost) => void;
  toggleBlogVisibility: (id: string) => void;
  deleteBlogPost: (id: string) => void;
  generateAiBlogPost: (params: {
    topic: string;
    category: string;
    author: string;
    tone: string;
    coverImage?: string;
    publishImmediately: boolean;
  }) => BlogPost;

  leads: LeadRecord[];
  addLead: (lead: Omit<LeadRecord, 'id' | 'createdAt' | 'status'>) => LeadRecord;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  deleteLead: (id: string) => void;

  cart: CartEntry[];
  addToCart: (itemId: string, qty?: number) => void;
  updateCartQty: (itemId: string, qty: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;

  quoteModalOpen: boolean;
  quotePreselectService: string;
  openQuoteModal: (serviceName?: string) => void;
  closeQuoteModal: () => void;

  toast: string | null;
  notify: (msg: string) => void;
  resetAllData: () => void;
}

const IndyContext = createContext<IndyContextValue | null>(null);

const STORAGE_PREFIX = 'indy_hoods_v1_';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveStored<T>(key: string, val: T) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors
  }
}

export function IndyProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => loadStored<Lang>('lang', 'en'));
  const [settings, setSettings] = useState<SiteSettings>(() => loadStored('settings', INITIAL_SETTINGS));
  const [services, setServices] = useState<ServiceDivision[]>(() => loadStored('services', INITIAL_SERVICES));
  const [catalog, setCatalog] = useState<CatalogItem[]>(() => loadStored('catalog', INITIAL_CATALOG));
  const [projects, setProjects] = useState<ProjectCaseStudy[]>(() => loadStored('projects', INITIAL_PROJECTS));
  const [team, setTeam] = useState<TeamMember[]>(() => loadStored('team', INITIAL_TEAM));
  const [reviews, setReviews] = useState<CustomerReview[]>(() => loadStored('reviews', INITIAL_REVIEWS));
  const [blogs, setBlogs] = useState<BlogPost[]>(() => loadStored('blogs', INITIAL_BLOGS));
  const [leads, setLeads] = useState<LeadRecord[]>(() => loadStored('leads', INITIAL_LEADS));
  const [cart, setCart] = useState<CartEntry[]>(() => loadStored('cart', []));

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePreselectService, setQuotePreselectService] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => saveStored('lang', lang), [lang]);
  useEffect(() => saveStored('settings', settings), [settings]);
  useEffect(() => saveStored('services', services), [services]);
  useEffect(() => saveStored('catalog', catalog), [catalog]);
  useEffect(() => saveStored('projects', projects), [projects]);
  useEffect(() => saveStored('team', team), [team]);
  useEffect(() => saveStored('reviews', reviews), [reviews]);
  useEffect(() => saveStored('blogs', blogs), [blogs]);
  useEffect(() => saveStored('leads', leads), [leads]);
  useEffect(() => saveStored('cart', cart), [cart]);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const setLang = (l: Lang) => {
    setLangState(l);
  };

  const t = (en: string, es: string) => (lang === 'es' ? es : en);

  const updateSettings = (next: SiteSettings) => {
    setSettings(next);
    notify('Company settings updated.');
  };

  const saveService = (item: ServiceDivision) => {
    setServices((prev) => {
      const exists = prev.some((s) => s.id === item.id);
      return exists ? prev.map((s) => (s.id === item.id ? item : s)) : [...prev, item];
    });
    notify('Service division saved.');
  };

  const toggleServiceVisibility = (id: string) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)));
  };

  const saveCatalogItem = (item: CatalogItem) => {
    setCatalog((prev) => {
      const exists = prev.some((c) => c.id === item.id);
      return exists ? prev.map((c) => (c.id === item.id ? item : c)) : [item, ...prev];
    });
    notify('Catalog item saved.');
  };

  const toggleCatalogVisibility = (id: string) => {
    setCatalog((prev) => prev.map((c) => (c.id === id ? { ...c, visible: !c.visible } : c)));
  };

  const deleteCatalogItem = (id: string) => {
    setCatalog((prev) => prev.filter((c) => c.id !== id));
    setCart((prev) => prev.filter((e) => e.itemId !== id));
    notify('Catalog item deleted.');
  };

  const saveProject = (item: ProjectCaseStudy) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === item.id);
      return exists ? prev.map((p) => (p.id === item.id ? item : p)) : [item, ...prev];
    });
    notify('Project case study saved.');
  };

  const toggleProjectVisibility = (id: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, visible: !p.visible } : p)));
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    notify('Project case study removed.');
  };

  const saveTeamMember = (item: TeamMember) => {
    setTeam((prev) => {
      const exists = prev.some((m) => m.id === item.id);
      return exists ? prev.map((m) => (m.id === item.id ? item : m)) : [...prev, item];
    });
    notify('Team profile saved.');
  };

  const toggleTeamVisibility = (id: string) => {
    setTeam((prev) => prev.map((m) => (m.id === id ? { ...m, visible: !m.visible } : m)));
  };

  const reorderTeam = (id: string, dir: -1 | 1) => {
    setTeam((prev) => {
      const sorted = [...prev].sort((a, b) => a.orderIndex - b.orderIndex);
      const idx = sorted.findIndex((m) => m.id === id);
      const swapIdx = idx + dir;
      if (idx < 0 || swapIdx < 0 || swapIdx >= sorted.length) return prev;
      const temp = sorted[idx];
      sorted[idx] = sorted[swapIdx];
      sorted[swapIdx] = temp;
      return sorted.map((m, i) => ({ ...m, orderIndex: i }));
    });
  };

  const deleteTeamMember = (id: string) => {
    setTeam((prev) => prev.filter((m) => m.id !== id));
    notify('Team profile deleted.');
  };

  const saveReview = (item: CustomerReview) => {
    setReviews((prev) => {
      const exists = prev.some((r) => r.id === item.id);
      return exists ? prev.map((r) => (r.id === item.id ? item : r)) : [item, ...prev];
    });
    notify('Customer review saved.');
  };

  const toggleReviewVisibility = (id: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, visible: !r.visible } : r)));
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    notify('Customer review deleted.');
  };

  const saveBlogPost = (item: BlogPost) => {
    setBlogs((prev) => {
      const exists = prev.some((b) => b.id === item.id);
      return exists ? prev.map((b) => (b.id === item.id ? item : b)) : [item, ...prev];
    });
    notify('Article saved.');
  };

  const toggleBlogVisibility = (id: string) => {
    setBlogs((prev) => prev.map((b) => (b.id === id ? { ...b, visible: !b.visible } : b)));
  };

  const deleteBlogPost = (id: string) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    notify('Article deleted.');
  };

  const generateAiBlogPost: IndyContextValue['generateAiBlogPost'] = ({
    topic,
    category,
    author,
    tone,
    coverImage,
    publishImmediately,
  }) => {
    const cleanTopic = topic.trim() || 'Commercial Kitchen Fire Suppression & NFPA 96 Compliance in Indianapolis';
    const title = cleanTopic.length > 18 ? cleanTopic : `${cleanTopic}: Indianapolis Restaurant Compliance Guide`;
    const baseSlug = slugify(title) || `indy-hoods-guide-${Date.now()}`;
    const today = new Date().toISOString().slice(0, 10);
    const defaultPhotos = [
      'https://indyhoods.com/wp-content/uploads/2025/12/Services_5-scaled.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/Services_4-scaled.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/Cleaning_1-scaled.jpg',
      'https://indyhoods.com/wp-content/uploads/2025/12/CustomHoods_1-scaled.jpg',
    ];
    const chosenCover = coverImage || defaultPhotos[blogs.length % defaultPhotos.length];

    const newPost: BlogPost = {
      id: `blg-${Date.now()}`,
      slug: baseSlug,
      title,
      category,
      author,
      publishedDate: today,
      readTime: '5 min read',
      excerpt: `Practical ${tone.toLowerCase()} guidance for Indianapolis, Carmel, Fishers, and Central Indiana restaurant operators covering ${cleanTopic.toLowerCase()}, NFPA 96 standards, and passing local Fire Marshal inspections on the first visit.`,
      coverImage: chosenCover,
      keywords: `${category}, Indianapolis commercial kitchen hoods, NFPA 96 Indiana, UL-300 fire suppression, Indy Hoods`,
      visible: publishImmediately,
      sections: [
        {
          heading: `1. What Central Indiana Kitchen Operators Need to Know About ${title}`,
          body: `Across Marion, Hamilton, Johnson, and Hendricks Counties, commercial kitchens face strict mechanical and fire-prevention scrutiny under NFPA 96 and UL-300 regulations. Addressing ${cleanTopic.toLowerCase()} proactively keeps your kitchen staff safe, protects your property insurance coverage, and eliminates last-minute opening delays.`,
          bullets: [
            'Verify Type I vs. Type II canopy requirements and minimum 6-inch equipment overhang.',
            'Ensure UL-300 wet-chemical nozzles, fusible links, and gas shutoff valves are calibrated to your current cooking lineup.',
            'Maintain documented bare-metal exhaust cleaning stickers and semi-annual inspection tags.',
          ],
        },
        {
          heading: '2. Turn-Key Execution Beats Splitting Mechanical & Fire Contractors',
          body: 'Coordinating separate hood fabricators, rooftop HVAC crews, and fire-suppression vendors often creates permitting bottlenecks and failed walkthroughs. Indy Hoods handles design, Indiana permits, stainless installation, Ansul integration, and ongoing cleaning under one roof—with a 100% Pass Inspection Guarantee.',
          bullets: [
            'Single point of accountability from blueprint and permits to final Fire Marshal sign-off.',
            'Stocked local fleet in Indianapolis for replacement UL baffle filters, Class K extinguishers, and emergency rooftop fan repairs.',
          ],
        },
      ],
    };

    if (publishImmediately) {
      setBlogs((prev) => [newPost, ...prev]);
      notify('Local SEO article generated & published live to /blog.');
    }
    return newPost;
  };

  const addLead: IndyContextValue['addLead'] = (leadInput) => {
    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const record: LeadRecord = {
      ...leadInput,
      id: `LD-${Math.floor(1045 + Math.random() * 8900)}`,
      createdAt: stamp,
      status: 'New',
    };
    setLeads((prev) => [record, ...prev]);
    return record;
  };

  const updateLeadStatus = (id: string, status: LeadStatus) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    notify(`Lead ${id} updated to "${status}".`);
  };

  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    notify('Lead record deleted.');
  };

  const addToCart = (itemId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.itemId === itemId);
      if (existing) {
        return prev.map((e) => (e.itemId === itemId ? { ...e, qty: e.qty + qty } : e));
      }
      return [...prev, { itemId, qty }];
    });
    const prod = catalog.find((c) => c.id === itemId);
    notify(
      lang === 'es'
        ? `Agregado al pedido: ${prod?.nameEs ?? 'Artículo'}`
        : `Added to order request: ${prod?.nameEn ?? 'Item'}`
    );
  };

  const updateCartQty = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) => prev.map((e) => (e.itemId === itemId ? { ...e, qty } : e)));
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((e) => e.itemId !== itemId));
  };

  const clearCart = () => setCart([]);

  const openQuoteModal = (serviceName = '') => {
    setQuotePreselectService(serviceName);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setQuoteModalOpen(false);
  };

  const resetAllData = () => {
    setSettings(INITIAL_SETTINGS);
    setServices(INITIAL_SERVICES);
    setCatalog(INITIAL_CATALOG);
    setProjects(INITIAL_PROJECTS);
    setTeam(INITIAL_TEAM);
    setReviews(INITIAL_REVIEWS);
    setBlogs(INITIAL_BLOGS);
    setLeads(INITIAL_LEADS);
    setCart([]);
    notify('All workspace data restored to factory defaults.');
  };

  return (
    <IndyContext.Provider
      value={{
        lang,
        setLang,
        t,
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
        addLead,
        updateLeadStatus,
        deleteLead,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartDrawerOpen,
        setCartDrawerOpen,
        quoteModalOpen,
        quotePreselectService,
        openQuoteModal,
        closeQuoteModal,
        toast,
        notify,
        resetAllData,
      }}
    >
      {children}
    </IndyContext.Provider>
  );
}

export function useIndy() {
  const ctx = useContext(IndyContext);
  if (!ctx) throw new Error('useIndy must be used inside IndyProvider');
  return ctx;
}
