import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Heart,
  Image as ImageIcon,
  Instagram,
  Mail,
  MapPin,
  Minus,
  Plus,
  Save,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Type,
} from "lucide-react";

/**
 * Lava Cookies — single-file site + in-page editor (no framer-motion)
 * - Premium menu cards
 * - Sticky mobile order button
 * - Hero supports image OR video URL
 * - All visible text editable via Copy tab
 * - Fonts + weight sliders + letter spacing
 * - Drag & drop uploads (Cloudinary optional, local fallback)
 *
 * NOTE:
 * - Tailwind is assumed available (Vite template doesn't include Tailwind by default).
 *   This file still looks good without Tailwind, but to match the styling, install Tailwind.
 */

const STORAGE_KEY = "lavaCookiesSite_v6";

const GOOGLE_FONT_PRESETS = [
  {
    label: "Inter (Clean)",
    family: "Inter",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap",
  },
  {
    label: "Poppins (Modern)",
    family: "Poppins",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap",
  },
  {
    label: "Montserrat (Bold)",
    family: "Montserrat",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap",
  },
  {
    label: "Playfair Display (Luxury)",
    family: "Playfair Display",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&display=swap",
  },
  {
    label: "DM Serif Display (Artisan)",
    family: "DM Serif Display",
    importUrl:
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap",
  },
  {
    label: "Lora (Cozy)",
    family: "Lora",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&display=swap",
  },
];

const DEFAULT_SITE = {
  brand: {
    lava: "#E53935",
    cocoa: "#2B1B14",
    cream: "#FFF6EC",
    ink: "#111827",
    darkBg: "#0B0B0B",
  },

  copy: {
    navMenu: "Menu",
    navGallery: "Gallery",
    navOrder: "Order",

    heroPickupPillPrefix: "Pickup windows:",

    pickupDetailsTitle: "Pickup details",
    popularTitle: "Popular",

    menuEyebrow: "Menu",
    menuTitle: "Our cookies",
    menuSubtitle: "Search flavors and tap checkout to order everything in one place.",
    menuSearchPlaceholder: "Search cookies…",
    menuShownSuffix: "shown",
    menuNoImage: "Add an image URL in Edit mode",
    menuCheckoutBtn: "Checkout",

    galleryEyebrow: "Gallery",
    galleryTitle: "Cookie pics",
    gallerySubtitle: "Replace placeholders with your real photos in Edit mode.",

    reviewsEyebrow: "Love",
    reviewsTitle: "What people say",
    reviewsSubtitle: "Drop your best reviews here — social proof sells.",

    orderEyebrow: "Order",
    orderTitle: "Order for local pickup",
    orderSubtitle: "One checkout link for everything. Add pickup details below.",
    orderCardTitle: "Checkout",
    orderCardSubtitle: "Tap below to order — we’ll confirm your pickup window.",
    orderOpenCheckout: "Open Checkout",
    orderInstagram: "Instagram DM",
    orderEmailLabel: "Email:",

    pickupCardTitle: "Pickup",
    pickupHoursLabel: "Hours",
    pickupMapBtn: "Open map",

    faqEyebrow: "FAQ",
    faqTitle: "Quick answers",

    footerInstagram: "Instagram",
    footerEmail: "Email",

    editBtnOpen: "Edit",
    editBtnClose: "Close",

    editorTitle: "Edit Lava Cookies",
    editorSubtitle: "Autosaves to this browser",

    exportSettings: "Export Settings",
    exportTip:
      "Export copies your settings to clipboard (if allowed) and downloads a JSON file.",

    exportModalTitle: "Exported settings",
    exportModalSubtitle: "Paste JSON here to import, or copy/download it.",
    exportModalCopy: "Copy JSON",
    exportModalImport: "Import JSON",
    exportModalDefaults: "Load Defaults",

    resetAll: "Reset everything",

    mobileOrderTextDefault: "Order Now",
  },

  announcement: {
    enabled: true,
    text: "🔥 Holiday pickup windows now open — order 24h ahead for best availability.",
    ctaText: "Order now",
    ctaHref: "#order",
  },

  header: {
    name: "Lava Cookies",
    tagline: "Gooey lava cookies — baked fresh for local pickup",
    titleRole: "heading", // heading | body | ui
    titleColor: "#111827",
    titleSize: 34,
  },

  hero: {
    enabled: true,
    mediaType: "image", // image | video
    imageUrl:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1600&q=70",
    videoUrl: "",
    videoPosterUrl: "",
    overlayOpacity: 0.78,
    eyebrow: "Small-batch • Local pickup",
    headline: "Molten-centered cookies that hit different.",
    subhead:
      "Warm, rich, and made fresh. Choose your box, checkout once, and we’ll confirm your pickup window.",
  },

  ctas: {
    primaryText: "Order for Pickup",
    primaryHref: "#order",
    secondaryText: "See the Menu",
    secondaryHref: "#menu",
  },

  mobileCta: {
    enabled: true,
    text: "Order Now",
    href: "#order",
  },

  about:
    "Lava Cookies specializes in rich, gooey cookies with molten centers. Perfect for gifts, parties, or late-night cravings — order ahead for easy local pickup.",

  orderLinks: {
    squareCheckoutLink: "https://square.link/u/YOUR_LINK",
    instagramLink: "https://instagram.com/yourhandle",
    email: "orders@lavacookies.com",
  },

  pickup: {
    area: "Local pickup only",
    addressLine: "Pickup Location: (add your address or meetup spot)",
    hours: "Fri–Sun • 12pm–7pm",
    notes: "Need a different time? Message us — we’ll try to make it work.",
    mapLink: "https://maps.google.com/?q=Your+Pickup+Location",
  },

  highlights: [
    {
      title: "Baked Fresh",
      desc: "Small-batch cookies baked fresh so they’re warm and gooey at pickup.",
      icon: "sparkles",
    },
    {
      title: "Molten Center",
      desc: "Signature lava-style fillings that melt the moment you bite in.",
      icon: "heart",
    },
    {
      title: "Pickup Ready",
      desc: "Order ahead and pick up locally — quick, simple, and delicious.",
      icon: "shield",
    },
  ],

  menu: [
    {
      title: "Chocolate Lava Cookie",
      price: "$4 each • $22 / 6-pack",
      description: "Crispy edges, soft center, and a warm molten chocolate core.",
      tags: ["Best Seller", "Chocolate"],
      image:
        "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1200&q=70",
    },
    {
      title: "Red Velvet Lava",
      price: "$4 each • $22 / 6-pack",
      description: "Red velvet cookie stuffed with creamy chocolate filling.",
      tags: ["Fan Favorite"],
      image:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=70",
    },
    {
      title: "Classic Chocolate Chip",
      price: "$3.50 each • $19 / 6-pack",
      description: "Classic, gooey chocolate chip — simple and unbeatable.",
      tags: ["Classic"],
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=70",
    },
    {
      title: "Build-a-Box (Custom)",
      price: "Starting at $22",
      description:
        "Choose your flavors and we’ll pack a beautiful box for gifting or events.",
      tags: ["Custom", "Gifts"],
      image:
        "https://images.unsplash.com/photo-1586985289688-ca3cf47d3f5e?auto=format&fit=crop&w=1200&q=70",
    },
  ],

  gallery: [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=70",
    "https://images.unsplash.com/photo-1606755962773-0f0b353dc8a8?auto=format&fit=crop&w=1200&q=70",
    "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?auto=format&fit=crop&w=1200&q=70",
    "https://images.unsplash.com/photo-1511381939415-c1c3a5a0b4f1?auto=format&fit=crop&w=1200&q=70",
    "https://images.unsplash.com/photo-1541976076758-347942db197b?auto=format&fit=crop&w=1200&q=70",
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=70",
  ],

  socialProof: {
    enabled: true,
    rating: "4.9",
    countText: "(120+ local orders)",
    blurb: "People keep coming back for the molten center.",
  },

  testimonials: [
    {
      name: "Ayesha",
      text: "The chocolate lava cookie is unreal. Warm center, perfect edges.",
      stars: 5,
    },
    {
      name: "Hassan",
      text: "Pickup was smooth and the box looked premium. Great for gifting.",
      stars: 5,
    },
    {
      name: "Mina",
      text: "Red velvet lava is my favorite — gooey and not too sweet.",
      stars: 5,
    },
  ],

  faq: [
    {
      q: "How far ahead should I order?",
      a: "24 hours is best. Same-day might be possible if we have availability — DM us.",
    },
    {
      q: "Do you offer allergy-friendly options?",
      a: "We can’t guarantee allergen-free. Ask and we’ll tell you what’s in each cookie.",
    },
    {
      q: "How do I keep them gooey?",
      a: "Warm for 8–12 seconds in the microwave for that fresh lava center.",
    },
  ],

  footer: {
    line1: "Local pickup • Fresh-baked • One-link checkout",
    line2: "DM us for catering and custom boxes.",
  },

  typography: {
    global: {
      heading: {
        preset: "Playfair Display",
        customName: "",
        customUrl: "",
        weight: 900,
        letterSpacing: -0.02,
      },
      body: {
        preset: "Inter",
        customName: "",
        customUrl: "",
        weight: 500,
        letterSpacing: 0,
      },
      ui: {
        preset: "Inter",
        customName: "",
        customUrl: "",
        weight: 800,
        letterSpacing: -0.01,
      },
    },
    sections: {
      hero: { enabled: false, headingPreset: "", bodyPreset: "" },
      menu: { enabled: false, headingPreset: "", bodyPreset: "" },
      gallery: { enabled: false, headingPreset: "", bodyPreset: "" },
      reviews: { enabled: false, headingPreset: "", bodyPreset: "" },
      order: { enabled: false, headingPreset: "", bodyPreset: "" },
      faq: { enabled: false, headingPreset: "", bodyPreset: "" },
      footer: { enabled: false, headingPreset: "", bodyPreset: "" },
    },
  },
};

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function safeArray(v) {
  return Array.isArray(v) ? v : [];
}

