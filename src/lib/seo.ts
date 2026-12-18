import { site } from "./site";

type PageMeta = { title: string; description: string; type?: "website" | "article"; noindex?: boolean };

/** Meta tags for one page. The canonical link and og:url are added once, in the root route. */
export function pageMeta({ title, description, type = "website", noindex }: PageMeta) {
  const full = title.includes(site.name) ? title : `${title} | ${site.name}`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: site.name },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: full },
    { name: "twitter:description", content: description },
    ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
  ];
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
  };
}

export function faqLd(faqs: readonly { q: string; a: string }[]) {
  return jsonLd({
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}

export const organizationRef = { "@type": "Organization", name: site.name };
