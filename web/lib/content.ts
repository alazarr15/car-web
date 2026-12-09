import siteData from "../../content/site.json";
import vehiclesData from "../../content/vehicles.json";
import faqData from "../../content/faq.json";

export interface Phone {
  label: string;
  e164: string;
  display: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  positioning: string;
  domain: string;
  story: string | null;
  features: {
    phase2Pages: boolean;
  };
  phones: Phone[];
  address: {
    area: string;
    city: string;
    country: string;
    street: string | null;
  };
  geo: {
    lat: number;
    lng: number;
  };
  email: string | null;
  hours: string | null;
  social: {
    telegram: string | null;
    facebook: string | null;
    instagram: string | null;
    youtube: string | null;
    tiktok: string | null;
    linkedin: string | null;
    whatsapp: string | null;
  };
  socialPosts: Array<{
    platform: string;
    title: string;
    summary?: string;
    body?: string[];
    image?: string;
    url: string;
    date?: string;
  }>;
  stats: {
    verified: boolean;
    items: Array<{ key: string; value: string; label: string }>;
  };
  servicesVerified: boolean;
  consultancyUrl: string | null;
  expert: {
    name: string | null;
    role: string | null;
    bio: string | null;
    photo: string | null;
    background: string[];
    opinions: string[];
    sameAs: string[];
    publicFace: boolean;
  };
}

export interface Vehicle {
  slug: string;
  status: "available" | "reserved" | "sold";
  condition: "new";
  year: number;
  brand: string;
  brandSlug: string;
  model: string;
  trim?: string | null;
  bodyType: string | null;
  seats: number | null;
  engine?: string | null;
  power?: string | null;
  torque?: string | null;
  driveType?: string | null;
  transmission: string | null;
  topSpeed?: string | null;
  acceleration?: string | null;
  fuelType: "electric" | "hybrid" | "petrol";
  priceETB: number | null;
  priceConfirmedOn: string | null;
  rangeKm: number | null;
  electricRangeKm?: number | null;
  rangeTestCycle: "CLTC" | "WLTP" | "EPA" | null;
  batteryKwh: number | null;
  dcFastChargeKw: number | null;
  acChargeKw: number | null;
  fuelEconomy?: string | null;
  highlights?: string[];
  warrantyVehicle: string | null;
  warrantyBattery: string | null;
  afterSales: string | null;
  deliveryCondition: string | null;
  color: string | null;
  vin: string | null;
  images: string[];
  expertNote: string | null;
  faqTags: string[];
  guideSlug: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  tags: string[];
  question: string;
  answer: string;
  verified: boolean;
}

export type GuideStatus = "draft" | "published";

export interface GuideMeta {
  slug: string;
  status: GuideStatus;
  title: string;
  summary: string;
}

export const GUIDES_META: GuideMeta[] = [
  {
    slug: "real-world-range-addis",
    status: "published",
    title: "What Is the Real-World Range of EVs in Addis Ababa?",
    summary:
      "Compare official WLTP, NEDC, and CLTC range figures against estimated 10–20% practical Addis Ababa driving expectations.",
  },
  {
    slug: "buying-guide-ethiopia",
    status: "draft",
    title: "How to Buy an Electric Car in Ethiopia",
    summary: "Steps and verified considerations for buying a new EV in Ethiopia.",
  },
  {
    slug: "charging-addis",
    status: "published",
    title: "How to Charge an EV in Addis Ababa",
    summary:
      "Home wallbox vs. portable charging, GB/T vs. CCS2 connector differences, and verified public charging stations in Addis Ababa.",
  },
  {
    slug: "ev-vs-hybrid-vs-petrol",
    status: "draft",
    title: "EV vs Hybrid vs Petrol in Ethiopia",
    summary: "Comparison of EV and hybrid models in stock.",
  },
];

export const GUIDE_SLUGS = GUIDES_META.map((g) => g.slug);

export function getPublishedGuides(): GuideMeta[] {
  return GUIDES_META.filter((g) => g.status === "published");
}

export function isEvHubPublished(): boolean {
  return getPublishedGuides().length >= 2;
}

export function getSite(): SiteConfig {
  return siteData as SiteConfig;
}

export function getAllVehicles(): Vehicle[] {
  return vehiclesData as Vehicle[];
}

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return getAllVehicles().find((v) => v.slug === slug);
}

export function getVehiclesByFuel(fuelType: "electric" | "hybrid"): Vehicle[] {
  return getAllVehicles().filter((v) => v.fuelType === fuelType);
}

export function getAllBrands(): Array<{ brand: string; brandSlug: string; count: number }> {
  const map = new Map<string, { brand: string; brandSlug: string; count: number }>();
  for (const v of getAllVehicles()) {
    const existing = map.get(v.brandSlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(v.brandSlug, { brand: v.brand, brandSlug: v.brandSlug, count: 1 });
    }
  }
  return Array.from(map.values());
}

export function getVehiclesByBrand(brandSlug: string): Vehicle[] {
  return getAllVehicles().filter((v) => v.brandSlug === brandSlug);
}

export function getFaqsByTags(tags: string[], verifiedOnly = true): FaqItem[] {
  return (faqData as FaqItem[]).filter(
    (item) =>
      (!verifiedOnly || item.verified) &&
      item.tags.some((t) => tags.includes(t))
  );
}

export function formatETB(amount: number | null): string {
  if (amount === null) return "Contact us for price";
  return `ETB ${amount.toLocaleString("en-US")}`;
}