function deepClone(obj) {
  if (typeof structuredClone === "function") return structuredClone(obj);
  return JSON.parse(JSON.stringify(obj));
}

function clamp(n, min, max) {
  const x = Number(n);
  if (!Number.isFinite(x)) return min;
  return Math.max(min, Math.min(max, x));
}

// Upload helpers
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8MB
const MAX_VIDEO_BYTES = 40 * 1024 * 1024; // 40MB

// Cloudinary (optional) — only used if env vars exist
const CLOUDINARY_CLOUD_NAME = (import.meta?.env?.VITE_CLOUDINARY_CLOUD_NAME || "").trim();
const CLOUDINARY_UPLOAD_PRESET = (import.meta?.env?.VITE_CLOUDINARY_UPLOAD_PRESET || "").trim();
const CLOUDINARY_FOLDER = (import.meta?.env?.VITE_CLOUDINARY_FOLDER || "lava-cookies").trim();

function bytesLabel(n) {
  const x = Number(n || 0);
  if (x < 1024) return `${x}B`;
  if (x < 1024 * 1024) return `${(x / 1024).toFixed(1)}KB`;
  return `${(x / (1024 * 1024)).toFixed(1)}MB`;
}

function isImageFile(file) {
  return !!file && /^image\//.test(file.type);
}
function isVideoFile(file) {
  return !!file && (/^video\//.test(file.type) || file.type === "image/gif");
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ""));
    r.onerror = () => reject(new Error("Failed to read file"));
    r.readAsDataURL(file);
  });
}

async function uploadToCloudinary(file, resourceType) {
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error(
      "Cloudinary not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET."
    );
  }

  const rt = resourceType === "video" ? "video" : "image";
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(CLOUDINARY_CLOUD_NAME)}/${rt}/upload`;

  const fd = new FormData();
  fd.append("file", file);
  fd.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  if (CLOUDINARY_FOLDER) fd.append("folder", CLOUDINARY_FOLDER);

  const res = await fetch(endpoint, { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Upload failed (${res.status})`;
    throw new Error(msg);
  }
  return String(data.secure_url || data.url || "");
}

async function storeMedia(file, kind) {
  const wantCloudinary = !!(CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET);
  if (wantCloudinary) return await uploadToCloudinary(file, kind);
  return await fileToDataUrl(file);
}

function mergeLoaded(parsed) {
  const p = parsed || {};
  return {
    ...DEFAULT_SITE,
    ...p,
    brand: { ...DEFAULT_SITE.brand, ...(p.brand || {}) },
    copy: { ...DEFAULT_SITE.copy, ...(p.copy || {}) },
    announcement: { ...DEFAULT_SITE.announcement, ...(p.announcement || {}) },
    header: { ...DEFAULT_SITE.header, ...(p.header || {}) },
    hero: { ...DEFAULT_SITE.hero, ...(p.hero || {}) },
    ctas: { ...DEFAULT_SITE.ctas, ...(p.ctas || {}) },
    mobileCta: { ...DEFAULT_SITE.mobileCta, ...(p.mobileCta || {}) },
    orderLinks: { ...DEFAULT_SITE.orderLinks, ...(p.orderLinks || {}) },
    pickup: { ...DEFAULT_SITE.pickup, ...(p.pickup || {}) },
    socialProof: { ...DEFAULT_SITE.socialProof, ...(p.socialProof || {}) },
    footer: { ...DEFAULT_SITE.footer, ...(p.footer || {}) },
    typography: {
      ...DEFAULT_SITE.typography,
      ...(p.typography || {}),
      global: {
        ...DEFAULT_SITE.typography.global,
        ...((p.typography || {}).global || {}),
        heading: {
          ...DEFAULT_SITE.typography.global.heading,
          ...(((p.typography || {}).global || {}).heading || {}),
        },
        body: {
          ...DEFAULT_SITE.typography.global.body,
          ...(((p.typography || {}).global || {}).body || {}),
        },
        ui: {
          ...DEFAULT_SITE.typography.global.ui,
          ...(((p.typography || {}).global || {}).ui || {}),
        },
      },
      sections: {
        ...DEFAULT_SITE.typography.sections,
        ...((p.typography || {}).sections || {}),
      },
    },
    highlights: safeArray(p.highlights).length ? safeArray(p.highlights) : DEFAULT_SITE.highlights,
    menu: safeArray(p.menu).length ? safeArray(p.menu) : DEFAULT_SITE.menu,
    gallery: safeArray(p.gallery).length ? safeArray(p.gallery) : DEFAULT_SITE.gallery,
    testimonials: safeArray(p.testimonials).length ? safeArray(p.testimonials) : DEFAULT_SITE.testimonials,
    faq: safeArray(p.faq).length ? safeArray(p.faq) : DEFAULT_SITE.faq,
  };
}

function loadSite() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE;
    return mergeLoaded(JSON.parse(raw));
  } catch {
    return DEFAULT_SITE;
  }
}
function saveSite(site) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(site));
  } catch {
    // ignore
  }
}

function filterMenu(items, query) {
  const safeItems = safeArray(items);
  const q = String(query || "").trim().toLowerCase();
  if (!q) return safeItems;
  return safeItems.filter((p) => {
    const title = p?.title ?? "";
    const desc = p?.description ?? "";
    const tags = Array.isArray(p?.tags) ? p.tags.join(" ") : "";
    const hay = `${title} ${desc} ${tags}`.toLowerCase();
    return hay.includes(q);
  });
}

function IconForHighlight({ name }) {
  const n = String(name || "").toLowerCase();
  const cls = "h-4 w-4";
  if (n === "heart") return <Heart className={cls} />;
  if (n === "shield") return <Shield className={cls} />;
  return <Sparkles className={cls} />;
}

function Pill({ children, tone = "neutral" }) {
  const styles =
    tone === "lava"
      ? "border-[color-mix(in_oklab,var(--lava)_30%,transparent)] bg-white/70 text-[color:var(--ink)]"
      : "border-zinc-200 bg-white/70 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200";

  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur font-ui",
        styles
      )}
    >
      {children}
    </span>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={cx(
        "rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950",
        className
      )}
    >
      {children}
    </div>
  );
}

