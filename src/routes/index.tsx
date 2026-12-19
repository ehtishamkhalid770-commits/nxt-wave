import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Bot,
  Briefcase,
  Building2,
  ChartColumn,
  Check,
  Code,
  Cpu,
  Database,
  FileChartColumn,
  Funnel,
  GraduationCap,
  Handshake,
  Headset,
  HeartPulse,
  Landmark,
  Megaphone,
  Palette,
  Plug,
  Rocket,
  Scaling,
  Settings2,
  ShoppingBag,
  Target,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { DeviceMockups } from "@/components/site/DeviceMockups";
import { Ecosystem } from "@/components/site/Ecosystem";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { WaveField } from "@/components/site/WaveField";
import { WorkflowDemo } from "@/components/site/WorkflowDemo";
import { cta } from "@/components/site/cta";
import { CtaBand, SectionHeading, StepList } from "@/components/site/sections";
import { industries } from "@/content/industries";
import { getService } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import type { ServiceSlug } from "@/lib/site";
import { cn } from "@/lib/utils";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta({
      title: "NXT Wave Group | Technology. Talent. Transformation.",
      description:
        "AI-powered automation, global remote talent and performance-driven digital solutions for ambitious businesses in the USA, Canada, UK and Europe.",
    }),
  }),
  component: Index,
});

const pillars: {
  n: string;
  name: string;
  title: string;
  body: string;
  services: string[];
  cta: string;
  slug: ServiceSlug;
  Icon: LucideIcon;
}[] = [
  {
    n: "01",
    name: "Technology & AI",
    title: "MAKE TECHNOLOGY WORK SMARTER.",
    body: "Transform the way your business operates through intelligent automation, AI integration, custom development and modern digital systems.",
    services: [
      "AI Automation",
      "AI Integration",
      "Workflow Automation",
      "Custom Software",
      "Website Development",
      "Mobile Applications",
      "Business Process Automation",
    ],
    cta: "Explore technology",
    slug: "ai-automation",
    Icon: Cpu,
  },
  {
    n: "02",
    name: "Global Remote Workforce",
    title: "TALENT WITHOUT BORDERS.",
    body: "Access dedicated remote professionals who integrate into your business operations and help you expand capabilities without traditional geographical limitations.",
    services: [
      "Software Developers",
      "AI Specialists",
      "Digital Marketing Specialists",
      "Designers",
      "Video Editors",
      "Virtual Assistants",
      "Sales & Business Support",
    ],
    cta: "Build your team",
    slug: "remote-resources",
    Icon: Users,
  },
  {
    n: "03",
    name: "Digital Growth",
    title: "GROW BEYOND THE EXPECTED.",
    body: "Strengthen your online presence, attract qualified customers and accelerate business growth through modern search optimization and performance marketing.",
    services: ["SEO", "AEO", "GEO", "Performance Marketing", "Paid Advertising", "Conversion Optimization", "Digital Strategy"],
    cta: "Accelerate growth",
    slug: "digital-growth",
    Icon: TrendingUp,
  },
];

const aiShowcase: [string, LucideIcon][] = [
  ["AI-powered workflow automation", Workflow],
  ["AI chatbots", Bot],
  ["Intelligent customer support", Headset],
  ["CRM automation", Database],
  ["Sales automation", Handshake],
  ["Marketing automation", Megaphone],
  ["Lead management", Funnel],
  ["Business process automation", Settings2],
  ["AI-powered reporting", FileChartColumn],
  ["Custom AI integrations", Plug],
];

const roleIcons: Record<string, LucideIcon> = {
  technology: Code,
  "digital-marketing": ChartColumn,
  creative: Palette,
  "business-operations": Briefcase,
};

