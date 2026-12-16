export type ContentStatus =
  | "approved"
  | "confirmed-editable"
  | "awaiting-input"
  | "review-required";

export type ExternalLink = {
  label: string;
  url: string;
  status: "verified" | "recheck-before-launch";
  source: string;
  lastReviewed: string;
};

const configuredUrl = process.env.SITE_URL?.trim();
const vercelUrl = process.env.VERCEL_URL?.trim();

export const siteUrl = configuredUrl
  ? configuredUrl
  : vercelUrl
    ? `https://${vercelUrl}`
    : "http://localhost:3000";

export const previewNoIndex = process.env.PREVIEW_NOINDEX !== "false";

export const siteConfig = {
  name: "Community of St. John New Zealand",
  shortName: "Community of St. John NZ",
  description:
    "A Catholic religious community of brothers—some ordained as priests—living prayer, fraternity, study and mission in New Zealand.",
  address: {
    status: "confirmed-editable" as ContentStatus,
    lines: [
      "Stella Maris Priory",
      "14 Puriri St.",
      "Riccarton, Christchurch, 8041",
      "New Zealand",
    ],
    lastReviewed: "2026-08-10",
    source: "Living Master Specification §20",
  },
  reviewMode: previewNoIndex,
} as const;

export const contentFeatures = {
  brotherProfiles: {
    enabled: true,
    status: "review-required" as ContentStatus,
    lastReviewed: "2026-08-11",
    sourceNote:
      "Fr John’s edited first-person profile is enabled for sandbox proof; his final personal proof and approved photography remain required before production.",
  },
  prayerTimes: {
    enabled: false,
    status: "awaiting-input" as ContentStatus,
    lastReviewed: "2026-08-10",
    sourceNote: "Exact times and arrival instructions are optional and unconfirmed.",
  },
  donationDetails: {
    enabled: false,
    status: "awaiting-input" as ContentStatus,
    lastReviewed: "2026-08-10",
    sourceNote: "Legal account name, bank number and financial review required.",
  },
  analytics: {
    enabled: false,
    status: "approved" as ContentStatus,
    lastReviewed: "2026-08-10",
    sourceNote: "Analytics are off by default; no advertising or session replay.",
  },
} as const;

export const vocationContact = {
  name: "Fr John de Pontac",
  role: "Vocation Director",
  vocationEmail: "fr.john@holyfamily.nz",
  status: "confirmed-editable" as ContentStatus,
  lastReviewed: "2026-08-11",
  source: "Consolidated Fr John two-email delta v2.0",
} as const;

export const brotherProfiles = [
  {
    displayName: "Fr John",
    roles: ["Prior", "Assistant Parish Priest"],
    enabled: true,
    status: "review-required" as ContentStatus,
    proofRequired: true,
    profile: [
      "I often say that I always wanted to be a priest. Even as a little child, I would give “papal blessings” to my family! Through childhood and my teenage years, the desire to become a priest never left me.",
      "As a teenager, I tried to imagine a different future. Maybe God was calling me to an ordinary family life. But whenever I brought that idea to prayer, I never found real peace. Deep down, I knew that Jesus was calling me somewhere else.",
      "Little by little, through prayer and trust, His call became clear. At the age of 20, I joined the Community of Saint John and began the journey that led me to the priesthood.",
      "Today, I serve in New Zealand as Assistant Parish Priest and Prior of our community. Before coming here, I spent many years helping to form young brothers as Novice Master and formator.",
      "What I love most about religious life is silent prayer. It is where I meet the Lord and receive His peace. Daily lectio divina and community life also help me grow closer to Christ and to my brothers.",
      "For anyone discerning a vocation: be honest with yourself and honest with Jesus. If He is calling you, trust Him. He knows the way, and true peace is found in following Him.",
    ],
    favouriteScripture: {
      quote: "If you knew the gift of God...",
      citation: "John 4:10",
    },
  },
  {
    displayName: "Fr Sean Mary",
    roles: [],
    enabled: false,
    status: "awaiting-input" as ContentStatus,
    proofRequired: true,
    profile: [],
    favouriteScripture: null,
  },
  {
    displayName: "Fr Michael Therese",
    roles: [],
    enabled: false,
    status: "awaiting-input" as ContentStatus,
    proofRequired: true,
    profile: [],
    favouriteScripture: null,
  },
] as const;

export const externalLinks = {
  holyFamily: {
    label: "Holy Family Parish",
    url: "https://www.holyfamily.nz/",
    status: "recheck-before-launch",
    source: "Living Master Specification §30.3",
    lastReviewed: "2026-08-10",
  },
  international: {
    label: "International Community",
    url: "https://brothers-saint-john.org/",
    status: "recheck-before-launch",
    source: "Living Master Specification official-source registry",
    lastReviewed: "2026-08-10",
  },
  nopsReport: {
    label: "Report to NOPS",
    url: "https://safeguarding.catholic.org.nz/report/",
    status: "verified",
    source: "Living Master Specification §32.4",
    lastReviewed: "2026-08-10",
  },
  police105: {
    label: "New Zealand Police 105",
    url: "https://www.police.govt.nz/use-105",
    status: "verified",
    source: "Living Master Specification §32.4",
    lastReviewed: "2026-08-10",
  },
  sosAbuse: {
    label: "Brothers of Saint John — SOS Abuse Unit",
    url: "https://freres-saint-jean.org/qui-sommes-nous/notre-gouvernance/commission-sos-abus/",
    status: "verified",
    source: "Living Master Specification §32.4",
    lastReviewed: "2026-08-10",
  },
  understandAndHeal: {
    label: "Read To Understand and to Heal",
    url: "https://brothers-saint-john.org/2023/06/26/release-of-the-report-to-understand-and-to-heal/",
    status: "verified",
    source: "Living Master Specification §31.4",
    lastReviewed: "2026-08-10",
  },
} satisfies Record<string, ExternalLink>;

export const primaryNavigation = [
  { href: "/our-life", label: "Our Life" },
  { href: "/vocations", label: "Vocations" },
  { href: "/in-new-zealand", label: "In New Zealand" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
] as const;

export type FormDeliveryMode = "disabled" | "test" | "live";

export function getFormDeliveryMode(): FormDeliveryMode {
  const value = process.env.FORM_DELIVERY_MODE;
  if (value === "test" || value === "live" || value === "disabled") {
    return value;
  }
  return process.env.NODE_ENV === "development" ? "test" : "disabled";
}
