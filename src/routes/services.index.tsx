import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Ecosystem } from "@/components/site/Ecosystem";
import { Reveal } from "@/components/site/Reveal";
import { cta } from "@/components/site/cta";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/sections";
import { services } from "@/content/services";
import { jsonLd, organizationRef, pageMeta } from "@/lib/seo";
import { megaMenu } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: pageMeta({
      title: "Our Services: Technology, Remote Talent & Digital Growth",
      description:
        "Explore nxt wave group services: AI automation, dedicated remote resources, digital solutions and digital growth across SEO, AEO, GEO and performance marketing.",
    }),
    scripts: [
      jsonLd({
        "@type": "ItemList",
        name: "nxt wave group services",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "Service", name: s.name, description: s.summary, provider: organizationRef },
        })),
      }),
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="TECHNOLOGY, TALENT AND GROWTH. CONNECTED."
        lead="Three divisions that work on their own or together: intelligent technology, a global remote workforce and digital growth."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      >
        <Link to="/contact" className={cta({ size: "lg" })}>
          Let's talk <ArrowRight aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Service areas" title="FOUR WAYS WE HELP YOU MOVE FORWARD." />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal as="article" key={s.slug} delay={(i % 2) * 0.06}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/60 lg:p-10"
                >
                  <span className="flex items-center justify-between">
                    <span className="eyebrow">{s.pillar}</span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" aria-hidden="true" />
                  </span>
                  <h3 className="display-3 mt-8">{s.name}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.summary}</p>
                  <ul className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
                    {s.details.map((d) => (
                      <li key={d.id} className="rounded-full border border-border px-3.5 py-1.5 text-sm text-foreground/85">
                        {d.title}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-border bg-graphite">
        <div className="container-x">
          <SectionHeading eyebrow="Full capability list" title="EVERYTHING WE DO, BY DIVISION." />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {megaMenu.map((group) => (
              <Reveal key={group.title}>
                <h3 className="font-display text-2xl font-semibold">{group.title}</h3>
                <p className="mt-2 text-muted-foreground">{group.blurb}</p>
                <ul className="mt-6 border-t border-border">
                  {group.items.map((item) => (
                    <li key={item.label} className="border-b border-border">
                      <Link
                        to="/services/$slug"
                        params={{ slug: item.slug }}
                        {...(item.hash ? { hash: item.hash } : {})}
                        className="group flex items-center justify-between py-4 font-display text-lg hover:text-cyan"
                      >
                        {item.label}
                        <ArrowRight className="size-4 text-muted-foreground group-hover:text-cyan" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-border">
        <div className="container-x">
          <SectionHeading
            eyebrow="How the services connect"
            title="EVERYTHING CONNECTED. EVERYTHING WORKING TOGETHER."
            lead={<p>Select a capability to see how it complements the others.</p>}
          />
          <Reveal className="mt-14">
            <Ecosystem />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="THE NEXT MOVE STARTS HERE."
        body="Tell us what you want to achieve and we will explore which services fit."
        primary={{ label: "Start a conversation", to: "/contact" }}
      />
    </>
  );
}