const growth = [
  { id: "seo", name: "SEO", body: "Build sustainable organic visibility, improve search performance and attract relevant traffic." },
  { id: "aeo", name: "AEO", body: "Improve brand discoverability through answer-driven search experiences and structured, useful content." },
  { id: "geo", name: "GEO", body: "Strengthen brand visibility and discoverability across AI-powered search and generative platforms." },
  {
    id: "performance-marketing",
    name: "PERFORMANCE MARKETING",
    body: "Drive qualified opportunities through strategic paid advertising, campaign optimization and conversion-focused execution.",
  },
];

const growthIncludes = [
  "Google Ads",
  "Meta Ads",
  "Paid Social",
  "Landing Page Optimization",
  "Conversion Rate Optimization",
  "Analytics",
  "Campaign Management",
];

const solutions = [
  "Website Design & Development",
  "E-commerce Development",
  "Web Application Development",
  "Mobile Application Development",
  "Custom Software",
  "UI/UX Design",
  "API Integrations",
  "Business Technology Consulting",
];

const industryIcons: LucideIcon[] = [Blocks, ShoppingBag, HeartPulse, Briefcase, Building2, Landmark, GraduationCap, Palette, Rocket];

const why = [
  ["INTEGRATED CAPABILITIES", "Technology, talent and digital growth under one strategic partner."],
  ["GLOBAL PERSPECTIVE", "Solutions designed for organizations operating across international markets."],
  ["SCALABLE SOLUTIONS", "Flexible services that adapt to business requirements."],
  ["TECHNOLOGY-FIRST APPROACH", "Practical adoption of modern technology and intelligent systems."],
  ["BUSINESS-FOCUSED EXECUTION", "Every engagement begins with understanding business objectives."],
  ["LONG-TERM PARTNERSHIP", "Building lasting business relationships and sustainable value."],
] as const;

const approach = [
  { title: "Discover", body: "Understand business goals and challenges." },
  { title: "Strategize", body: "Build a practical roadmap." },
  { title: "Execute", body: "Implement technology, talent and digital solutions." },
  { title: "Optimize", body: "Measure performance and improve execution." },
  { title: "Scale", body: "Expand capabilities as business requirements evolve." },
];

