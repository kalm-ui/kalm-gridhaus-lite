export interface NavItem {
  label: string;
  href: string;
  code: string;
}

export interface SpecMetric {
  code: string;
  label: string;
  value: string;
  note: string;
}

export interface TypefaceEntry {
  id: string;
  code: string;
  name: string;
  classification: "Grotesque" | "Mono" | "Neo-Sans";
  familyStack: string;
  weights: number[];
  stylesCount: number;
  glyphs: number;
  year: string;
  priceSingle: number;
  priceFamily: number;
  summary: string;
  sample: string;
  features: string[];
}

export interface LicenseTier {
  id: string;
  name: string;
  scope: string;
  baseMultiplier: number;
  summary: string;
  deliverables: string[];
}

export interface CommissionPhase {
  step: string;
  title: string;
  duration: string;
  detail: string;
}

export interface CorporateMetric {
  value: string;
  label: string;
}

export interface TrustPartner {
  name: string;
  sector: string;
}

export interface CertificationItem {
  code: string;
  detail: string;
}

export interface ServiceDivision {
  id: string;
  code: string;
  title: string;
  summary: string;
  tags: string[];
  href: string;
  ctaLabel: string;
  icon: "type" | "pen" | "shield" | "sliders";
}

export interface CorporateMilestone {
  year: string;
  title: string;
  summary: string;
}

export interface GlobalOffice {
  id: string;
  city: string;
  tabLabel: string;
  role: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  phoneHref: string;
  email: string;
  hours: string;
  director: string;
  directorTitle: string;
  focus: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const SITE = {
  name: "Gridhaus Foundry",
  legalName: "Gridhaus Foundry AG",
  shortName: "GRIDHAUS",
  tagline: "Independent Digital Type Foundry",
  city: "Basel, Switzerland",
  address: "St. Alban-Vorstadt 64, 4052 Basel",
  phone: "+41 61 588 04 10",
  phoneHref: "tel:+41615880410",
  registryId: "CHE-418.290.614",
  email: "desk@gridhaus-type.example",
  licensingEmail: "licensing@gridhaus-type.example",
  founded: "2019",
  catalogVersion: "Release 09.4",
  heroHeadline: "Enterprise Type Systems Engineered for Global Brands.",
  heroLead:
    "Retail type families, bespoke corporate typefaces, and perpetual global licensing built in Basel for regulated institutions.",
  heroPlateCaption: "GH-01 Master Plate — 1000 UPM · Manual TTF Hinting",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Typefaces", href: "/typefaces", code: "01" },
  { label: "Custom", href: "/custom", code: "02" },
  { label: "Licensing", href: "/licensing", code: "03" },
  { label: "About", href: "/about", code: "04" },
];

export const SPEC_LEDGER: SpecMetric[] = [
  { code: "01", label: "Catalog", value: "06 Families", note: "42 retail styles" },
  { code: "02", label: "Glyph Set", value: "840+ Glyphs", note: "Latin Extended-A" },
  { code: "03", label: "Hinting", value: "Manual TTF", note: "Crisp 11px UI render" },
  { code: "04", label: "Formats", value: "OTF / WOFF2", note: "Variable + static" },
];

export const CORPORATE_METRICS: CorporateMetric[] = [
  { value: "180+", label: "Enterprise Clients" },
  { value: "42 Styles", label: "6 Audited Families" },
  { value: "100%", label: "Perpetual EULA" },
];

export const TRUST_PARTNERS: TrustPartner[] = [
  { name: "HELVETIA BANK", sector: "Private Banking" },
  { name: "SBB WAYFINDING", sector: "Public Transit" },
  { name: "EUROMED SYSTEMS", sector: "Clinical Diagnostics" },
  { name: "NORDIC AERO", sector: "Avionics HUD" },
  { name: "MERIDIAN PRESS", sector: "Financial Media" },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { code: "ISO/IEC 27001", detail: "Information Security" },
  { code: "SOC 2 Type II", detail: "Audited Delivery" },
  { code: "WCAG AAA", detail: "Legibility Verified" },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "retail",
    code: "DIV-01",
    title: "Retail Type Systems",
    summary: "Grotesque, neo-sans, and mono families engineered for enterprise digital platforms.",
    tags: ["OTF / WOFF2", "Variable"],
    href: "/typefaces",
    ctaLabel: "Explore Catalog",
    icon: "type",
  },
  {
    id: "custom",
    code: "DIV-02",
    title: "Bespoke Corporate Type",
    summary: "Proprietary corporate typefaces and multi-script extensions crafted in Basel.",
    tags: ["Full IP", "12 Weeks"],
    href: "/custom",
    ctaLabel: "Request Brief",
    icon: "pen",
  },
  {
    id: "licensing",
    code: "DIV-03",
    title: "Enterprise Licensing",
    summary: "Perpetual workstation, self-hosted web, and OEM broadcast EULAs without telemetry.",
    tags: ["Perpetual", "Zero Beacons"],
    href: "/licensing",
    ctaLabel: "Calculate Fees",
    icon: "shield",
  },
  {
    id: "engineering",
    code: "DIV-04",
    title: "Hinting & Display QA",
    summary: "Manual TrueType hinting for trading terminals, clinical UI, and cockpit displays.",
    tags: ["11px Crisp", "Cross-OS"],
    href: "/about",
    ctaLabel: "Review Standards",
    icon: "sliders",
  },
];

