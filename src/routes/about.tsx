import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { cta } from "@/components/site/cta";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/sections";
import { services } from "@/content/services";
import { jsonLd, organizationRef, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta({
      title: "About Us: We Build for What's Next",
      description:
        "The mission, vision and values of Nxt Wave Group, a global technology, AI and digital growth partner for businesses in the USA, Canada, UK and Europe.",
    }),
    scripts: [jsonLd({ "@type": "AboutPage", name: "About Nxt Wave Group", about: organizationRef })],
  }),
  component: AboutPage,
});

const values = [
  ["Innovation", "We look for better ways of working and apply new technology where it is genuinely useful."],
  ["Integrity", "We are straightforward about what we can do, and we avoid claims we cannot support."],
  ["Collaboration", "We work alongside our clients' teams, not at a distance from them."],
  ["Adaptability", "We shape our services around changing business requirements."],
  ["Excellence", "We care about the quality of the work at every stage."],
  ["Long-term relationships", "We aim to build lasting partnerships and sustainable value."],
] as const;

const philosophy = [
  ["Start with the business", "Every engagement begins with understanding business objectives. Technology, people and marketing follow from there."],
  ["Bring capabilities together", "Technology, talent and digital growth are stronger when they are planned as one."],
  ["Stay practical", "We favour practical adoption of modern technology over novelty for its own sake."],
] as const;

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nxt Wave Group"
        title="WE BUILD FOR WHAT'S NEXT."
        lead="Nxt Wave Group helps businesses navigate the next era of digital transformation by combining intelligent technology, global talent and digital growth strategies."
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      >
        <Link to="/contact" className={cta({ size: "lg" })}>
          Start a conversation <ArrowRight aria-hidden="true" />
        </Link>
        <Link to="/services" className={cta({ variant: "outline", size: "lg" })}>
          Explore our services
        </Link>
      </PageHero>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Who we are" title="YOUR PARTNER IN THE NEXT ERA OF BUSINESS." />
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Our objective is to help businesses operate smarter, access specialized talent, strengthen their digital
              presence and scale efficiently.
            </p>
            <p>
              We work remotely with startups, small and medium-sized businesses, established enterprises, SaaS
              companies, e-commerce brands, professional service providers, technology companies and marketing
              agencies across the United States, Canada, the United Kingdom and Europe.
            </p>
            <p className="font-display text-xl text-foreground">Global talent. Intelligent technology. Digital growth.</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-graphite">
        <div className="container-x grid gap-px bg-border md:grid-cols-2">
          {(
            [
              ["Our mission", "To empower businesses with intelligent technology, global talent and innovative digital solutions."],
              ["Our vision", "To become a trusted international partner helping businesses embrace the next era of technology and digital transformation."],
            ] as const
          ).map(([label, text], i) => (
            <Reveal key={label} delay={i * 0.08} className="bg-graphite py-16 md:px-10 md:first:pl-0 md:last:pr-0 lg:py-24">
              <p className="eyebrow">{label}</p>
              <p className="display-3 mt-6 max-w-xl">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Business philosophy" title="INTELLIGENCE MEETS OPPORTUNITY." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {philosophy.map(([title, body], i) => (
              <Reveal as="article" key={title} delay={i * 0.06} className="panel p-8">
                <span className="font-display text-sm font-semibold text-cyan">0{i + 1}</span>
                <h3 className="mt-10 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-light section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Core values" title="WHAT GUIDES OUR WORK." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={(i % 3) * 0.05} className="bg-card p-8 lg:p-10">
                <span className="font-display text-sm font-semibold text-electric">0{i + 1}</span>
                <h3 className="mt-10 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Integrated capabilities"
            title="ONE PARTNER. CONNECTED CAPABILITIES."
            lead={<p>Each service stands on its own. Together they give a business the technology, people and visibility it needs to grow.</p>}
          />
          <ul className="mt-14 border-t border-border">
            {services.map((s) => (
              <Reveal as="li" key={s.slug} className="border-b border-border">
                <Link to="/services/$slug" params={{ slug: s.slug }} className="group grid gap-3 py-7 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-10">
                  <h3 className="display-3 group-hover:text-cyan">{s.name}</h3>
                  <p className="text-lg text-muted-foreground">{s.summary}</p>
                  <ArrowRight className="size-5 text-muted-foreground group-hover:text-cyan" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="THE NEXT MOVE STARTS HERE."
        body="Whether you're looking to automate operations, expand your workforce or accelerate digital growth, let's explore what's possible."
        primary={{ label: "Start a conversation", to: "/contact" }}
        secondary={{ label: "Explore our services", to: "/services" }}
      />
    </>
  );
}
