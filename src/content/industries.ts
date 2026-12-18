export type Industry = { id: string; name: string; summary: string; applications: string[] };

export const industries: Industry[] = [
  {
    id: "technology-saas",
    name: "Technology & SaaS",
    summary: "Extend product teams and build demand for software businesses.",
    applications: [
      "Remote developers, QA engineers and UI/UX designers for product delivery.",
      "AI features and integrations inside existing products.",
      "SEO, AEO and GEO for discoverability in a competitive category.",
    ],
  },
  {
    id: "ecommerce-retail",
    name: "E-commerce & Retail",
    summary: "Stronger storefronts, smarter operations and paid growth.",
    applications: [
      "E-commerce development and conversion rate optimization.",
      "Automated customer support and order-related workflows.",
      "Google Ads, Meta Ads and paid social campaign management.",
    ],
  },
  {
    id: "healthcare-wellness",
    name: "Healthcare & Wellness",
    summary: "Clear digital experiences and efficient administration.",
    applications: [
      "Accessible websites and enquiry journeys.",
      "Automation of routine administrative workflows.",
      "Administrative and customer support professionals.",
    ],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    summary: "More time for client work, with a steady flow of qualified enquiries.",
    applications: [
      "CRM and lead management automation.",
      "Authoritative content for search and AI-powered answers.",
      "Virtual assistants and research support.",
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    summary: "Faster lead response and a stronger online presence.",
    applications: [
      "Lead capture, routing and follow-up automation.",
      "Website development and local search visibility.",
      "Sales development and administrative support.",
    ],
  },
  {
    id: "financial-business-services",
    name: "Financial & Business Services",
    summary: "Connected systems and dependable operational capacity.",
    applications: [
      "Workflow automation and AI-powered reporting.",
      "Custom software and API integrations.",
      "Business operations and customer support professionals.",
    ],
  },
  {
    id: "education",
    name: "Education",
    summary: "Digital platforms and communication that scale with learners.",
    applications: [
      "Web and mobile applications for learning and engagement.",
      "Automated enquiry handling and communications.",
      "Content strategy and search visibility.",
    ],
  },
  {
    id: "marketing-creative-agencies",
    name: "Marketing & Creative Agencies",
    summary: "Dependable delivery capacity behind your client work.",
    applications: [
      "Remote designers, video editors and developers.",
      "SEO, PPC and performance marketing specialists.",
      "Automation of reporting and campaign workflows.",
    ],
  },
  {
    id: "startups",
    name: "Startups",
    summary: "Build, launch and grow without assembling every function at once.",
    applications: [
      "Product design and development from first version onward.",
      "Flexible remote talent as the team takes shape.",
      "Digital strategy and early demand generation.",
    ],
  },
];
