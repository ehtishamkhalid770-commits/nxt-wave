export const categories = [
  "Artificial Intelligence",
  "AI Automation",
  "Digital Transformation",
  "Remote Workforce",
  "SEO",
  "AEO",
  "GEO",
  "Performance Marketing",
  "Technology",
  "Business Growth",
] as const;

export type Category = (typeof categories)[number];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  /** Sample metadata. Replace with the real author and date when publishing real articles. */
  author: string;
  published: string;
  readMinutes: number;
  featured?: boolean;
  body: { heading?: string; paragraphs: string[]; list?: string[] }[];
};

const author = "Nxt Wave Group editorial team";

export const articles: Article[] = [
  {
    slug: "where-to-start-with-ai-automation",
    title: "Where to start with AI automation",
    excerpt: "A practical way to choose the first process to automate, and what to leave with people.",
    category: "AI Automation",
    author,
    published: "2026-11-24",
    readMinutes: 5,
    featured: true,
    body: [
      {
        paragraphs: [
          "The hardest part of automation is rarely the technology. It is deciding where to begin. Starting with the wrong process makes a project feel bigger than it needs to be; starting with the right one builds confidence for everything that follows.",
        ],
      },
      {
        heading: "What makes a good first process?",
        paragraphs: ["Look for work that shares a few characteristics:"],
        list: [
          "It happens often.",
          "It follows the same steps most of the time.",
          "It moves information between two or more tools.",
          "Delays in it are felt by customers or colleagues.",
        ],
      },
      {
        heading: "What should stay with people?",
        paragraphs: [
          "Steps that rely on judgement, relationships or accountability should remain with your team. Good automation does not remove those moments. It makes sure the right person has the right information when they arrive.",
        ],
      },
      {
        heading: "A simple way to begin",
        paragraphs: [
          "Write down the process as it works today, step by step. Mark each step as routine or judgement. The routine steps are your starting point. From there, a conversation with an automation partner can turn that outline into a plan.",
        ],
      },
    ],
  },
  {
    slug: "seo-aeo-geo-explained",
    title: "SEO, AEO and GEO: what each one means",
    excerpt: "Three terms, one goal: being found and understood wherever customers look for answers.",
    category: "GEO",
    author,
    published: "2026-11-17",
    readMinutes: 6,
    featured: true,
    body: [
      {
        paragraphs: [
          "Customers no longer discover businesses in one place. Some use a traditional search engine. Others ask a question and read a direct answer. A growing number use generative tools that summarise what they find. Each route has a matching discipline.",
        ],
      },
      {
        heading: "What is SEO?",
        paragraphs: [
          "Search engine optimization improves how a website appears in traditional search results. It covers technical foundations, content and site structure.",
        ],
      },
      {
        heading: "What is AEO?",
        paragraphs: [
          "Answer engine optimization focuses on answer-driven search experiences. It favours question-based content, clear and direct answers, and structured information.",
        ],
      },
      {
        heading: "What is GEO?",
        paragraphs: [
          "Generative engine optimization strengthens how a brand is understood and referenced by AI-powered search and generative platforms. Clear brand identity, consistent organization information and authoritative educational content all contribute.",
        ],
      },
      {
        heading: "How do they fit together?",
        paragraphs: [
          "They are not competing choices. Content that is accurate, well structured and genuinely useful supports all three. The emphasis changes with your market and objectives.",
        ],
      },
    ],
  },
  {
    slug: "integrating-a-remote-professional",
    title: "Integrating a remote professional into your team",
    excerpt: "The working habits that help a dedicated remote resource contribute from the first weeks.",
    category: "Remote Workforce",
    author,
    published: "2026-11-10",
    readMinutes: 4,
    featured: true,
    body: [
      {
        paragraphs: [
          "A dedicated remote professional becomes effective when they are treated as part of the team rather than as an outside supplier. A few deliberate habits make that easier.",
        ],
      },
      {
        heading: "Before they start",
        paragraphs: ["Prepare the basics in advance:"],
        list: [
          "Access to the tools and channels the team uses.",
          "A clear description of responsibilities.",
          "A named person they can go to with questions.",
        ],
      },
      {
        heading: "In the first weeks",
        paragraphs: [
          "Agree how and when the team communicates, and where working hours overlap. Include them in the same meetings and updates as colleagues in similar roles.",
        ],
      },
      {
        heading: "As the team grows",
        paragraphs: [
          "Document what worked. A repeatable way of integrating people makes it far simpler to scale the team when business needs evolve.",
        ],
      },
    ],
  },
  {
    slug: "digital-transformation-in-practical-steps",
    title: "Digital transformation in practical steps",
    excerpt: "Why staged change usually serves a business better than a single large programme.",
    category: "Digital Transformation",
    author,
    published: "2026-11-03",
    readMinutes: 5,
    body: [
      {
        paragraphs: [
          "Digital transformation can sound like one enormous project. In practice it is a sequence of smaller decisions about how a business uses technology.",
        ],
      },
      {
        heading: "Begin with the objective",
        paragraphs: [
          "Every change should trace back to a business objective: serving customers faster, reducing manual effort, or opening a new channel. Technology choices follow from that.",
        ],
      },
      {
        heading: "Work in stages",
        paragraphs: [
          "Staged delivery lets a team learn from each step, adjust the plan and show progress along the way.",
        ],
      },
      {
        heading: "Connect before you replace",
        paragraphs: [
          "Integrating existing systems is often a sensible first move. It brings information together without the disruption of replacing everything at once.",
        ],
      },
    ],
  },
  {
    slug: "what-performance-marketing-covers",
    title: "What performance marketing covers",
    excerpt: "From paid search to landing pages: the parts of a conversion-focused campaign.",
    category: "Performance Marketing",
    author,
    published: "2026-10-27",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Performance marketing is paid advertising managed against clear objectives. It is more than placing ads.",
        ],
      },
      {
        heading: "The main components",
        paragraphs: ["A complete programme typically brings together:"],
        list: [
          "Google Ads and Meta Ads.",
          "Paid social.",
          "Landing page optimization.",
          "Conversion rate optimization.",
          "Analytics and campaign management.",
        ],
      },
      {
        heading: "Why the landing page matters",
        paragraphs: [
          "A campaign brings a visitor to a page. Whether that visitor becomes an enquiry depends on how clearly the page continues the conversation the ad began.",
        ],
      },
    ],
  },
  {
    slug: "custom-software-or-off-the-shelf",
    title: "Custom software or off-the-shelf?",
    excerpt: "Questions to ask before deciding whether to build, buy or integrate.",
    category: "Technology",
    author,
    published: "2026-10-20",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Choosing between an existing product and custom software is one of the most common technology decisions a growing business faces.",
        ],
      },
      {
        heading: "Questions worth asking",
        paragraphs: ["Before deciding, consider:"],
        list: [
          "How closely does an existing product match the way we work?",
          "Would we need to change our process to fit the tool?",
          "Does it connect with the systems we already use?",
          "How might our requirements change as we grow?",
        ],
      },
      {
        heading: "A third option",
        paragraphs: [
          "The answer is not always one or the other. Integrating existing products, with a small amount of custom work between them, can deliver much of the benefit of both.",
        ],
      },
    ],
  },
  {
    slug: "content-that-answers-questions",
    title: "Writing content that answers questions",
    excerpt: "How question-led structure helps readers and answer engines alike.",
    category: "AEO",
    author,
    published: "2026-10-13",
    readMinutes: 3,
    body: [
      {
        paragraphs: [
          "People increasingly search by asking a question. Content that mirrors that behaviour is easier for readers to use and for answer engines to interpret.",
        ],
      },
      {
        heading: "Structure the page around questions",
        paragraphs: [
          "Use the question as a heading and give a clear answer directly beneath it. Add detail afterwards for readers who want more.",
        ],
      },
      {
        heading: "Keep answers accurate",
        paragraphs: [
          "A direct answer is only useful if it is correct. Avoid unsupported claims and keep information consistent across your site.",
        ],
      },
    ],
  },
  {
    slug: "building-capability-for-growth",
    title: "Building the capabilities growth depends on",
    excerpt: "Technology, people and visibility: three capabilities that reinforce each other.",
    category: "Business Growth",
    author,
    published: "2026-10-06",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Growth places pressure on three things at once: how a business operates, who does the work and how customers find it.",
        ],
      },
      {
        heading: "Operations",
        paragraphs: ["Automation and connected systems help a business handle more without adding the same amount of manual effort."],
      },
      {
        heading: "People",
        paragraphs: ["Access to specialized talent, including dedicated remote professionals, lets a team expand what it can deliver."],
      },
      {
        heading: "Visibility",
        paragraphs: ["Search optimization and performance marketing bring the right customers to a business that is ready for them."],
      },
      {
        heading: "Why they belong together",
        paragraphs: ["Each capability supports the others. Planning them together avoids growth in one area being held back by another."],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function relatedArticles(article: Article, count = 3) {
  const same = articles.filter((a) => a.slug !== article.slug && a.category === article.category);
  const others = articles.filter((a) => a.slug !== article.slug && a.category !== article.category);
  return [...same, ...others].slice(0, count);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