function Index() {
  const remote = getService("remote-resources");

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate flex min-h-[min(100svh,58rem)] flex-col justify-end overflow-hidden pt-32 pb-12 lg:pb-16">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[78%]">
          <WaveField />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background/30 to-background/80" aria-hidden="true" />
        <div className="absolute top-1/4 right-[-10%] -z-10 size-[42rem] rounded-full bg-electric/15 blur-[120px]" aria-hidden="true" />

        <div className="container-x">
          <p className="eyebrow rise-in">Technology. Talent. Transformation.</p>
          <h1 className="display-1 rise-in mt-6" style={{ animationDelay: "80ms" }}>
            BUILD WHAT'S <span className="text-signal">NEXT.</span>
          </h1>
          <p
            className="rise-in mt-6 font-display text-sm font-semibold tracking-[0.18em] text-foreground/90 sm:text-base"
            style={{ animationDelay: "160ms" }}
          >
            INTELLIGENT TECHNOLOGY. EXCEPTIONAL TALENT. DIGITAL GROWTH.
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end">
            <div className="rise-in max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "240ms" }}>
              <p>
                We help ambitious businesses move forward through AI-powered automation, global remote talent and
                performance-driven digital solutions.
              </p>
              <p>
                From modernizing operations to accelerating growth, we bring together the technology and expertise to
                make what's next possible.
              </p>
            </div>
            <div className="rise-in flex flex-col gap-3 sm:flex-row lg:justify-end" style={{ animationDelay: "320ms" }}>
              <Link to="/contact" className={cta({ size: "lg" })}>
                Let's build what's next
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link to="/services" className={cta({ variant: "outline", size: "lg" })}>
                Explore our solutions
              </Link>
            </div>
          </div>
          <div className="rise-in mt-14 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between" style={{ animationDelay: "400ms" }}>
            <p className="font-display font-medium text-foreground/90">Your Global Partner in Technology &amp; Digital Transformation.</p>
            <p>Serving businesses in the USA, Canada, the UK and Europe.</p>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="surface-light section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Building what's next</p>
            <h2 className="display-2 mt-4">THE FUTURE DOESN'T WAIT. NEITHER SHOULD YOUR BUSINESS.</h2>
            <div aria-hidden="true" className="mt-12 hidden grid-cols-3 gap-3 lg:grid">
              {["Technology", "Talent", "Transformation"].map((w, i) => (
                <div key={w} className="rounded-2xl border border-border bg-card p-5">
                  <span className="font-display text-xs font-semibold text-electric">0{i + 1}</span>
                  <p className="mt-10 font-display text-lg font-semibold">{w}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:pt-10">
            <p className="font-display text-2xl font-medium text-foreground">Business is evolving faster than ever.</p>
            <p>
              Emerging technologies, changing customer expectations and global competition demand smarter ways of
              working.
            </p>
            <p>
              NXT Wave Group brings together technology, people and digital strategy to help organizations adapt,
              innovate and grow.
            </p>
            <p className="text-foreground">
              We don't just deliver services. We help businesses build the capabilities they need for what comes next.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.12em] text-electric uppercase hover:text-foreground">
              About NXT Wave Group <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Three pillars */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Our three core pillars" title="THREE PILLARS. ONE FORWARD-THINKING PARTNER." />
          <div className="mt-14 space-y-5">
            {pillars.map((p, i) => (
              <Reveal
                as="article"
                key={p.n}
                className={cn(
                  "group relative grid gap-8 overflow-hidden rounded-3xl border border-border p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-14",
                  i === 0 && "bg-card",
                  i === 1 && "bg-deep",
                  i === 2 && "bg-graphite",
                )}
              >
                <div aria-hidden="true" className="absolute -top-10 right-6 font-display text-[11rem] leading-none font-bold text-foreground/5 select-none lg:text-[16rem]">
                  {p.n}
                </div>
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl border border-cyan/40 text-cyan">
                      <p.Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="eyebrow">
                      Pillar {p.n} · {p.name}
                    </p>
                  </div>
                  <h3 className="display-3 mt-7 lg:text-[2.75rem]">{p.title}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{p.body}</p>
                  <Link to="/services/$slug" params={{ slug: p.slug }} className={cn(cta({ variant: i === 1 ? "primary" : "outline" }), "mt-8")}>
                    {p.cta}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
                <ul className="relative grid content-center gap-x-8 sm:grid-cols-2">
                  {p.services.map((s) => (
                    <li key={s} className="flex items-center gap-3 border-b border-foreground/10 py-3.5 font-display text-base">
                      <span className="size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AI automation */}
      <section className="section-y border-t border-border bg-graphite">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading
              eyebrow="AI Automation"
              title="INTELLIGENCE THAT MOVES BUSINESS FORWARD."
              lead={
                <p>
                  Move beyond manual processes. Integrate intelligent systems into your business and create more
                  efficient, connected operations.
                </p>
              }
            />
            <Link to="/services/$slug" params={{ slug: "ai-automation" }} className={cn(cta({ size: "lg" }), "self-start lg:self-end")}>
              Discover AI solutions
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <Reveal className="mt-14">
            <WorkflowDemo />
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {aiShowcase.map(([label, Icon], i) => (
              <Reveal as="li" key={label} delay={(i % 5) * 0.04} className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-4 transition-colors hover:border-cyan/50">
                <Icon className="size-5 shrink-0 text-cyan" aria-hidden="true" />
                <span className="text-sm leading-snug font-medium">{label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Remote resources (strategic priority) */}
      <section className="relative isolate overflow-hidden border-t border-border bg-deep">
        <div className="grid-lines absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="container-x section-y">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow">Global Remote Workforce</p>
              <h2 className="display-1 mt-5 text-[clamp(2.5rem,7vw,6rem)]">
                GLOBAL TALENT. <span className="text-signal">LOCAL IMPACT.</span>
              </h2>
              <p className="mt-6 font-display text-lg font-semibold tracking-[0.14em] sm:text-xl">BUILD YOUR TEAM BEYOND BORDERS.</p>
            </Reveal>
            <Reveal delay={0.1} className="space-y-4 text-lg leading-relaxed text-foreground/80">
              <p>
                Access skilled, dedicated remote professionals across technology, marketing, creative and business
                operations.
              </p>
              <p>
                NXT Wave Group helps businesses in the USA, Canada, UK and Europe extend their capabilities through
                global remote talent.
              </p>
              <div className="flex flex-wrap gap-3 pt-3">
                <Link to="/services/$slug" params={{ slug: "remote-resources" }} className={cta({ size: "lg" })}>
                  Build your remote team
                  <ArrowRight aria-hidden="true" />
                </Link>
                <a href="#remote-enquiry" className={cta({ variant: "outline", size: "lg" })}>
                  Discuss your requirements
                </a>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {remote?.details.map((cat, i) => {
              const Icon = roleIcons[cat.id] ?? Users;
              return (
                <Reveal as="article" key={cat.id} delay={i * 0.06} className="flex flex-col rounded-2xl border border-foreground/15 bg-background/60 p-6 backdrop-blur-sm">
                  <Icon className="size-6 text-cyan" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-wide uppercase">{cat.title}</h3>
                  <ul className="mt-5 space-y-2.5 text-[0.95rem] text-foreground/80">
                    {cat.items.map((role) => (
                      <li key={role} className="flex gap-2.5">
                        <Check className="mt-1 size-3.5 shrink-0 text-cyan" aria-hidden="true" />
                        {role}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services/$slug"
                    params={{ slug: "remote-resources" }}
                    hash={cat.id}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-cyan hover:text-foreground"
                  >
                    View {cat.title.toLowerCase()} roles <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <Reveal>
              <h3 className="display-3">BENEFITS</h3>
              <ul className="mt-6 divide-y divide-foreground/10 border-y border-foreground/10">
                {remote?.benefits.map((b) => (
                  <li key={b.title} className="flex items-center gap-3 py-4 font-display text-lg">
                    <Check className="size-4 shrink-0 text-cyan" aria-hidden="true" />
                    {b.title}.
                  </li>
                ))}
              </ul>
            </Reveal>
            <div>
              <Reveal>
                <h3 className="display-3">HOW IT WORKS</h3>
              </Reveal>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {remote?.method.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 0.06} className="rounded-2xl border border-foreground/15 bg-background/60 p-6">
                    <span className="font-display text-sm font-semibold text-cyan">0{i + 1}</span>
                    <h4 className="mt-4 font-display text-xl font-semibold tracking-wide uppercase">{s.title}</h4>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-foreground/75">{s.body}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <div id="remote-enquiry" className="mt-20 grid scroll-mt-28 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Remote resource enquiry</p>
              <h3 className="display-3 mt-4">TELL US WHO YOU NEED.</h3>
              <p className="mt-5 text-lg leading-relaxed text-foreground/80">
                Share the role, experience level and timing you have in mind. We will review your requirements and
                come back to discuss them.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <EnquiryForm kind="remote" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Digital growth */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Digital Growth"
            title="BE VISIBLE WHERE THE WORLD IS SEARCHING."
            lead={
              <>
                <p>
                  Search is evolving. Customers are discovering businesses through traditional search engines,
                  AI-powered answers and generative discovery platforms.
                </p>
                <p>We help businesses strengthen their visibility through integrated digital growth strategies.</p>
              </>
            }
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
            {growth.map((g, i) => (
              <Reveal key={g.id} delay={(i % 2) * 0.06} className="bg-background">
                <Link
                  to="/services/$slug"
                  params={{ slug: "digital-growth" }}
                  hash={g.id}
                  className="group flex h-full flex-col p-8 transition-colors hover:bg-card lg:p-10"
                >
                  <span className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-cyan">0{i + 1}</span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" aria-hidden="true" />
                  </span>
                  <h3 className="mt-10 font-display text-3xl font-semibold tracking-tight lg:text-4xl">{g.name}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{g.body}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow">Performance marketing includes</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {growthIncludes.map((x) => (
                  <li key={x} className="rounded-full border border-border px-4 py-2 text-sm text-foreground/85">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/services/$slug" params={{ slug: "digital-growth" }} className={cn(cta({ size: "lg" }), "shrink-0 self-start")}>
              Accelerate your digital growth
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. Digital solutions */}
      <section className="section-y border-t border-border bg-graphite">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Digital Solutions"
              title="FROM IDEAS TO DIGITAL EXPERIENCES."
              lead={<p>A technology partner for modern digital products, from the first idea to a working experience your customers can use.</p>}
            />
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {solutions.map((s) => (
                <li key={s} className="flex items-center gap-3 border-b border-border py-3.5 font-display">
                  <Target className="size-4 shrink-0 text-cyan" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
            <Link to="/services/$slug" params={{ slug: "digital-solutions" }} className={cn(cta({ size: "lg" }), "mt-10")}>
              Build your digital solution
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <Reveal delay={0.1}>
            <DeviceMockups />
          </Reveal>
        </div>
      </section>

      {/* 8. Connected ecosystem */}
      <section className="section-y border-t border-border">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our connected ecosystem"
            title="EVERYTHING CONNECTED. EVERYTHING WORKING TOGETHER."
            lead={<p>Select a capability to see how it complements the others.</p>}
          />
          <Reveal className="mt-14">
            <Ecosystem />
          </Reveal>
        </div>
      </section>

      {/* 9. Industries */}
      <section className="surface-light section-y">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Industries we serve" title="BUILT FOR BUSINESSES MOVING FORWARD." />
            <Link to="/industries" className={cn(cta({ variant: "outline" }), "shrink-0 self-start lg:self-end")}>
              View all industries
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => {
              const Icon = industryIcons[i] ?? Blocks;
              return (
                <Reveal key={ind.id} delay={(i % 3) * 0.05}>
                  <Link
                    to="/industries"
                    hash={ind.id}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-electric hover:shadow-panel"
                  >
                    <Icon className="size-6 text-electric" aria-hidden="true" />
                    <h3 className="mt-6 font-display text-xl font-semibold">{ind.name}</h3>
                    <p className="mt-2 text-muted-foreground">{ind.summary}</p>
                    <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                      {ind.applications.slice(0, 2).map((a) => (
                        <li key={a} className="flex gap-2.5">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-electric" aria-hidden="true" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Why NXT Wave Group */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Why NXT Wave Group" title="A BETTER WAY TO MOVE BUSINESS FORWARD." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {why.map(([title, body], i) => (
              <Reveal key={title} delay={(i % 3) * 0.05} className="group bg-background p-8 transition-colors hover:bg-card lg:p-10">
                <span className="font-display text-sm font-semibold text-cyan">0{i + 1}</span>
                <h3 className="mt-12 font-display text-xl font-semibold tracking-wide">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Approach */}
      <section className="section-y border-t border-border bg-graphite">
        <div className="container-x">
          <div className="flex items-end justify-between gap-8">
            <SectionHeading eyebrow="Our approach" title="FROM CHALLENGE TO POSSIBILITY." />
            <Scaling className="hidden size-10 shrink-0 text-cyan/60 lg:block" aria-hidden="true" />
          </div>
          <StepList steps={approach} className="mt-14" />
        </div>
      </section>

      {/* 12. Final CTA */}
      <CtaBand
        title="THE NEXT MOVE STARTS HERE."
        body="Whether you're looking to automate operations, expand your workforce or accelerate digital growth, let's explore what's possible."
        primary={{ label: "Start a conversation", to: "/contact" }}
        secondary={{ label: "Explore our services", to: "/services" }}
      />
    </>
  );
}
