import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { cta } from "@/components/site/cta";
import { CtaBand, PageHero } from "@/components/site/sections";
import { industries } from "@/content/industries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: pageMeta({
      title: "Industries We Serve",
      description:
        "How nxt wave group applies AI automation, remote talent and digital growth for SaaS, e-commerce, healthcare, professional services, real estate, education and more.",
    }),
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="BUILT FOR BUSINESSES MOVING FORWARD."
        lead="The same capabilities apply differently in every sector. Here is how technology, talent and digital growth support the industries we work with."
        crumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]}
      >
        <Link to="/contact" className={cta({ size: "lg" })}>
          Discuss your industry <ArrowRight aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <nav aria-label="Industries" className="hidden lg:block">
            <ul className="sticky top-28 space-y-1 border-l border-border">
              {industries.map((ind) => (
                <li key={ind.id}>
                  <a href={`#${ind.id}`} className="-ml-px block border-l border-transparent py-2 pl-5 text-sm text-muted-foreground hover:border-cyan hover:text-foreground">
                    {ind.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-border">
            {industries.map((ind, i) => (
              <Reveal as="article" key={ind.id} className="border-b border-border">
                <div id={ind.id} className="grid scroll-mt-28 gap-6 py-10 md:grid-cols-[1fr_1.2fr] md:gap-12 lg:py-14">
                  <div>
                    <span className="font-display text-sm font-semibold text-cyan">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="display-3 mt-4">{ind.name}</h2>
                    <p className="mt-3 text-lg text-muted-foreground">{ind.summary}</p>
                  </div>
                  <div>
                    <h3 className="eyebrow">Relevant applications</h3>
                    <ul className="mt-4 space-y-3">
                      {ind.applications.map((a) => (
                        <li key={a} className="flex gap-3 text-lg text-foreground/90">
                          <Check className="mt-1.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="YOUR INDUSTRY. YOUR NEXT MOVE."
        body="Tell us about your business and we will explore which capabilities fit."
        primary={{ label: "Start a conversation", to: "/contact" }}
        secondary={{ label: "Explore our services", to: "/services" }}
      />
    </>
  );
}
