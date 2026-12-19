/**
 * Brand and business details for the site.
 * Values set to null are unknown: add the real detail here and it appears on the site.
 * Never fill these with invented information.
 */
export const site = {
  name: "NXT Wave Group",
  tagline: "Technology. Talent. Transformation.",
  positioning: "A global technology, AI and digital growth partner.",
  description:
    "NXT Wave Group brings together intelligent technology, global remote talent and digital growth for businesses in the United States, Canada, the United Kingdom and Europe.",
  markets: ["United States", "Canada", "United Kingdom", "Europe"],
  contact: {
    email: null as string | null,
    phone: "+1 (713) 931-2038" as string | null,
    address: "Falvey Lake Ln, The Woodlands, TX 77385" as string | null,
    legalName: null as string | null,
  },
  social: [] as { label: string; href: string }[],
} as const;

export type ServiceSlug = "ai-automation" | "remote-resources" | "digital-solutions" | "digital-growth";

export type MenuItem = { label: string; slug: ServiceSlug; hash?: string };

export const megaMenu: { title: string; blurb: string; slug: ServiceSlug; items: MenuItem[] }[] = [
  {
    title: "Technology & AI",
    blurb: "Automation, software and modern digital systems.",
    slug: "ai-automation",
    items: [
      { label: "AI Automation", slug: "ai-automation" },
      { label: "Software Development", slug: "digital-solutions", hash: "custom-software" },
      { label: "Web Development", slug: "digital-solutions", hash: "web-development" },
      { label: "Mobile Applications", slug: "digital-solutions", hash: "mobile-applications" },
      { label: "Digital Transformation", slug: "digital-solutions", hash: "digital-transformation" },
    ],
  },
  {
    title: "Remote Workforce",
    blurb: "Dedicated professionals who work as part of your team.",
    slug: "remote-resources",
    items: [
      { label: "Remote Developers", slug: "remote-resources", hash: "technology" },
      { label: "Digital Marketing Resources", slug: "remote-resources", hash: "digital-marketing" },
      { label: "Creative Professionals", slug: "remote-resources", hash: "creative" },
      { label: "Business Support", slug: "remote-resources", hash: "business-operations" },
    ],
  },
  {
    title: "Digital Growth",
    blurb: "Visibility across search, AI answers and paid media.",
    slug: "digital-growth",
    items: [
      { label: "SEO", slug: "digital-growth", hash: "seo" },
      { label: "AEO", slug: "digital-growth", hash: "aeo" },
      { label: "GEO", slug: "digital-growth", hash: "geo" },
      { label: "Performance Marketing", slug: "digital-growth", hash: "performance-marketing" },
    ],
  },
];

export const serviceOptions = [
  "AI Automation",
  "Remote Resources",
  "Software Development",
  "Website Development",
  "SEO",
  "AEO",
  "GEO",
  "Performance Marketing",
  "Digital Strategy",
  "Multiple Services",
  "Other",
] as const;