function PremiumCard({ children, className = "", ...props }) {
  return (
    <div
      {...props}
      className={cx(
        "group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(800px circle at var(--mx,50%) var(--my,30%), color-mix(in oklab, var(--lava) 22%, transparent), transparent 60%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, right }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-ui">
            {eyebrow}
          </div>
        ) : null}
        <h2 className="text-2xl font-extrabold tracking-tight text-[color:var(--ink)] dark:text-zinc-100 font-heading">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-300 font-body">
            {subtitle}
          </p>
        ) : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

function GradientBg() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -left-28 -top-28 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--lava) 20%, transparent)" }}
      />
      <div
        className="absolute -right-28 top-10 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--cocoa) 12%, transparent)" }}
      />
    </div>
  );
}

function presetImportUrlsForSite(site) {
  const wanted = new Set();
  const g = site?.typography?.global;
  const s = site?.typography?.sections;

  const addPreset = (family) => {
    const f = String(family || "").trim();
    if (!f) return;
    const preset = GOOGLE_FONT_PRESETS.find((p) => p.family === f);
    if (preset?.importUrl) wanted.add(preset.importUrl);
  };

  addPreset(g?.heading?.preset);
  addPreset(g?.body?.preset);
  addPreset(g?.ui?.preset);

  for (const k of Object.keys(s || {})) {
    const sec = s?.[k];
    if (!sec?.enabled) continue;
    addPreset(sec.headingPreset);
    addPreset(sec.bodyPreset);
  }
  return Array.from(wanted);
}

function fontFamilyFromRole(role) {
  const preset = String(role?.preset || "").trim();
  const customName = String(role?.customName || "").trim();
  if (customName) return customName;
  return preset || "Inter";
}

function sectionVars(site, sectionKey) {
  const global = site?.typography?.global || {};
  const sec = (site?.typography?.sections || {})[sectionKey] || {};
  const use = !!sec.enabled;

  const headingRole = global.heading || {};
  const bodyRole = global.body || {};
  const uiRole = global.ui || {};

  const headingFamily =
    use && sec.headingPreset ? sec.headingPreset : fontFamilyFromRole(headingRole);
  const bodyFamily =
    use && sec.bodyPreset ? sec.bodyPreset : fontFamilyFromRole(bodyRole);
  const uiFamily = fontFamilyFromRole(uiRole);

  const headingWeight = clamp(headingRole.weight, 100, 950);
  const bodyWeight = clamp(bodyRole.weight, 100, 950);
  const uiWeight = clamp(uiRole.weight, 100, 950);

  const headingLS = clamp(headingRole.letterSpacing, -0.12, 0.2);
  const bodyLS = clamp(bodyRole.letterSpacing, -0.12, 0.2);
  const uiLS = clamp(uiRole.letterSpacing, -0.12, 0.2);

  return {
    "--font-heading": headingFamily,
    "--font-body": bodyFamily,
    "--font-ui": uiFamily,
    "--w-heading": String(headingWeight),
    "--w-body": String(bodyWeight),
    "--w-ui": String(uiWeight),
    "--ls-heading": `${headingLS}em`,
    "--ls-body": `${bodyLS}em`,
    "--ls-ui": `${uiLS}em`,
  };
}

function fontClassForRole(role) {
  if (role === "body") return "font-body";
  if (role === "ui") return "font-ui";
  return "font-heading";
}

