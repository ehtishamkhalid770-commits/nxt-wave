import type { ServiceSlug } from "@/lib/site";

export type Service = {
  slug: ServiceSlug;
  name: string;
  pillar: string;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  value: { title: string; body: string; points: string[] };
  detailsTitle: string;
  details: { id: string; title: string; body: string; items: string[] }[];
  useCasesTitle: string;
  useCases: { title: string; body: string }[];
  benefits: { title: string; body: string }[];
  methodTitle: string;
  method: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  cta: { title: string; body: string; label: string };
  form: "contact" | "remote";
  defaultService: string;
};

export const services: Service[] = [
  {
    slug: "ai-automation",
    name: "AI Automation",
    pillar: "Technology & AI",
    eyebrow: "AI Automation",
    heroTitle: "INTELLIGENCE THAT MOVES BUSINESS FORWARD.",
    heroLead:
      "Move beyond manual processes. We integrate intelligent systems into your business to create more efficient, connected operations.",
    metaTitle: "AI Automation Services for Business Operations",
    metaDescription:
      "AI workflow automation, chatbots, CRM, sales and marketing automation, and custom AI integrations for businesses in the USA, Canada, UK and Europe.",
    summary: "Workflow automation, AI integration and intelligent systems that connect how your business operates.",
    value: {
      title: "LESS REPETITION. MORE MOMENTUM.",
      body: "Most businesses carry work that follows the same steps every time: moving data between tools, routing enquiries, chasing follow-ups, compiling reports. AI automation takes that work off your team and connects the systems you already rely on, so people can focus on judgement, relationships and growth.",
      points: [
        "Connect the tools your team already uses.",
        "Reduce manual hand-offs between departments.",
        "Give teams faster access to the information they need.",
      ],
    },
    detailsTitle: "WHAT WE AUTOMATE.",
    details: [
      {
        id: "workflow-automation",
        title: "Workflow & process automation",
        body: "We map how work moves through your business and automate the steps that follow a clear pattern.",
        items: ["AI-powered workflow automation", "Business process automation", "Lead management", "AI-powered reporting"],
      },
      {
        id: "customer-experience",
        title: "Conversational AI & customer support",
        body: "Assistants that answer routine questions, capture enquiries and hand over to your team when a person is needed.",
        items: ["AI chatbots", "Intelligent customer support", "Enquiry capture and routing"],
      },
      {
        id: "revenue-operations",
        title: "CRM, sales & marketing automation",
        body: "Keep records current, follow-ups timely and campaigns moving without manual upkeep.",
        items: ["CRM automation", "Sales automation", "Marketing automation"],
      },
      {
        id: "ai-integration",
        title: "Custom AI integrations",
        body: "When off-the-shelf tools do not fit, we integrate AI capabilities into your own systems and workflows.",
        items: ["Custom AI integrations", "API integrations", "AI features inside existing software"],
      },
    ],
    useCasesTitle: "WHERE AUTOMATION FITS.",
    useCases: [
      {
        title: "Enquiry to follow-up",
        body: "New enquiries are captured, recorded in the CRM, routed to the right person and followed up without re-keying.",
      },
      {
        title: "Customer questions, answered",
        body: "An assistant handles routine questions using your approved content and passes complex conversations to your team.",
      },
      {
        title: "Reporting without the spreadsheet",
        body: "Data from separate tools is brought together so reports are current when you open them.",
      },
      {
        title: "Back-office hand-offs",
        body: "Approvals, notifications and document steps move forward on their own, with people involved where judgement matters.",
      },
    ],
    benefits: [
      { title: "More efficient operations", body: "Routine steps run consistently, without waiting for someone to pick them up." },
      { title: "Connected systems", body: "Information moves between your tools instead of being copied by hand." },
      { title: "Better use of talent", body: "Your team spends more time on work that needs people." },
      { title: "A foundation to build on", body: "Each automation makes the next one simpler to introduce." },
    ],
    methodTitle: "HOW AN AUTOMATION PROJECT RUNS.",
    method: [
      { title: "Discover", body: "We learn how the process works today and where time is lost." },
      { title: "Design", body: "We define what should be automated, what stays with people and how systems connect." },
      { title: "Build", body: "We implement and connect the automation within your tools." },
      { title: "Test", body: "We validate with real scenarios before anything goes live." },
      { title: "Improve", body: "We review how it performs and refine it as your needs evolve." },
    ],
    faqs: [
      {
        q: "What is AI automation?",
        a: "AI automation uses intelligent software to carry out repeatable business tasks, such as routing enquiries, updating records, answering routine questions and preparing reports, so they no longer depend on manual effort.",
      },
      {
        q: "Which business processes are good candidates for automation?",
        a: "Processes that are frequent, follow consistent steps and move information between systems are usually strong candidates. Common examples include lead management, CRM updates, customer support, sales follow-up, marketing workflows and reporting.",
      },
      {
        q: "Do we need to replace our existing software?",
        a: "Not necessarily. Automation is typically designed around the tools a business already uses, connecting them through integrations. We review your current systems during discovery and recommend the most practical route.",
      },
      {
        q: "How do you decide what should stay with people?",
        a: "We look at where judgement, relationships or accountability matter. Those steps stay with your team, and automation supports them with the right information at the right time.",
      },
      {
        q: "How do we get started?",
        a: "Share the process you would like to improve through the enquiry form. We will arrange a conversation to understand your requirements and outline suitable next steps.",
      },
    ],
    cta: {
      title: "DISCOVER AI SOLUTIONS.",
      body: "Tell us about a process that slows your team down. We will explore how intelligent automation could help.",
      label: "Request an AI automation consultation",
    },
    form: "contact",
    defaultService: "AI Automation",
  },
  {
    slug: "remote-resources",
    name: "Remote Resources",
    pillar: "Global Remote Workforce",
    eyebrow: "Global Remote Workforce",
    heroTitle: "GLOBAL TALENT. LOCAL IMPACT.",
    heroLead:
      "Build your team beyond borders. Access skilled, dedicated remote professionals across technology, marketing, creative and business operations.",
    metaTitle: "Dedicated Remote Resources & Global Remote Talent",
    metaDescription:
      "Dedicated remote developers, AI specialists, marketers, designers and business support professionals for companies in the USA, Canada, UK and Europe.",
    summary: "Dedicated remote professionals who integrate into your operations and extend what your team can do.",
    value: {
      title: "TALENT WITHOUT BORDERS.",
      body: "nxt wave group helps businesses in the USA, Canada, UK and Europe extend their capabilities through global remote talent. Dedicated professionals integrate into your operations, work within your workflows and help you expand capacity without traditional geographical limitations.",
      points: [
        "Professionals dedicated to your business.",
        "Roles across technology, marketing, creative and operations.",
        "Engagements that scale as your requirements change.",
      ],
    },
    detailsTitle: "ROLES YOU CAN BUILD AROUND.",
    details: [
      {
        id: "technology",
        title: "Technology",
        body: "Engineering and product talent to build, test and maintain digital products.",
        items: [
          "Frontend Developers",
          "Backend Developers",
          "Full-Stack Developers",
          "Software Engineers",
          "AI & Automation Specialists",
          "QA Engineers",
          "UI/UX Designers",
        ],
      },
      {
        id: "digital-marketing",
        title: "Digital Marketing",
        body: "Specialists who strengthen visibility, run campaigns and manage content.",
        items: [
          "SEO Specialists",
          "AEO & GEO Specialists",
          "Performance Marketing Specialists",
          "PPC Specialists",
          "Social Media Managers",
          "Content Strategists",
          "Email Marketing Specialists",
        ],
      },
      {
        id: "creative",
        title: "Creative",
        body: "Design and production talent for brand, web and video.",
        items: ["Graphic Designers", "Video Editors", "Motion Graphics Designers", "Web Designers", "Creative Strategists"],
      },
      {
        id: "business-operations",
        title: "Business Operations",
        body: "Support professionals who keep day-to-day operations moving.",
        items: [
          "Virtual Assistants",
          "Administrative Professionals",
          "Customer Support Representatives",
          "Lead Generation Specialists",
          "Sales Development Representatives",
          "Research Assistants",
        ],
      },
    ],
    useCasesTitle: "WHEN A REMOTE TEAM MAKES SENSE.",
    useCases: [
      {
        title: "Extending a product team",
        body: "Add developers, QA engineers or designers to increase delivery capacity alongside your in-house team.",
      },
      {
        title: "Building a marketing function",
        body: "Bring in search, paid media, content and social specialists without hiring each role locally.",
      },
      {
        title: "Supporting an agency",
        body: "Give your agency dependable design, development and campaign capacity behind the scenes.",
      },
      {
        title: "Strengthening operations",
        body: "Add administrative, customer support and sales development capacity as demand grows.",
      },
    ],
    benefits: [
      { title: "Access specialized talent", body: "Reach skills that may be difficult to find in a single local market." },
      { title: "Expand operational capabilities", body: "Take on more work across technology, marketing, creative and operations." },
      { title: "Flexible resource engagement", body: "Full-time or part-time arrangements shaped around your requirements." },
      { title: "Dedicated professional support", body: "Professionals who work as part of your team, within your workflows." },
      { title: "Reduced geographical hiring limitations", body: "Build the team you need beyond the boundaries of one location." },
      { title: "Scalable workforce solutions", body: "Grow or adjust your team as business needs evolve." },
    ],
    methodTitle: "HOW IT WORKS.",
    method: [
      { title: "Understand", body: "We understand your company's requirements and objectives." },
      { title: "Identify", body: "We find suitable professionals based on skills and requirements." },
      { title: "Integrate", body: "We connect selected professionals with your company's workflows." },
      { title: "Scale", body: "We expand the team as your business needs evolve." },
    ],
    faqs: [
      {
        q: "What is a dedicated remote resource?",
        a: "A dedicated remote resource is a professional who works remotely as part of your team, focused on your business and integrated into your workflows, tools and ways of working.",
      },
      {
        q: "Which roles can nxt wave group provide?",
        a: "We support roles across four areas: technology (such as developers, QA engineers and UI/UX designers), digital marketing (such as SEO, PPC and content specialists), creative (such as graphic designers and video editors) and business operations (such as virtual assistants, customer support and sales development representatives).",
      },
      {
        q: "Can we engage someone part-time?",
        a: "Yes. Engagements can be full-time or part-time. Tell us what you need in the enquiry form and we will discuss the arrangement that fits your requirements.",
      },
      {
        q: "Which markets do you work with?",
        a: "We work remotely with businesses in the United States, Canada, the United Kingdom and Europe.",
      },
      {
        q: "How do remote professionals integrate with our team?",
        a: "Once suitable professionals are selected, we connect them with your workflows so they can work alongside your existing team. The details are agreed with you during the Integrate step.",
      },
      {
        q: "Can we scale the team later?",
        a: "Yes. The engagement is designed to scale, so you can expand the team as your business needs evolve.",
      },
    ],
    cta: {
      title: "BUILD YOUR REMOTE TEAM.",
      body: "Tell us the roles, experience and timing you have in mind. We will come back to discuss your requirements.",
      label: "Remote resource enquiry",
    },
    form: "remote",
    defaultService: "Remote Resources",
  },
  {
    slug: "digital-solutions",
    name: "Digital Solutions",
    pillar: "Technology & AI",
    eyebrow: "Digital Solutions",
    heroTitle: "FROM IDEAS TO DIGITAL EXPERIENCES.",
    heroLead:
      "Websites, applications and custom software, designed and built by a technology partner focused on what your business needs next.",
    metaTitle: "Web, Mobile & Custom Software Development",
    metaDescription:
      "Website design and development, e-commerce, web and mobile applications, custom software, UI/UX design and API integrations from nxt wave group.",
    summary: "Websites, web and mobile applications, custom software and integrations, from idea to launch.",
    value: {
      title: "DIGITAL PRODUCTS BUILT AROUND YOUR BUSINESS.",
      body: "A digital product should fit how your customers behave and how your business runs. We bring design, engineering and technology consulting together so that what we build is clear to use, practical to maintain and ready to grow with you.",
      points: [
        "Design and engineering working as one team.",
        "Solutions shaped by business objectives, not templates.",
        "Systems that connect with the tools you already use.",
      ],
    },
    detailsTitle: "WHAT WE BUILD.",
    details: [
      {
        id: "web-development",
        title: "Website & e-commerce development",
        body: "Fast, accessible websites and online stores that represent your brand and convert interest into enquiries and sales.",
        items: ["Website Design & Development", "E-commerce Development", "UI/UX Design"],
      },
      {
        id: "custom-software",
        title: "Custom software & web applications",
        body: "Software designed around your processes when off-the-shelf products do not fit.",
        items: ["Custom Software", "Web Application Development", "API Integrations"],
      },
      {
        id: "mobile-applications",
        title: "Mobile applications",
        body: "Mobile experiences for customers and teams, planned alongside your web presence.",
        items: ["Mobile Application Development", "UI/UX Design for mobile"],
      },
      {
        id: "digital-transformation",
        title: "Digital transformation & consulting",
        body: "Guidance on modernising systems and adopting technology in a practical, staged way.",
        items: ["Business Technology Consulting", "Digital Transformation", "Systems integration"],
      },
    ],
    useCasesTitle: "WHAT BUSINESSES COME TO US FOR.",
    useCases: [
      { title: "A new company website", body: "A modern, well-structured site that explains what you do and makes it easy to get in touch." },
      { title: "An online store", body: "An e-commerce experience designed around your products and your customers' buying journey." },
      { title: "An internal tool", body: "A web application that replaces spreadsheets and manual steps with one shared system." },
      { title: "A customer-facing app", body: "A mobile or web application that gives customers a direct way to use your service." },
    ],
    benefits: [
      { title: "One accountable partner", body: "Strategy, design and development handled together." },
      { title: "Built for real use", body: "Interfaces designed to be clear, accessible and responsive on every device." },
      { title: "Connected by design", body: "Integrations that link your product with the systems around it." },
      { title: "Ready to evolve", body: "Maintainable foundations that support what comes next." },
    ],
    methodTitle: "HOW WE DELIVER.",
    method: [
      { title: "Discover", body: "We understand your goals, users and constraints." },
      { title: "Design", body: "We shape the experience and agree what will be built." },
      { title: "Develop", body: "We build in stages so progress is visible throughout." },
      { title: "Launch", body: "We test, prepare and release with care." },
      { title: "Evolve", body: "We improve and extend the product as needs change." },
    ],
    faqs: [
      {
        q: "What kinds of digital products does nxt wave group build?",
        a: "We design and build websites, e-commerce stores, web applications, mobile applications and custom software, and we connect them to other systems through API integrations.",
      },
      {
        q: "Should we build custom software or use an existing product?",
        a: "It depends on how closely existing products match your processes. Where a suitable product exists, integrating it is often the practical choice. Where your requirements are specific, custom software can be a better fit. We help you assess both during discovery.",
      },
      {
        q: "Do you handle design as well as development?",
        a: "Yes. UI/UX design is part of our digital solutions work, so the experience and the engineering are planned together.",
      },
      {
        q: "Can you work with our existing systems?",
        a: "Yes. API integrations are a core part of what we do. We review your current systems and plan how the new solution should connect with them.",
      },
      {
        q: "How do we start a project?",
        a: "Describe what you want to build in the enquiry form. We will arrange a conversation to understand the scope and outline the next steps.",
      },
    ],
    cta: {
      title: "BUILD YOUR DIGITAL SOLUTION.",
      body: "Share what you want to build, improve or replace. We will explore the right approach with you.",
      label: "Discuss a digital project",
    },
    form: "contact",
    defaultService: "Software Development",
  },
  {
    slug: "digital-growth",
    name: "Digital Growth",
    pillar: "Digital Growth",
    eyebrow: "Digital Growth",
    heroTitle: "BE VISIBLE WHERE THE WORLD IS SEARCHING.",
    heroLead:
      "Search is evolving. Customers discover businesses through traditional search engines, AI-powered answers and generative discovery platforms. We help you strengthen visibility across all of them.",
    metaTitle: "SEO, AEO, GEO & Performance Marketing",
    metaDescription:
      "Integrated digital growth: search engine optimization, answer engine optimization, generative engine optimization and performance marketing.",
    summary: "SEO, AEO, GEO and performance marketing working together to attract qualified customers.",
    value: {
      title: "ONE STRATEGY FOR EVERY WAY CUSTOMERS SEARCH.",
      body: "Organic search, AI answers and paid media influence the same customer journey. Treating them separately leaves gaps. We bring search optimization and performance marketing into one integrated growth strategy, so your brand is discoverable, understood and chosen.",
      points: [
        "Sustainable organic visibility.",
        "Clear, structured content that answer engines can use.",
        "Paid campaigns focused on qualified opportunities.",
      ],
    },
    detailsTitle: "FOUR DISCIPLINES. ONE GROWTH STRATEGY.",
    details: [
      {
        id: "seo",
        title: "SEO: Search Engine Optimization",
        body: "Build sustainable organic visibility, improve search performance and attract relevant traffic.",
        items: ["Technical SEO foundations", "Content and on-page optimization", "Site structure and internal linking"],
      },
      {
        id: "aeo",
        title: "AEO: Answer Engine Optimization",
        body: "Improve brand discoverability through answer-driven search experiences and structured, useful content.",
        items: ["Question-based content", "Clear, direct answers", "Structured data where eligible"],
      },
      {
        id: "geo",
        title: "GEO: Generative Engine Optimization",
        body: "Strengthen brand visibility and discoverability across AI-powered search and generative platforms.",
        items: ["Clear brand and service information", "Authoritative educational content", "Consistent organization details"],
      },
      {
        id: "performance-marketing",
        title: "Performance Marketing",
        body: "Drive qualified opportunities through strategic paid advertising, campaign optimization and conversion-focused execution.",
        items: [
          "Google Ads",
          "Meta Ads",
          "Paid Social",
          "Landing Page Optimization",
          "Conversion Rate Optimization",
          "Analytics",
          "Campaign Management",
        ],
      },
    ],
    useCasesTitle: "GROWTH CHALLENGES WE WORK ON.",
    useCases: [
      { title: "Strengthening organic visibility", body: "Improve how your site is found for the searches that matter to your business." },
      { title: "Being present in AI answers", body: "Structure content so answer engines and generative platforms can understand and reference your brand." },
      { title: "Generating qualified leads", body: "Run paid campaigns built around the enquiries and customers you want more of." },
      { title: "Converting existing traffic", body: "Improve landing pages and journeys so more visitors take the next step." },
    ],
    benefits: [
      { title: "Integrated strategy", body: "Search and paid media planned together rather than in isolation." },
      { title: "Visibility across discovery channels", body: "Search engines, AI-powered answers and generative platforms." },
      { title: "Focus on qualified demand", body: "Effort directed at relevant traffic and real opportunities." },
      { title: "Measured execution", body: "Analytics that show what is working and where to improve." },
    ],
    methodTitle: "HOW WE DRIVE GROWTH.",
    method: [
      { title: "Assess", body: "We review your current visibility, content and campaigns." },
      { title: "Plan", body: "We define priorities across SEO, AEO, GEO and paid media." },
      { title: "Execute", body: "We implement optimizations and launch campaigns." },
      { title: "Measure", body: "We track performance against your objectives." },
      { title: "Refine", body: "We adjust and scale what works." },
    ],
    faqs: [
      {
        q: "What is the difference between SEO, AEO and GEO?",
        a: "SEO (search engine optimization) improves visibility in traditional search results. AEO (answer engine optimization) focuses on being surfaced in answer-driven search experiences through clear, structured content. GEO (generative engine optimization) strengthens how a brand is understood and referenced by AI-powered search and generative platforms.",
      },
      {
        q: "Do we need all three?",
        a: "They support one another. Clear, well-structured, authoritative content helps across search engines, answer engines and generative platforms. The right emphasis depends on your market and objectives, which we assess with you.",
      },
      {
        q: "What does performance marketing include?",
        a: "Our performance marketing covers Google Ads, Meta Ads, paid social, landing page optimization, conversion rate optimization, analytics and campaign management.",
      },
      {
        q: "Can you guarantee rankings or results?",
        a: "No. Search engines and advertising platforms control their own results, so no provider can honestly guarantee specific rankings or outcomes. We focus on sound strategy, careful execution and transparent measurement.",
      },
      {
        q: "How do we get started?",
        a: "Tell us about your goals and current marketing in the enquiry form. We will arrange a conversation to understand where you are and outline a suitable approach.",
      },
    ],
    cta: {
      title: "ACCELERATE YOUR DIGITAL GROWTH.",
      body: "Tell us where you want to be more visible. We will explore how an integrated growth strategy could help.",
      label: "Request a digital growth consultation",
    },
    form: "contact",
    defaultService: "Multiple Services",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
