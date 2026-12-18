import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { DeviceMockups } from "@/components/site/DeviceMockups";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { SearchSurfaces } from "@/components/site/SearchSurfaces";
import { WorkflowDemo } from "@/components/site/WorkflowDemo";
import { cta } from "@/components/site/cta";
import { FaqList, PageHero, SectionHeading, StepList } from "@/components/site/sections";
import { getService, services } from "@/content/services";
import { faqLd, jsonLd, organizationRef, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return { meta: pageMeta({ title: "Service not found", description: site.description, noindex: true }) };
    return {
      meta: pageMeta({ title: s.metaTitle, description: s.metaDescription }),
      scripts: [
        jsonLd({
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          category: s.pillar,
          description: s.metaDescription,
          provider: organizationRef,
          areaServed: site.markets,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${s.name} services`,
            itemListElement: s.details.map((d) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: d.title, description: d.body },
            })),
          },
        }),
        faqLd(s.faqs),
        jsonLd({
          "@type": "BreadcrumbList",
          itemListElement: ["Home", "Services", s.name].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
        }),
      ],
    };
  },
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceNotFound,
  component: ServicePage,
});

function ServiceNotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32 pb-24">
      <p className="eyebrow">Service not found</p>
      <h1 className="display-2 mt-4">WE COULDN'T FIND THAT SERVICE.</h1>
      <Link to="/services" className={cn(cta(), "mt-8")}>
        View all services
      </Link>
    </section>
  );
}

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        eyebrow={s.eyebrow}
        title={s.heroTitle}
        lead={s.heroLead}
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: s.name }]}
      >
        <a href="#enquiry" className={cta({ size: "lg" })}>
          {s.cta.label}
          <ArrowRight aria-hidden="true" />
        </a>
        <a href="#details" className={cta({ variant: "outline", size: "lg" })}>
          See what's included
        </a>
      </PageHero>

      {/* Value proposition */}
      <section className="section-y">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">The value</p>
            <h2 className="display-2 mt-4">{s.value.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s.value.body}</p>
            <ul className="mt-8 space-y-3">
              {s.value.points.map((p) => (
                <li key={p} className="flex gap-3 font-display text-lg">
                  <Check className="mt-1.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            {s.slug === "ai-automation" && <WorkflowDemo />}
            {s.slug === "digital-solutions" && <DeviceMockups />}
            {s.slug === "digital-growth" && <SearchSurfaces />}
            {s.slug === "remote-resources" && (
              <div className="grid grid-cols-2 gap-4">
                {s.details.map((d, i) => (
                  <a
                    key={d.id}
                    href={`#${d.id}`}
                    className={cn(
                      "panel flex aspect-[4/3] flex-col justify-between p-5 transition-colors hover:border-cyan/60 sm:p-6",
                      i % 2 === 1 && "translate-y-6",
                    )}
                  >
                    <span className="font-display text-sm font-semibold text-cyan">0{i + 1}</span>
                    <span>
                      <span className="block font-display text-lg font-semibold sm:text-xl">{d.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{d.items.length} roles</span>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Service details */}
      <section id="details" className="section-y scroll-mt-20 border-t border-border bg-graphite">
        <div className="container-x">
          <SectionHeading eyebrow="Service details" title={s.detailsTitle} />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {s.details.map((d, i) => (
              <Reveal as="article" key={d.id} delay={(i % 2) * 0.06}>
                <div id={d.id} className="h-full scroll-mt-28 rounded-3xl border border-border bg-background p-8 lg:p-10">
                  <span className="font-display text-sm font-semibold text-cyan">0{i + 1}</span>
                  <h3 className="display-3 mt-6">{d.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{d.body}</p>
                  <ul className={cn("mt-7 grid gap-x-6 border-t border-border pt-5", d.items.length > 4 && "sm:grid-cols-2")}>
                    {d.items.map((item) => (
                      <li key={item} className="flex gap-2.5 py-1.5 text-foreground/90">
                        <Check className="mt-1.5 size-3.5 shrink-0 text-cyan" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="surface-light section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Business use cases" title={s.useCasesTitle} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.useCases.map((u, i) => (
              <Reveal as="article" key={u.title} delay={i * 0.05} className="rounded-2xl border border-border bg-card p-7">
                <span className="font-display text-sm font-semibold text-electric">0{i + 1}</span>
                <h3 className="mt-8 font-display text-xl font-semibold">{u.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{u.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Benefits" title="WHAT YOUR BUSINESS GAINS." />
          <ul className="border-t border-border">
            {s.benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.04} className="grid gap-2 border-b border-border py-6 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                <h3 className="font-display text-xl font-semibold">{b.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Methodology */}
      <section className="section-y border-t border-border bg-graphite">
        <div className="container-x">
          <SectionHeading eyebrow="Working methodology" title={s.methodTitle} />
          <StepList steps={s.method} className="mt-14" />
        </div>
      </section>

      {/* FAQs */}
      <section className="section-y border-t border-border">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Frequently asked questions" title={`${s.name.toUpperCase()}: YOUR QUESTIONS.`} />
          <Reveal>
            <FaqList faqs={s.faqs} />
          </Reveal>
        </div>
      </section>

      {/* CTA and enquiry form */}
      <section id="enquiry" className="relative isolate scroll-mt-20 overflow-hidden border-t border-border bg-deep">
        <div className="grid-lines absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="container-x section-y grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{s.cta.label}</p>
            <h2 className="display-2 mt-4">{s.cta.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">{s.cta.body}</p>
            <div className="mt-10 border-t border-foreground/15 pt-6">
              <p className="text-sm text-foreground/70">Looking for something else?</p>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link to="/services/$slug" params={{ slug: o.slug }} className="inline-flex items-center gap-2 font-display text-lg hover:text-cyan">
                      {o.name} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm key={s.slug} kind={s.form} defaultService={s.defaultService} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