function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [site, setSite] = useState(DEFAULT_SITE);
  const [editOpen, setEditOpen] = useState(false);
  const [query, setQuery] = useState("");

  const [activeTab, setActiveTab] = useState("Brand");
  const [exportOpen, setExportOpen] = useState(false);
  const [exportedJson, setExportedJson] = useState("");

  useEffect(() => {
    setSite(loadSite());
  }, []);

  useEffect(() => {
    saveSite(site);
  }, [site]);

  const filteredMenu = useMemo(() => filterMenu(site.menu, query), [site.menu, query]);

  const styleVars = {
    "--lava": site.brand.lava,
    "--cocoa": site.brand.cocoa,
    "--cream": site.brand.cream,
    "--ink": site.brand.ink,
    "--dark-bg": site.brand.darkBg,
    ...sectionVars(site, "global"),
  };

  const primaryBtn =
    "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm text-white shadow-sm transition hover:scale-[1.01] font-ui";
  const secondaryBtn =
    "inline-flex items-center justify-center rounded-2xl border bg-white px-5 py-3 text-sm text-[color:var(--ink)] shadow-sm transition hover:scale-[1.01] hover:bg-zinc-50 font-ui";

  function update(path, value) {
    setSite((prev) => {
      const next = deepClone(prev);
      const parts = String(path).split(".");
      let cur = next;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!cur[parts[i]]) cur[parts[i]] = {};
        cur = cur[parts[i]];
      }
      cur[parts[parts.length - 1]] = value;
      return next;
    });
  }

  function resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    setSite(DEFAULT_SITE);
    setQuery("");
  }

  async function exportSettings() {
    const json = JSON.stringify(site, null, 2);
    setExportedJson(json);
    setExportOpen(true);
    try {
      await navigator.clipboard.writeText(json);
    } catch {
      // ignore
    }
    downloadTextFile("lava-cookies-settings.json", json);
  }

  function importSettings() {
    try {
      const parsed = JSON.parse(exportedJson);
      setSite(mergeLoaded(parsed));
      setExportOpen(false);
    } catch {
      alert("Invalid JSON — please check and try again.");
    }
  }

  // Menu CRUD
  function addMenuItem() {
    setSite((prev) => ({
      ...prev,
      menu: [
        ...safeArray(prev.menu),
        { title: "New Cookie", price: "$0", description: "Describe it…", tags: ["New"], image: "" },
      ],
    }));
  }
  function removeMenuItem(index) {
    setSite((prev) => {
      const next = safeArray(prev.menu).slice();
      next.splice(index, 1);
      return { ...prev, menu: next };
    });
  }
  function updateMenuItem(index, key, value) {
    setSite((prev) => {
      const next = safeArray(prev.menu).slice();
      const item = { ...(next[index] || {}) };
      item[key] = value;
      next[index] = item;
      return { ...prev, menu: next };
    });
  }
  function updateMenuTags(index, text) {
    const tags = String(text || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    updateMenuItem(index, "tags", tags);
  }

  // Testimonials CRUD
  function addTestimonial() {
    setSite((prev) => ({
      ...prev,
      testimonials: [
        ...safeArray(prev.testimonials),
        { name: "New customer", text: "Write a short review…", stars: 5 },
      ],
    }));
  }
  function removeTestimonial(index) {
    setSite((prev) => {
      const next = safeArray(prev.testimonials).slice();
      next.splice(index, 1);
      return { ...prev, testimonials: next };
    });
  }
  function updateTestimonial(index, key, value) {
    setSite((prev) => {
      const next = safeArray(prev.testimonials).slice();
      const item = { ...(next[index] || {}) };
      item[key] = value;
      next[index] = item;
      return { ...prev, testimonials: next };
    });
  }

  const isVideoHero =
    site.hero?.enabled && String(site.hero.mediaType || "image").toLowerCase() === "video";

  const heroBgStyle =
    site.hero?.enabled && !isVideoHero && site.hero?.imageUrl
      ? {
          backgroundImage: `url(${site.hero.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : undefined;

  const overlayOpacity = clamp(site.hero?.overlayOpacity ?? 0.78, 0, 1);

  const importUrls = presetImportUrlsForSite(site);

  const tabs = [
    "Brand",
    "Theme",
    "Typography",
    "Text",
    "Announcement",
    "Hero",
    "Header",
    "Links",
    "Mobile",
    "Pickup",
    "Menu",
    "Gallery",
    "Reviews",
    "Footer",
  ];

  return (
    <div
      style={styleVars}
      className="min-h-screen bg-[var(--cream)] text-zinc-900 antialiased dark:bg-[var(--dark-bg)] dark:text-zinc-50"
    >
      <style>{`
        ${importUrls.map((u) => `@import url('${u}');`).join("\n")}

        .font-heading { font-family: var(--font-heading), ui-serif, Georgia, serif; font-weight: var(--w-heading); letter-spacing: var(--ls-heading); }
        .font-body { font-family: var(--font-body), ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; font-weight: var(--w-body); letter-spacing: var(--ls-body); }
        .font-ui { font-family: var(--font-ui), ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; font-weight: var(--w-ui); letter-spacing: var(--ls-ui); }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px);} to { opacity: 1; transform: translateY(0);} }
        .anim-fadeUp { animation: fadeUp 700ms cubic-bezier(.2,.8,.2,1) both; }
        .anim-fadeUp-2 { animation: fadeUp 900ms cubic-bezier(.2,.8,.2,1) both; }
        .anim-fadeUp-3 { animation: fadeUp 1100ms cubic-bezier(.2,.8,.2,1) both; }
      `}</style>

      {/* Announcement */}
      {site.announcement?.enabled ? (
        <div
          className="border-b border-zinc-200/70 bg-white/70 backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-950/40"
          style={{ borderColor: "color-mix(in oklab, var(--lava) 18%, transparent)" }}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between md:px-6">
            <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-200 font-ui">
              {site.announcement.text}
            </div>
            <a
              href={site.announcement.ctaHref}
              className="inline-flex items-center justify-center rounded-full px-3 py-1 text-xs text-white font-ui"
              style={{ background: "var(--cocoa)" }}
            >
              {site.announcement.ctaText} <ArrowRight className="ml-1 h-3 w-3" />
            </a>
          </div>
        </div>
      ) : null}

      {/* Header (centered title) */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-[var(--cream)]/80 backdrop-blur dark:border-zinc-800/60 dark:bg-[var(--dark-bg)]/60">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-4 md:px-6">
          <div className="text-center">
            <div
              className={cx(fontClassForRole(site.header.titleRole), "tracking-tight")}
              style={{
                color: site.header.titleColor || "var(--ink)",
                fontSize: `${clamp(site.header.titleSize ?? 34, 18, 72)}px`,
              }}
            >
              {site.header.name}
            </div>
            <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 font-body">
              {site.header.tagline}
            </div>

            <div className="mt-3 hidden items-center justify-center gap-1 md:flex font-ui">
              <a className="rounded-full px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100" href="#menu">
                {site.copy.navMenu}
              </a>
              <a className="rounded-full px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100" href="#gallery">
                {site.copy.navGallery}
              </a>
              <a className="rounded-full px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100" href="#order">
                {site.copy.navOrder}
              </a>
              <a
                href={site.orderLinks.squareCheckoutLink}
                target={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "_blank" : undefined}
                rel={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "noreferrer" : undefined}
                className="ml-2 inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm text-white shadow-sm hover:scale-[1.01]"
                style={{ background: "var(--cocoa)" }}
              >
                <ShoppingBag className="h-4 w-4" /> {site.copy.menuCheckoutBtn}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative" style={{ ...heroBgStyle, ...sectionVars(site, "hero") }}>
        {isVideoHero && site.hero?.videoUrl ? (
          <div className="absolute inset-0 overflow-hidden">
            <video
              className="h-full w-full object-cover"
              src={site.hero.videoUrl}
              poster={site.hero.videoPosterUrl || undefined}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        ) : null}

        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, color-mix(in oklab, var(--cream) ${Math.round(
              overlayOpacity * 100
            )}%, transparent), color-mix(in oklab, var(--cream) 96%, transparent))`,
          }}
        />
        <GradientBg />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-6 md:py-24">
          <div className="anim-fadeUp">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Pill tone="lava">
                <span className="inline-block h-2 w-2 rounded-full" style={{ background: "var(--lava)" }} />
                {site.hero.eyebrow}
              </Pill>
              <Pill>
                <Sparkles className="h-3.5 w-3.5" /> {site.copy.heroPickupPillPrefix} {site.pickup.hours}
              </Pill>
            </div>

            <h1 className="text-5xl tracking-tight sm:text-6xl md:text-7xl font-heading" style={{ color: "var(--ink)" }}>
              {site.hero?.enabled ? site.hero.headline : site.header.tagline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-800/80 dark:text-zinc-200 font-body">
              {site.hero?.enabled ? site.hero.subhead : site.about}
            </p>

            {site.socialProof?.enabled ? (
              <div className="mt-7 flex flex-wrap items-center gap-3 anim-fadeUp-2">
                <div className="inline-flex items-center gap-2 rounded-2xl border bg-white/70 px-4 py-2 text-sm text-zinc-900 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-50 font-ui">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-4 w-4" style={{ color: "var(--lava)" }} /> {site.socialProof.rating}
                  </span>
                  <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 font-body">
                    {site.socialProof.countText}
                  </span>
                </div>
                <div className="text-sm font-semibold text-zinc-700 dark:text-zinc-200 font-body">
                  {site.socialProof.blurb}
                </div>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3 anim-fadeUp-3">
              <a href={site.ctas.primaryHref} className={primaryBtn} style={{ background: "var(--cocoa)" }}>
                {site.ctas.primaryText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href={site.ctas.secondaryHref}
                className={secondaryBtn}
                style={{ borderColor: "color-mix(in oklab, var(--lava) 22%, transparent)" }}
              >
                {site.ctas.secondaryText}
              </a>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {safeArray(site.highlights).map((h) => (
                <Card key={h.title} className="p-4">
                  <div className="mb-2 inline-flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-200 font-ui">
                    <span
                      className="grid h-7 w-7 place-items-center rounded-2xl"
                      style={{ background: "color-mix(in oklab, var(--lava) 15%, white)" }}
                    >
                      <IconForHighlight name={h.icon} />
                    </span>
                    <span style={{ color: "var(--ink)" }}>{h.title}</span>
                  </div>
                  <div className="text-sm leading-6 text-zinc-600 dark:text-zinc-300 font-body">{h.desc}</div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden anim-fadeUp-2">
            <div className="p-6">
              <div className="text-sm text-[color:var(--ink)] font-ui">{site.copy.pickupDetailsTitle}</div>
              <div className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300 font-body">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4" style={{ color: "var(--lava)" }} />
                  <div>
                    <div className="font-ui">{site.pickup.area}</div>
                    <div className="text-zinc-600 dark:text-zinc-300">{site.pickup.addressLine}</div>
                  </div>
                </div>
                <div className="text-zinc-600 dark:text-zinc-300">{site.pickup.notes}</div>
              </div>

              <div className="mt-6 grid gap-3">
                <a
                  href={site.orderLinks.squareCheckoutLink}
                  target={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "_blank" : undefined}
                  rel={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "noreferrer" : undefined}
                  className={cx(primaryBtn, "w-full")}
                  style={{ background: "var(--lava)" }}
                >
                  {site.copy.orderOpenCheckout}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a
                  href={site.orderLinks.instagramLink}
                  target={site.orderLinks.instagramLink?.startsWith("http") ? "_blank" : undefined}
                  rel={site.orderLinks.instagramLink?.startsWith("http") ? "noreferrer" : undefined}
                  className={cx(secondaryBtn, "w-full")}
                  style={{ borderColor: "color-mix(in oklab, var(--lava) 22%, transparent)" }}
                >
                  {site.copy.orderInstagram}
                </a>
                <a href={`mailto:${site.orderLinks.email}`} className="text-center text-sm font-ui" style={{ color: "var(--cocoa)" }}>
                  {site.orderLinks.email}
                </a>
              </div>
            </div>

            <div className="border-t border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-[var(--dark-bg)]">
              <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-ui">
                {site.copy.popularTitle}
              </div>
              <div className="mt-3 grid gap-3">
                {safeArray(site.menu)
                  .slice(0, 3)
                  .map((m) => (
                    <div
                      key={m.title}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <div>
                        <div className="text-sm text-[color:var(--ink)] font-ui">{m.title}</div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 font-body">{m.price}</div>
                      </div>
                      <Check className="h-5 w-5" style={{ color: "var(--lava)" }} />
                    </div>
                  ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="mx-auto max-w-6xl px-4 py-12 md:px-6" style={sectionVars(site, "menu")}>
        <SectionHeading
          eyebrow={site.copy.menuEyebrow}
          title={site.copy.menuTitle}
          subtitle={site.copy.menuSubtitle}
          right={
            <div className="flex items-center gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={site.copy.menuSearchPlaceholder}
                className="w-full max-w-[280px] rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-ui text-[color:var(--ink)] shadow-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400"
                style={{ borderColor: "color-mix(in oklab, var(--lava) 20%, transparent)" }}
              />
              <Pill>
                {filteredMenu.length} {site.copy.menuShownSuffix}
              </Pill>
            </div>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {filteredMenu.map((item, idx) => (
            <PremiumCard
              key={`${item.title}-${idx}`}
              className="overflow-hidden"
              onMouseMove={(e) => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                const mx = ((e.clientX - r.left) / r.width) * 100;
                const my = ((e.clientX - r.left) / r.width) * 0 + ((e.clientY - r.top) / r.height) * 100;
                el.style.setProperty("--mx", `${mx}%`);
                el.style.setProperty("--my", `${my}%`);
              }}
            >
              <div className="relative">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={String(item.title || "Cookie")}
                    className="h-60 w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="grid h-60 w-full place-items-center bg-zinc-100 text-zinc-500">
                    <div className="flex items-center gap-2 text-sm font-ui">
                      <ImageIcon className="h-5 w-5" /> {site.copy.menuNoImage}
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
                <div
                  className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs text-white shadow-sm font-ui"
                  style={{ background: "var(--lava)" }}
                >
                  {item.price}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-lg text-[color:var(--ink)] font-heading">{item.title}</div>
                    <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300 font-body">
                      {item.description}
                    </p>
                  </div>
                  <a
                    href={site.orderLinks.squareCheckoutLink}
                    target={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "_blank" : undefined}
                    rel={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "noreferrer" : undefined}
                    className="shrink-0 rounded-2xl px-4 py-2 text-sm text-white shadow-sm transition hover:scale-[1.01] font-ui"
                    style={{ background: "var(--cocoa)" }}
                  >
                    {site.copy.menuCheckoutBtn}
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {safeArray(item.tags).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 font-ui"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </PremiumCard>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-4 py-12 md:px-6" style={sectionVars(site, "gallery")}>
        <SectionHeading
          eyebrow={site.copy.galleryEyebrow}
          title={site.copy.galleryTitle}
          subtitle={site.copy.gallerySubtitle}
        />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {safeArray(site.gallery).map((src, idx) => (
            <PremiumCard key={`${src}-${idx}`} className="overflow-hidden">
              {String(src || "").match(/\.(mp4|webm)$/i) ? (
                <video className="h-56 w-full object-cover" src={src} controls />
              ) : (
                <img src={src} alt={`Gallery ${idx + 1}`} className="h-56 w-full object-cover" loading="lazy" />
              )}
            </PremiumCard>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6" style={sectionVars(site, "reviews")}>
        <SectionHeading
          eyebrow={site.copy.reviewsEyebrow}
          title={site.copy.reviewsTitle}
          subtitle={site.copy.reviewsSubtitle}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {safeArray(site.testimonials).map((t, idx) => (
            <PremiumCard key={`${t.name}-${idx}`} className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-[color:var(--ink)] font-ui">{t.name}</div>
                <div className="inline-flex items-center gap-1">
                  {Array.from({ length: clamp(Number(t.stars || 5), 1, 5) }).map((_, i) => (
                    <Star key={i} className="h-4 w-4" style={{ color: "var(--lava)" }} />
                  ))}
                </div>
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300 font-body">“{t.text}”</div>
            </PremiumCard>
          ))}
        </div>
      </section>

      {/* Order */}
      <section id="order" className="mx-auto max-w-6xl px-4 py-12 md:px-6" style={sectionVars(site, "order")}>
        <SectionHeading eyebrow={site.copy.orderEyebrow} title={site.copy.orderTitle} subtitle={site.copy.orderSubtitle} />

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="p-6 md:col-span-2">
            <div className="text-sm text-[color:var(--ink)] font-ui">{site.copy.orderCardTitle}</div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 font-body">{site.copy.orderCardSubtitle}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={site.orderLinks.squareCheckoutLink}
                target={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "_blank" : undefined}
                rel={site.orderLinks.squareCheckoutLink?.startsWith("http") ? "noreferrer" : undefined}
                className={primaryBtn}
                style={{ background: "var(--lava)" }}
              >
                {site.copy.orderOpenCheckout}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href={site.orderLinks.instagramLink}
                target={site.orderLinks.instagramLink?.startsWith("http") ? "_blank" : undefined}
                rel={site.orderLinks.instagramLink?.startsWith("http") ? "noreferrer" : undefined}
                className={secondaryBtn}
                style={{ borderColor: "color-mix(in oklab, var(--lava) 22%, transparent)" }}
              >
                {site.copy.orderInstagram}
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-[var(--dark-bg)] dark:text-zinc-300 font-body">
              <span className="font-ui" style={{ color: "var(--ink)" }}>
                {site.copy.orderEmailLabel}
              </span>{" "}
              <a className="font-ui" style={{ color: "var(--cocoa)" }} href={`mailto:${site.orderLinks.email}`}>
                {site.orderLinks.email}
              </a>
            </div>
          </Card>

          <Card className="p-6">
            <div className="text-sm text-[color:var(--ink)] font-ui">{site.copy.pickupCardTitle}</div>
            <div className="mt-4 space-y-3 text-sm text-zinc-700 dark:text-zinc-300 font-body">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4" style={{ color: "var(--lava)" }} />
                <div>
                  <div className="font-ui">{site.pickup.area}</div>
                  <div className="text-zinc-600 dark:text-zinc-300">{site.pickup.addressLine}</div>
                </div>
              </div>
              <div>
                <div className="font-ui">{site.copy.pickupHoursLabel}</div>
                <div className="text-zinc-600 dark:text-zinc-300">{site.pickup.hours}</div>
              </div>
              <div className="text-zinc-600 dark:text-zinc-300">{site.pickup.notes}</div>

              <a
                href={site.pickup.mapLink}
                target={site.pickup.mapLink?.startsWith("http") ? "_blank" : undefined}
                rel={site.pickup.mapLink?.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center justify-center rounded-2xl border bg-white px-4 py-3 text-sm text-[color:var(--ink)] shadow-sm hover:bg-zinc-50 font-ui"
                style={{ borderColor: "color-mix(in oklab, var(--lava) 22%, transparent)" }}
              >
                {site.copy.pickupMapBtn}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6" style={sectionVars(site, "faq")}>
        <SectionHeading eyebrow={site.copy.faqEyebrow} title={site.copy.faqTitle} />
        <div className="grid gap-4 md:grid-cols-2">
          {safeArray(site.faq).map((f) => (
            <Card key={f.q} className="p-6">
              <div className="text-sm text-[color:var(--ink)] font-ui">{f.q}</div>
              <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 font-body">{f.a}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800" style={sectionVars(site, "footer")}>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2 md:px-6">
          <div>
            <div className="text-sm text-[color:var(--ink)] font-ui">{site.header.name}</div>
            <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 font-body">{site.footer.line1}</div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300 font-body">{site.footer.line2}</div>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <div className="text-sm text-zinc-600 dark:text-zinc-300 font-body">
              © {new Date().getFullYear()} {site.header.name}
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={site.orderLinks.instagramLink}
                target={site.orderLinks.instagramLink?.startsWith("http") ? "_blank" : undefined}
                rel={site.orderLinks.instagramLink?.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 font-ui"
              >
                <Instagram className="h-4 w-4" /> {site.copy.footerInstagram}
              </a>
              <a
                href={`mailto:${site.orderLinks.email}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 font-ui"
              >
                <Mail className="h-4 w-4" /> {site.copy.footerEmail}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky mobile Order button */}
      {site.mobileCta?.enabled ? (
        <div className="fixed bottom-4 left-0 right-0 z-40 px-4 sm:hidden">
          <a
            href={site.mobileCta.href || "#order"}
            className="flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-4 text-base text-white shadow-lg font-ui"
            style={{ background: "var(--cocoa)" }}
          >
            <ShoppingBag className="h-5 w-5" /> {site.mobileCta.text || site.copy.mobileOrderTextDefault}
          </a>
        </div>
      ) : null}

      {/* Edit button */}
      <button
        onClick={() => setEditOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 rounded-2xl px-4 py-3 text-sm text-white shadow-lg hover:scale-[1.01] font-ui"
        style={{ background: "var(--lava)" }}
      >
        {editOpen ? site.copy.editBtnClose : site.copy.editBtnOpen}
      </button>

      {/* Editor drawer */}
      <div
        className={cx(
          "fixed right-0 top-0 z-50 h-full w-full max-w-[460px] border-l border-zinc-200 bg-white shadow-2xl transition-transform dark:border-zinc-800 dark:bg-zinc-950",
          editOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div>
            <div className="text-sm text-[color:var(--ink)] font-ui">{site.copy.editorTitle}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 font-body">{site.copy.editorSubtitle}</div>
          </div>
          <button
            onClick={() => setEditOpen(false)}
            className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 font-ui"
          >
            {site.copy.editBtnClose}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 px-5 pt-4">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={cx(
                "rounded-full border px-3 py-2 text-xs font-ui",
                activeTab === t
                  ? "text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              )}
              style={activeTab === t ? { background: "var(--cocoa)" } : undefined}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="h-[calc(100%-128px)] overflow-y-auto px-5 pb-6 pt-4">
          {activeTab === "Brand" ? (
            <div className="space-y-4">
              <EditorRow label="Lava (accent)" right={<ColorInput value={site.brand.lava} onChange={(v) => update("brand.lava", v)} />} />
              <EditorRow label="Cocoa (primary)" right={<ColorInput value={site.brand.cocoa} onChange={(v) => update("brand.cocoa", v)} />} />
              <EditorRow label="Cream (background)" right={<ColorInput value={site.brand.cream} onChange={(v) => update("brand.cream", v)} />} />
              <EditorRow label="Ink (headings)" right={<ColorInput value={site.brand.ink} onChange={(v) => update("brand.ink", v)} />} />
              <DangerButton onClick={resetAll}>{site.copy.resetAll}</DangerButton>
            </div>
          ) : null}

          {activeTab === "Theme" ? (
            <div className="space-y-4">
              <EditorRow
                label="Dark mode background"
                right={<ColorInput value={site.brand.darkBg} onChange={(v) => update("brand.darkBg", v)} />}
              />
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-[var(--dark-bg)] dark:text-zinc-300 font-body">
                Dark mode is based on the device theme. This sets the dark background color.
              </div>
            </div>
          ) : null}

          {activeTab === "Typography" ? <TypographyEditor site={site} update={update} /> : null}
          {activeTab === "Text" ? <CopyEditor site={site} update={update} /> : null}

          {activeTab === "Announcement" ? (
            <div className="space-y-4">
              <ToggleRow
                label="Show announcement bar"
                value={!!site.announcement.enabled}
                onChange={(v) => update("announcement.enabled", v)}
              />
              <Label>Announcement text</Label>
              <TextArea value={site.announcement.text} onChange={(v) => update("announcement.text", v)} rows={3} />
              <Label>CTA text</Label>
              <TextInput value={site.announcement.ctaText} onChange={(v) => update("announcement.ctaText", v)} />
              <Label>CTA link</Label>
              <TextInput value={site.announcement.ctaHref} onChange={(v) => update("announcement.ctaHref", v)} />
            </div>
          ) : null}

          {activeTab === "Hero" ? (
            <div className="space-y-4">
              <ToggleRow label="Show hero" value={!!site.hero.enabled} onChange={(v) => update("hero.enabled", v)} />
              <Label>Eyebrow</Label>
              <TextInput value={site.hero.eyebrow} onChange={(v) => update("hero.eyebrow", v)} />
              <Label>Headline</Label>
              <TextArea value={site.hero.headline} onChange={(v) => update("hero.headline", v)} rows={2} />
              <Label>Subhead</Label>
              <TextArea value={site.hero.subhead} onChange={(v) => update("hero.subhead", v)} rows={3} />

              <Label>Media type</Label>
              <SelectInput
                value={site.hero.mediaType}
                options={["image", "video"]}
                onChange={(v) => update("hero.mediaType", v)}
              />

              {String(site.hero.mediaType) === "image" ? (
                <>
                  <Label>Hero image URL</Label>
                  <TextInput value={site.hero.imageUrl} onChange={(v) => update("hero.imageUrl", v)} />
                  <UploadDrop
                    label="Upload / drag hero image"
                    accept="image/*"
                    helper={`Under ${bytesLabel(MAX_IMAGE_BYTES)}.`}
                    onPick={async (file) => {
                      if (!file) return;
                      if (!isImageFile(file)) return alert("Please choose an image file.");
                      if (file.size > MAX_IMAGE_BYTES)
                        return alert(`Image too large (${bytesLabel(file.size)}). Try under ${bytesLabel(MAX_IMAGE_BYTES)}.`);
                      const url = await storeMedia(file, "image");
                      update("hero.imageUrl", url);
                    }}
                  />
                </>
              ) : (
                <>
                  <Label>Hero video URL (mp4/webm/gif)</Label>
                  <TextInput value={site.hero.videoUrl} onChange={(v) => update("hero.videoUrl", v)} />
                  <Label>Video poster URL (optional)</Label>
                  <TextInput value={site.hero.videoPosterUrl} onChange={(v) => update("hero.videoPosterUrl", v)} />
                </>
              )}

              <Label>Overlay opacity</Label>
              <RangeRow
                value={clamp(site.hero.overlayOpacity, 0, 1)}
                min={0}
                max={1}
                step={0.02}
                onChange={(v) => update("hero.overlayOpacity", v)}
              />
            </div>
          ) : null}

          {activeTab === "Header" ? (
            <div className="space-y-4">
              <Label>Business name</Label>
              <TextInput value={site.header.name} onChange={(v) => update("header.name", v)} />
              <Label>Tagline</Label>
              <TextInput value={site.header.tagline} onChange={(v) => update("header.tagline", v)} />
              <Label>Title font role</Label>
              <SelectInput
                value={site.header.titleRole}
                options={["heading", "body", "ui"]}
                onChange={(v) => update("header.titleRole", v)}
              />
              <EditorRow
                label="Title color"
                right={<ColorInput value={site.header.titleColor} onChange={(v) => update("header.titleColor", v)} />}
              />
              <Label>Title size</Label>
              <RangeRow
                value={clamp(site.header.titleSize, 18, 72)}
                min={18}
                max={72}
                step={1}
                onChange={(v) => update("header.titleSize", v)}
              />
            </div>
          ) : null}

          {activeTab === "Links" ? (
            <div className="space-y-4">
              <Label>Square checkout link (one link for everything)</Label>
              <TextInput value={site.orderLinks.squareCheckoutLink} onChange={(v) => update("orderLinks.squareCheckoutLink", v)} />
              <Label>Instagram link</Label>
              <TextInput value={site.orderLinks.instagramLink} onChange={(v) => update("orderLinks.instagramLink", v)} />
              <Label>Order email</Label>
              <TextInput value={site.orderLinks.email} onChange={(v) => update("orderLinks.email", v)} />
            </div>
          ) : null}

          {activeTab === "Mobile" ? (
            <div className="space-y-4">
              <ToggleRow label="Sticky mobile Order button" value={!!site.mobileCta.enabled} onChange={(v) => update("mobileCta.enabled", v)} />
              <Label>Button text</Label>
              <TextInput value={site.mobileCta.text} onChange={(v) => update("mobileCta.text", v)} />
              <Label>Button link (e.g. #order or your Square link)</Label>
              <TextInput value={site.mobileCta.href} onChange={(v) => update("mobileCta.href", v)} />
            </div>
          ) : null}

          {activeTab === "Pickup" ? (
            <div className="space-y-4">
              <Label>Pickup area label</Label>
              <TextInput value={site.pickup.area} onChange={(v) => update("pickup.area", v)} />
              <Label>Address line</Label>
              <TextInput value={site.pickup.addressLine} onChange={(v) => update("pickup.addressLine", v)} />
              <Label>Hours</Label>
              <TextInput value={site.pickup.hours} onChange={(v) => update("pickup.hours", v)} />
              <Label>Notes</Label>
              <TextArea value={site.pickup.notes} onChange={(v) => update("pickup.notes", v)} rows={3} />
              <Label>Google Maps link</Label>
              <TextInput value={site.pickup.mapLink} onChange={(v) => update("pickup.mapLink", v)} />
            </div>
          ) : null}

          {activeTab === "Menu" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[color:var(--ink)] font-ui">Menu items</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 font-body">
                    Edit your cookie menu here (premium cards update instantly).
                  </div>
                </div>
                <button
                  onClick={addMenuItem}
                  className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-xs text-white font-ui"
                  style={{ background: "var(--cocoa)" }}
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>

              {safeArray(site.menu).map((m, idx) => (
                <MenuEditorItem
                  key={`${m.title}-${idx}`}
                  item={m}
                  index={idx}
                  onRemove={() => removeMenuItem(idx)}
                  onChange={(key, val) => updateMenuItem(idx, key, val)}
                  onTagsChange={(text) => updateMenuTags(idx, text)}
                />
              ))}
            </div>
          ) : null}

          {activeTab === "Gallery" ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-[var(--dark-bg)] dark:text-zinc-300 font-body">
                Add one URL per line. You can also upload images (local/Cloudinary).
              </div>

              <Label>Gallery URLs (one per line)</Label>
              <TextArea
                value={safeArray(site.gallery).join("\n")}
                onChange={(v) => {
                  const lines = String(v ?? "")
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean);
                  update("gallery", lines);
                }}
                rows={10}
              />

              <UploadDrop
                label="Upload / drag gallery images"
                accept="image/*"
                multiple
                helper={`Images under ${bytesLabel(MAX_IMAGE_BYTES)}.`}
                onPickMany={async (files) => {
                  const urls = [];
                  for (const file of files) {
                    if (!isImageFile(file)) continue;
                    if (file.size > MAX_IMAGE_BYTES) continue;
                    const url = await storeMedia(file, "image");
                    urls.push(url);
                  }
                  if (!urls.length) return alert("No valid images selected.");
                  update("gallery", [...safeArray(site.gallery), ...urls]);
                }}
              />
            </div>
          ) : null}

          {activeTab === "Reviews" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[color:var(--ink)] font-ui">Testimonials</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 font-body">
                    Edit reviews shown on the site.
                  </div>
                </div>
                <button
                  onClick={addTestimonial}
                  className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-xs text-white font-ui"
                  style={{ background: "var(--cocoa)" }}
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>

              {safeArray(site.testimonials).map((t, idx) => (
                <TestimonialEditorItem
                  key={`${t.name}-${idx}`}
                  item={t}
                  index={idx}
                  onRemove={() => removeTestimonial(idx)}
                  onChange={(key, val) => updateTestimonial(idx, key, val)}
                />
              ))}
            </div>
          ) : null}

          {activeTab === "Footer" ? (
            <div className="space-y-4">
              <Label>Footer line 1</Label>
              <TextInput value={site.footer.line1} onChange={(v) => update("footer.line1", v)} />
              <Label>Footer line 2</Label>
              <TextInput value={site.footer.line2} onChange={(v) => update("footer.line2", v)} />
            </div>
          ) : null}

          <div className="mt-6 grid gap-3">
            <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-[var(--dark-bg)] dark:text-zinc-300 font-body">
              <Save className="h-4 w-4" /> Saved automatically
            </div>

            <button
              onClick={exportSettings}
              className="w-full rounded-2xl px-4 py-3 text-sm text-white shadow-sm hover:scale-[1.01] font-ui"
              style={{ background: "var(--cocoa)" }}
            >
              {site.copy.exportSettings}
            </button>

            <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 font-body">{site.copy.exportTip}</div>
          </div>
        </div>
      </div>

      {/* Export / Import modal */}
      {exportOpen ? (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-3xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-base text-[color:var(--ink)] font-ui">{site.copy.exportModalTitle}</div>
                <div className="mt-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 font-body">
                  {site.copy.exportModalSubtitle}
                </div>
              </div>
              <button
                onClick={() => setExportOpen(false)}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 font-ui"
              >
                Close
              </button>
            </div>

            <textarea
              value={exportedJson}
              onChange={(e) => setExportedJson(e.target.value)}
              rows={14}
              className="mt-4 w-full resize-none rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-body text-zinc-900 shadow-sm outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            />

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(exportedJson);
                    alert("Copied to clipboard!");
                  } catch {
                    alert("Could not copy — your browser blocked clipboard access.");
                  }
                }}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 font-ui"
              >
                {site.copy.exportModalCopy}
              </button>

              <button
                onClick={importSettings}
                className="rounded-2xl px-4 py-3 text-sm text-white shadow-sm hover:scale-[1.01] font-ui"
                style={{ background: "var(--lava)" }}
              >
                {site.copy.exportModalImport}
              </button>

              <button
                onClick={() => setExportedJson(JSON.stringify(DEFAULT_SITE, null, 2))}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 font-ui"
              >
                {site.copy.exportModalDefaults}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ---------- Editor UI Components ---------- */

function Label({ children }) {
  return (
    <div className="text-xs font-ui uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{children}</div>
  );
}

function EditorRow({ label, right }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="text-sm font-ui text-zinc-700 dark:text-zinc-200">{label}</div>
      <div className="shrink-0">{right}</div>
    </div>
  );
}

function ToggleRow({ label, value, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={cx(
        "flex w-full items-center justify-between gap-3 rounded-2xl border p-4",
        value
          ? "border-[color-mix(in_oklab,var(--lava)_25%,transparent)] bg-white"
          : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
      )}
    >
      <div className="text-sm font-ui text-zinc-700 dark:text-zinc-200">{label}</div>
      <div className={cx("h-6 w-11 rounded-full p-1 transition", value ? "bg-[var(--cocoa)]" : "bg-zinc-300 dark:bg-zinc-700")}>
        <div className={cx("h-4 w-4 rounded-full bg-white transition", value ? "translate-x-5" : "translate-x-0")} />
      </div>
    </button>
  );
}

function TextInput({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-body text-zinc-900 shadow-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-600"
    />
  );
}

function TextArea({ value, onChange, rows = 4 }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className="w-full resize-none rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-body text-zinc-900 shadow-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-600"
    />
  );
}

function SelectInput({ value, options, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-ui text-zinc-900 shadow-sm outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function ColorInput({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-9 cursor-pointer rounded-xl border border-zinc-200 bg-white p-1"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-[130px] rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-ui text-zinc-800"
      />
    </div>
  );
}

function RangeRow({ value, min, max, step, onChange }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
      <div className="w-16 text-right text-xs text-zinc-600 dark:text-zinc-300 font-ui">{String(value)}</div>
    </div>
  );
}

function DangerButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-ui text-red-700 hover:bg-red-100"
    >
      {children}
    </button>
  );
}

function MenuEditorItem({ item, index, onRemove, onChange, onTagsChange }) {
  const [open, setOpen] = useState(index < 2);
  const tagsText = safeArray(item.tags).join(", ");

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between gap-3">
        <button onClick={() => setOpen((v) => !v)} className="flex min-w-0 items-center gap-2 text-left">
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          <div className="min-w-0">
            <div className="truncate text-sm text-[color:var(--ink)] font-ui">{item.title || "(untitled)"}</div>
            <div className="truncate text-xs text-zinc-500 dark:text-zinc-400 font-body">{item.price}</div>
          </div>
        </button>

        <button
          onClick={onRemove}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 font-ui"
          title="Remove"
        >
          <Minus className="h-4 w-4" /> Remove
        </button>
      </div>

      {open ? (
        <div className="mt-4 space-y-3">
          <Label>Title</Label>
          <TextInput value={item.title || ""} onChange={(v) => onChange("title", v)} />

          <Label>Price</Label>
          <TextInput value={item.price || ""} onChange={(v) => onChange("price", v)} />

          <Label>Description</Label>
          <TextArea value={item.description || ""} onChange={(v) => onChange("description", v)} rows={3} />

          <Label>Tags (comma-separated)</Label>
          <TextInput value={tagsText} onChange={(v) => onTagsChange(v)} />

          <Label>Image URL</Label>
          <TextInput value={item.image || ""} onChange={(v) => onChange("image", v)} />

          <UploadDrop
            label="Upload / drag cookie image"
            accept="image/*"
            helper={`Stores as data URL (persists + exports). Keep under ${bytesLabel(MAX_IMAGE_BYTES)}.`}
            onPick={async (file) => {
              if (!file) return;
              if (!isImageFile(file)) return alert("Please choose an image file.");
              if (file.size > MAX_IMAGE_BYTES)
                return alert(`Image too large (${bytesLabel(file.size)}). Try under ${bytesLabel(MAX_IMAGE_BYTES)}.`);
              const url = await storeMedia(file, "image");
              onChange("image", url);
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

function UploadDrop({ label, helper, accept, multiple = false, onPick, onPickMany }) {
  const [drag, setDrag] = useState(false);

  const pickFiles = async (fileList) => {
    const arr = Array.from(fileList || []).filter(Boolean);
    if (!arr.length) return;
    if (multiple) {
      if (onPickMany) await onPickMany(arr);
      else if (onPick) await onPick(arr[0]);
    } else {
      if (onPick) await onPick(arr[0]);
      else if (onPickMany) await onPickMany(arr);
    }
  };

  const usingCloudinary = !!(CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET);

  return (
    <div
      className={cx(
        "rounded-2xl border p-4 transition",
        drag
          ? "border-[color-mix(in_oklab,var(--lava)_35%,transparent)] bg-[color-mix(in_oklab,var(--lava)_10%,white)]"
          : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
      )}
      onDragEnter={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDrag(true);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDrag(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDrag(false);
      }}
      onDrop={async (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDrag(false);
        await pickFiles(e.dataTransfer?.files);
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-ui text-[color:var(--ink)]">{label}</div>
          <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 font-body">
            {helper ? helper + " " : ""}
            <span className="font-ui" style={{ color: "var(--cocoa)" }}>
              {usingCloudinary ? "Uploads go to Cloudinary (public URL)." : "No Cloudinary set — using local browser storage."}
            </span>
          </div>
        </div>

        <label
          className="inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-2 text-sm text-white shadow-sm hover:scale-[1.01] font-ui"
          style={{ background: "var(--cocoa)" }}
        >
          <input
            type="file"
            accept={accept}
            multiple={multiple}
            className="hidden"
            onChange={async (e) => {
              await pickFiles(e.target.files);
              e.target.value = "";
            }}
          />
          <ImageIcon className="h-4 w-4" /> Choose file
        </label>
      </div>

      <div className="mt-3 rounded-xl border border-dashed border-zinc-300/70 p-3 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-300 font-body">
        Drag & drop here
      </div>
    </div>
  );
}

function TestimonialEditorItem({ item, index, onRemove, onChange }) {
  const [open, setOpen] = useState(index < 3);
  const stars = Number(item.stars || 5);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between gap-3">
        <button onClick={() => setOpen((v) => !v)} className="flex min-w-0 items-center gap-2 text-left">
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          <div className="min-w-0">
            <div className="truncate text-sm text-[color:var(--ink)] font-ui">{item.name || "(name)"}</div>
            <div className="truncate text-xs text-zinc-500 dark:text-zinc-400 font-body">
              {clamp(stars, 1, 5)} stars
            </div>
          </div>
        </button>

        <button
          onClick={onRemove}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 font-ui"
          title="Remove"
        >
          <Minus className="h-4 w-4" /> Remove
        </button>
      </div>

      {open ? (
        <div className="mt-4 space-y-3">
          <Label>Name</Label>
          <TextInput value={item.name || ""} onChange={(v) => onChange("name", v)} />

          <Label>Review</Label>
          <TextArea value={item.text || ""} onChange={(v) => onChange("text", v)} rows={3} />

          <Label>Stars (1–5)</Label>
          <RangeRow
            value={clamp(Number(item.stars || 5), 1, 5)}
            min={1}
            max={5}
            step={1}
            onChange={(v) => onChange("stars", v)}
          />
        </div>
      ) : null}
    </div>
  );
}

function TypographyEditor({ site, update }) {
  const g = site.typography.global;
  const s = site.typography.sections;

  const presetFamilies = GOOGLE_FONT_PRESETS.map((p) => p.family);

  const RoleBlock = ({ title, path, icon }) => {
    const role = path === "heading" ? g.heading : path === "body" ? g.body : g.ui;

    return (
      <Card className="p-4">
        <div className="flex items-center gap-2 text-sm font-ui text-[color:var(--ink)]">
          {icon} {title}
        </div>

        <div className="mt-4 space-y-3">
          <Label>Google font preset</Label>
          <SelectInput
            value={role.preset}
            options={presetFamilies}
            onChange={(v) => update(`typography.global.${path}.preset`, v)}
          />

          <Label>Weight</Label>
          <RangeRow
            value={clamp(role.weight, 100, 950)}
            min={100}
            max={950}
            step={50}
            onChange={(v) => update(`typography.global.${path}.weight`, v)}
          />

          <Label>Letter spacing (em)</Label>
          <RangeRow
            value={clamp(role.letterSpacing, -0.12, 0.2)}
            min={-0.12}
            max={0.2}
            step={0.01}
            onChange={(v) => update(`typography.global.${path}.letterSpacing`, v)}
          />
        </div>
      </Card>
    );
  };

  const SectionOverride = ({ sectionKey, label }) => {
    const sec = s[sectionKey];
    return (
      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-ui text-[color:var(--ink)]">Section override: {label}</div>
          <button
            type="button"
            onClick={() => update(`typography.sections.${sectionKey}.enabled`, !sec.enabled)}
            className={cx(
              "rounded-full px-3 py-1 text-xs font-ui",
              sec.enabled ? "text-white" : "border border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-200"
            )}
            style={sec.enabled ? { background: "var(--cocoa)" } : undefined}
          >
            {sec.enabled ? "On" : "Off"}
          </button>
        </div>

        {sec.enabled ? (
          <div className="mt-4 space-y-3">
            <Label>Heading font for this section</Label>
            <SelectInput
              value={sec.headingPreset || g.heading.preset}
              options={presetFamilies}
              onChange={(v) => update(`typography.sections.${sectionKey}.headingPreset`, v)}
            />
            <Label>Body font for this section</Label>
            <SelectInput
              value={sec.bodyPreset || g.body.preset}
              options={presetFamilies}
              onChange={(v) => update(`typography.sections.${sectionKey}.bodyPreset`, v)}
            />
          </div>
        ) : (
          <div className="mt-3 text-xs text-zinc-500 dark:text-zinc-400 font-body">Uses global fonts</div>
        )}
      </Card>
    );
  };

  return (
    <div className="space-y-4">
      <RoleBlock title="Heading" path="heading" icon={<Type className="h-4 w-4" />} />
      <RoleBlock title="Body" path="body" icon={<Type className="h-4 w-4" />} />
      <RoleBlock title="UI / Buttons" path="ui" icon={<Type className="h-4 w-4" />} />

      <SectionOverride sectionKey="hero" label="Hero" />
      <SectionOverride sectionKey="menu" label="Menu" />
      <SectionOverride sectionKey="gallery" label="Gallery" />
      <SectionOverride sectionKey="reviews" label="Reviews" />
      <SectionOverride sectionKey="order" label="Order" />
      <SectionOverride sectionKey="faq" label="FAQ" />
      <SectionOverride sectionKey="footer" label="Footer" />
    </div>
  );
}

function CopyEditor({ site, update }) {
  const entries = Object.entries(site.copy || {});
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-[var(--dark-bg)] dark:text-zinc-300 font-body">
        Everything you see on the site is controlled here. Edit any label and it updates instantly.
      </div>

      {entries.map(([k, v]) => (
        <div key={k} className="space-y-2">
          <Label>{k}</Label>
          <TextInput value={String(v)} onChange={(nv) => update(`copy.${k}`, nv)} />
        </div>
      ))}
    </div>
  );
}

