import { cn } from "@/lib/utils";

const surfaces = [
  { tag: "Search engine", title: "A result on the page", lines: [90, 70] },
  { tag: "Answer engine", title: "A direct answer", lines: [95, 85, 60] },
  { tag: "Generative platform", title: "A referenced source", lines: [80, 92, 50] },
];

/** Abstract visual of the three places a brand can be discovered. */
export function SearchSurfaces({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative mx-auto w-full max-w-xl space-y-4", className)}>
      <div className="panel flex items-center gap-3 rounded-full px-5 py-3.5">
        <span className="size-2.5 rounded-full bg-cyan pulse-node" />
        <span className="h-2 w-2/3 rounded-full bg-foreground/30" />
      </div>
      {surfaces.map((s, i) => (
        <div key={s.tag} className="panel p-5" style={{ marginLeft: `${i * 6}%` }}>
          <div className="flex items-center justify-between">
            <span className="font-display text-[0.65rem] font-semibold tracking-[0.2em] text-cyan uppercase">{s.tag}</span>
            <span className="bg-signal h-1.5 w-10 rounded-full" />
          </div>
          <p className="mt-3 font-display text-base font-semibold">{s.title}</p>
          <div className="mt-3 space-y-2">
            {s.lines.map((w, j) => (
              <span key={j} className="block h-1.5 rounded-full bg-muted-foreground/30" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
