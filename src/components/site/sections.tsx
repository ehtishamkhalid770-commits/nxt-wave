import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { WaveField } from "./WaveField";
import { cta } from "./cta";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("max-w-4xl", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className={cn("display-2", eyebrow && "mt-4")}>{title}</Tag>
      {lead && <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">{lead}</div>}
    </Reveal>
  );
}

export type Crumb = { label: string; to?: "/" | "/services" | "/insights" };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {item.to ? (
              <Link to={item.to} className="hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground/90">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  wave = true,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  wave?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
      {wave && (
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[70%] opacity-60">
          <WaveField intensity={0.8} />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background/70 to-background" aria-hidden="true" />
      <div className="container-x">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <p className={cn("eyebrow rise-in", crumbs && "mt-8")}>{eyebrow}</p>
        <h1 className="display-2 rise-in mt-5 max-w-5xl lg:text-[4.5rem]">{title}</h1>
        <div className="rise-in mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">{lead}</div>
        {children && <div className="rise-in mt-10 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="w-full border-t border-border">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`} className="border-b border-border">
          <AccordionTrigger className="gap-6 py-6 text-left font-display text-lg font-medium hover:no-underline sm:text-xl">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-6 text-base leading-relaxed text-muted-foreground">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function StepList({ steps, className }: { steps: readonly { title: string; body: string }[]; className?: string }) {
  return (
    <ol className={cn("grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2", steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5", className)}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.06} className="group bg-background p-7 transition-colors hover:bg-card">
          <span className="font-display text-sm font-semibold text-cyan">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-8 font-display text-xl font-semibold tracking-wide uppercase">{s.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function CtaBand({
  title,
  body,
  primary,
  secondary,
}: {
  title: string;
  body: string;
  primary: { label: string; to: "/contact" | "/services"; search?: { form?: string } };
  secondary?: { label: string; to: "/contact" | "/services" };
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-border">
      <div className="absolute inset-0 -z-10 opacity-80">
        <WaveField intensity={1.3} />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background/40 to-background/90" aria-hidden="true" />
      <div className="container-x section-y text-center">
        <Reveal className="mx-auto max-w-4xl">
          <h2 className="display-1 text-[clamp(2.5rem,7vw,5.5rem)]">{title}</h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">{body}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to={primary.to} {...(primary.search ? { search: primary.search } : {})} className={cta({ size: "lg" })}>
              {primary.label}
              <ArrowRight aria-hidden="true" />
            </Link>
            {secondary && (
              <Link to={secondary.to} className={cta({ variant: "outline", size: "lg" })}>
                {secondary.label}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
