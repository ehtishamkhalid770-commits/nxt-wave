import { ArrowDown, ArrowRight, Hand, Zap } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const steps = [
  { title: "Enquiry received", manual: "Read and copied from the inbox", auto: "Captured the moment it arrives" },
  { title: "Record created", manual: "Typed into the CRM by hand", auto: "Added to the CRM automatically" },
  { title: "Owner assigned", manual: "Forwarded when someone is free", auto: "Routed to the right person" },
  { title: "Follow-up sent", manual: "Written and sent individually", auto: "Sent on time, every time" },
  { title: "Report updated", manual: "Compiled in a spreadsheet", auto: "Reporting stays current" },
];

/** Shows one business workflow in two states: handled manually, and automated. */
export function WorkflowDemo({ className }: { className?: string }) {
  const [automated, setAutomated] = useState(false);

  return (
    <div className={cn("panel p-5 sm:p-8", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Workflow example</p>
          <p className="mt-2 font-display text-xl font-semibold">Enquiry to follow-up</p>
        </div>
        <div role="group" aria-label="Workflow mode" className="inline-flex self-start rounded-full border border-border bg-background p-1">
          {[
            { on: false, label: "Manual", Icon: Hand },
            { on: true, label: "Automated", Icon: Zap },
          ].map(({ on, label, Icon }) => (
            <button
              key={label}
              type="button"
              aria-pressed={automated === on}
              onClick={() => setAutomated(on)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-4 font-display text-xs font-semibold tracking-[0.12em] uppercase transition-colors",
                automated === on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <ol className="mt-8 grid gap-3 lg:grid-cols-5 lg:gap-2">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex lg:block">
            <div
              className={cn(
                "w-full rounded-xl border p-4 transition-all duration-500",
                automated ? "border-cyan/50 bg-deep/60" : "border-border bg-background/60",
              )}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={cn(
                    "inline-flex size-7 items-center justify-center rounded-full transition-colors duration-500",
                    automated ? "bg-cyan/20 text-cyan" : "bg-muted text-muted-foreground",
                  )}
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  {automated ? <Zap className="size-3.5" aria-hidden="true" /> : <Hand className="size-3.5" aria-hidden="true" />}
                </span>
              </div>
              <p className="mt-4 font-display text-base font-semibold">{s.title}</p>
              <p className="mt-1.5 text-sm leading-snug text-muted-foreground">{automated ? s.auto : s.manual}</p>
            </div>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute z-10 hidden size-5 items-center justify-center rounded-full bg-background lg:top-1/2 lg:-right-3.5 lg:flex lg:-translate-y-1/2",
                  automated ? "text-cyan" : "text-muted-foreground",
                )}
              >
                <ArrowRight className="size-3.5" />
              </span>
            )}
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="sr-only lg:hidden">
                <ArrowDown />
              </span>
            )}
          </li>
        ))}
      </ol>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {automated
          ? "Automated: each step triggers the next, and your team steps in where judgement is needed."
          : "Manual: every step waits for someone to pick it up. Switch to Automated to compare."}
      </p>
    </div>
  );
}
