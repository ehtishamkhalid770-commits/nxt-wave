import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { ServiceSlug } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";

const nodes: { label: string; body: string; slug: ServiceSlug; links: number[] }[] = [
  {
    label: "AI & Automation",
    body: "Intelligent workflows connect the systems behind every other capability, from lead handling to reporting.",
    slug: "ai-automation",
    links: [1, 5],
  },
  {
    label: "Digital Development",
    body: "Websites, applications and integrations give automation and marketing a solid product to work with.",
    slug: "digital-solutions",
    links: [0, 3],
  },
  {
    label: "Remote Workforce",
    body: "Dedicated professionals provide the skills to build, run and grow each part of the ecosystem.",
    slug: "remote-resources",
    links: [1, 5],
  },
  {
    label: "SEO / AEO / GEO",
    body: "Search optimization makes your digital presence discoverable across search engines and AI-powered answers.",
    slug: "digital-growth",
    links: [1, 4],
  },
  {
    label: "Performance Marketing",
    body: "Paid campaigns turn visibility into qualified opportunities, supported by optimized landing pages.",
    slug: "digital-growth",
    links: [3, 0],
  },
  {
    label: "Business Operations",
    body: "Operational support and automation keep enquiries, customers and day-to-day work moving.",
    slug: "remote-resources",
    links: [0, 2],
  },
];

const pos = (i: number, r = 38) => {
  const angle = (-90 + i * 60) * (Math.PI / 180);
  return { x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) };
};

/** Interactive diagram: choose a capability to see how it connects to the others. */
export function Ecosystem() {
  const [active, setActive] = useState(0);
  const current = nodes[active] ?? nodes[0];
  if (!current) return null;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="relative mx-auto aspect-square w-full max-w-[36rem]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
          <circle cx="50" cy="50" r="38" fill="none" stroke="var(--border)" strokeWidth="0.3" />
          <circle cx="50" cy="50" r="24" fill="none" stroke="var(--border)" strokeWidth="0.2" strokeDasharray="1 2" />
          {nodes.map((_, i) => {
            const p = pos(i);
            const on = i === active;
            return (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                stroke={on ? "var(--cyan)" : "var(--electric)"}
                strokeWidth={on ? 0.6 : 0.3}
                strokeOpacity={on ? 1 : 0.45}
                className="dash-flow"
                style={{ strokeDasharray: "1.2 2.2" }}
              />
            );
          })}
          {current.links.map((j) => {
            const a = pos(active);
            const b = pos(j);
            return (
              <path
                key={j}
                d={`M${a.x} ${a.y} Q50 50 ${b.x} ${b.y}`}
                fill="none"
                stroke="var(--cyan)"
                strokeWidth="0.45"
                strokeOpacity="0.8"
                className="dash-flow"
                style={{ strokeDasharray: "1.2 2.2" }}
              />
            );
          })}
        </svg>

        <div className="absolute top-1/2 left-1/2 flex size-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan/40 bg-deep text-center shadow-glow">
          <LogoMark className="size-6 sm:size-9" />
          <span className="mt-1 font-display text-[0.55rem] leading-tight font-semibold sm:text-xs">Nxt Wave Group</span>
        </div>

        {nodes.map((n, i) => {
          const p = pos(i);
          const on = i === active;
          const linked = current.links.includes(i);
          return (
            <button
              key={n.label}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(i)}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={cn(
                "absolute flex min-h-11 w-[5.4rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border px-2 py-1.5 text-center font-display text-[0.62rem] leading-tight font-semibold transition-all duration-300 sm:w-32 sm:text-xs",
                on
                  ? "scale-105 border-cyan bg-primary text-primary-foreground shadow-glow"
                  : linked
                    ? "border-cyan/60 bg-card text-foreground"
                    : "border-border bg-card text-foreground/80 hover:border-foreground/40",
              )}
            >
              {n.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="panel p-7 sm:p-9">
        <p className="eyebrow">Connected capability</p>
        <h3 className="display-3 mt-3">{current.label}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{current.body}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          Works closely with:{" "}
          <span className="text-foreground">{current.links.map((j) => nodes[j]?.label).join(" and ")}</span>
        </p>
        <Link
          to="/services/$slug"
          params={{ slug: current.slug }}
          className="mt-7 inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.12em] text-cyan uppercase hover:text-foreground"
        >
          Explore this service <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