export const MILESTONES: CorporateMilestone[] = [
  {
    year: "2019",
    title: "Basel Incorporation",
    summary: "Founded on St. Alban-Vorstadt; launched the GH-01 architectural grotesque.",
  },
  {
    year: "2021",
    title: "Perpetual EULA Standard",
    summary: "Replaced annual font rentals with audit-free global enterprise buyouts.",
  },
  {
    year: "2023",
    title: "ISO-27001 & Expansion",
    summary: "Earned security certification and opened Zurich and London advisory desks.",
  },
  {
    year: "2026",
    title: "Release 09.4 Platform",
    summary: "Expanded to 6 families, 42 hinted styles, and 180+ deployments.",
  },
];

export const GLOBAL_OFFICES: GlobalOffice[] = [
  {
    id: "basel",
    city: "Basel",
    tabLabel: "Basel HQ",
    role: "Global Headquarters & Engineering",
    addressLine1: "St. Alban-Vorstadt 64",
    addressLine2: "4052 Basel, Switzerland",
    phone: "+41 61 588 04 10",
    phoneHref: "tel:+41615880410",
    email: "basel@gridhaus-type.example",
    hours: "Mon–Fri · 08:30–18:00 CET",
    director: "Dr. Lukas Baumann",
    directorTitle: "Managing Partner, Type Engineering",
    focus: "Enterprise accounts, custom corporate families, and hinting QA.",
  },
  {
    id: "zurich",
    city: "Zurich",
    tabLabel: "Zurich",
    role: "Financial Services & Institutional Desk",
    addressLine1: "Bahnhofstrasse 42",
    addressLine2: "8001 Zurich, Switzerland",
    phone: "+41 44 580 19 20",
    phoneHref: "tel:+41445801920",
    email: "zurich@gridhaus-type.example",
    hours: "Mon–Fri · 08:30–18:00 CET",
    director: "Martina Keller",
    directorTitle: "Director, DACH Enterprise Licensing",
    focus: "Banking, insurance, and multi-jurisdiction perpetual EULA structuring.",
  },
  {
    id: "london",
    city: "London",
    tabLabel: "London",
    role: "EMEA Commercial & Broadcast Advisory",
    addressLine1: "14 Finsbury Square",
    addressLine2: "London EC2A 1BR, United Kingdom",
    phone: "+44 20 7946 0821",
    phoneHref: "tel:+442079460821",
    email: "london@gridhaus-type.example",
    hours: "Mon–Fri · 09:00–17:30 GMT",
    director: "Oliver Bennett",
    directorTitle: "Regional Director, UK & Northern Europe",
    focus: "Broadcast systems, publishing groups, and OEM embedded software licenses.",
  },
  {
    id: "new-york",
    city: "New York",
    tabLabel: "New York",
    role: "North America Enterprise & Legal Desk",
    addressLine1: "200 Vesey Street, Suite 2400",
    addressLine2: "New York, NY 10281, United States",
    phone: "+1 212 555 0148",
    phoneHref: "tel:+12125550148",
    email: "americas@gridhaus-type.example",
    hours: "Mon–Fri · 09:00–18:00 EST",
    director: "Claire Takahashi",
    directorTitle: "Vice President, Americas Enterprise Sales",
    focus: "Fortune 500 rollouts, brand governance audits, and custom multi-script licensing.",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Company",
    links: [
      { label: "About Gridhaus", href: "/about" },
      { label: "Corporate Milestones", href: "/#milestones" },
      { label: "Global Offices", href: "/#offices" },
      { label: "Release 09.4", href: "/typefaces" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Retail Typefaces", href: "/typefaces" },
      { label: "Custom Commissions", href: "/custom" },
      { label: "Perpetual Licensing", href: "/licensing" },
      { label: "Hinting Engineering", href: "/custom" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Financial Services", href: "/custom" },
      { label: "Clinical & MedTech", href: "/custom" },
      { label: "Transit & Wayfinding", href: "/typefaces" },
      { label: "Enterprise Software", href: "/licensing" },
    ],
  },
  {
    heading: "Governance",
    links: [
      { label: "Perpetual EULA", href: "/licensing" },
      { label: "ISO 27001 Security", href: "/about" },
      { label: "WCAG Legibility", href: "/about" },
      { label: "Investor Desk", href: "/about" },
    ],
  },
];

export const TYPEFACES: TypefaceEntry[] = [
  {
    id: "gridhaus-grotesk",
    code: "GH-01",
    name: "Gridhaus Grotesk",
    classification: "Grotesque",
    familyStack: "'Syne', sans-serif",
    weights: [500, 600, 700],
    stylesCount: 12,
    glyphs: 920,
    year: "2026",
    priceSingle: 90,
    priceFamily: 420,
    summary: "Tight-aperture geometric grotesque calibrated for architectural headlines.",
    sample: "Basel 1957 — Modular Grid Architecture",
    features: ["ss01 Alt a/g", "tnum Tabular", "case All-Caps", "zero Slashed"],
  },
  {
    id: "rhine-sans",
    code: "GH-02",
    name: "Rhine Sans",
    classification: "Neo-Sans",
    familyStack: "'Inter', sans-serif",
    weights: [400, 500, 600, 700],
    stylesCount: 16,
    glyphs: 1140,
    year: "2025",
    priceSingle: 85,
    priceFamily: 480,
    summary: "High x-height interface sans engineered for dense editorial tables.",
    sample: "Precision legibility across 11px–72px optical scales.",
    features: ["cv05 Lowercase l", "tnum Tabular", "frac Fractions", "dlig Ligatures"],
  },
  {
    id: "raster-mono",
    code: "GH-03",
    name: "Raster Mono",
    classification: "Mono",
    familyStack: "'Inter', sans-serif",
    weights: [400, 500, 600],
    stylesCount: 8,
    glyphs: 860,
    year: "2026",
    priceSingle: 75,
    priceFamily: 290,
    summary: "Fixed-rhythm tabular specimen face for ledgers, indices, and wayfinding.",
    sample: "UPM 1000 · CAP 710 · TRACK -0.02EM · CHF 420",
    features: ["zero Slashed", "tnum Native", "case Punctuation", "ss02 Tabular"],
  },
  {
    id: "kanton-display",
    code: "GH-04",
    name: "Kanton Display",
    classification: "Grotesque",
    familyStack: "'Syne', sans-serif",
    weights: [500, 600, 700],
    stylesCount: 6,
    glyphs: 780,
    year: "2024",
    priceSingle: 95,
    priceFamily: 360,
    summary: "Poster-scale display grotesque with razor ink traps and crisp terminals.",
    sample: "Kunsthalle Basel — Exhibition 04",
    features: ["case Punctuation", "titl Titling", "ss03 Straight R", "lnum Lining"],
  },
];

export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: "desktop",
    name: "Desktop & Print",
    scope: "Workstations",
    baseMultiplier: 1.0,
    summary: "Perpetual license for print, PDF, identity systems, and static graphics.",
    deliverables: ["OTF & TTF desktop fonts", "Perpetual seat coverage", "PDF specimen & EULA"],
  },
  {
    id: "web",
    name: "Web Self-Hosted",
    scope: "Monthly Pageviews",
    baseMultiplier: 1.25,
    summary: "Self-hosted WOFF2 files with zero tracking scripts or third-party beacons.",
    deliverables: ["Subsetted WOFF2 files", "Zero telemetry or CDN lock-in", "Unlimited domains"],
  },
  {
    id: "app",
    name: "App & Broadcast",
    scope: "Titles / Products",
    baseMultiplier: 2.0,
    summary: "Embedded distribution for iOS, Android, desktop software, and motion titles.",
    deliverables: ["Hinted TTF & OTF builds", "Variable font masters", "Direct engineering support"],
  },
];

export const COMMISSION_PHASES: CommissionPhase[] = [
  {
    step: "01",
    title: "Typographic Audit",
    duration: "Week 1–2",
    detail: "Evaluate brand surfaces, optical sizes, script coverage, and existing grid ratios.",
  },
  {
    step: "02",
    title: "Key Glyph Proofing",
    duration: "Week 3–5",
    detail: "Draw control characters (H, O, n, o, a, g, s) and test at live editorial scales.",
  },
  {
    step: "03",
    title: "Full Master & Interpolation",
    duration: "Week 6–10",
    detail: "Expand complete Latin Extended-A set, tabular figures, and variable axes.",
  },
  {
    step: "04",
    title: "Hinting & QA Mastering",
    duration: "Week 11–12",
    detail: "Manual TrueType hinting, OpenType feature validation, and cross-OS rendering QA.",
  },
];
