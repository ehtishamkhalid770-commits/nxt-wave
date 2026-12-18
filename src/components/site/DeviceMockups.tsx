import { cn } from "@/lib/utils";

/** Abstract product visuals: a browser window and a phone, drawn in the brand's own shapes. */
export function DeviceMockups({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative mx-auto w-full max-w-2xl pr-10 pb-10 sm:pr-16", className)}>
      <div className="shadow-panel overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-foreground/20" />
          <span className="size-2.5 rounded-full bg-foreground/20" />
          <span className="size-2.5 rounded-full bg-foreground/20" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-muted" />
        </div>
        <div className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[7rem_1fr]">
          <div className="space-y-2.5 border-r border-border p-3 sm:p-4">
            <span className="bg-signal block h-2 w-3/4 rounded-full" />
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="block h-2 rounded-full bg-muted" style={{ width: `${55 + ((i * 17) % 40)}%` }} />
            ))}
          </div>
          <div className="space-y-4 p-4 sm:p-6">
            <span className="block h-3 w-2/5 rounded-full bg-foreground/70" />
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-xl border border-border bg-background/60 p-3">
                  <span className="block h-1.5 w-1/2 rounded-full bg-muted-foreground/50" />
                  <span className={cn("mt-3 block h-3 rounded-full", i === 1 ? "bg-signal w-4/5" : "w-3/5 bg-foreground/30")} />
                </div>
              ))}
            </div>
            <div className="flex h-28 items-end gap-2 rounded-xl border border-border bg-background/60 p-3 sm:h-36">
              {[38, 52, 44, 66, 58, 78, 70, 92].map((h, i) => (
                <span key={i} className={cn("flex-1 rounded-t", i > 5 ? "bg-cyan" : "bg-electric/60")} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="drift shadow-panel absolute right-0 bottom-0 w-28 overflow-hidden rounded-[1.6rem] border border-foreground/20 bg-graphite p-2 sm:w-40">
        <div className="space-y-2.5 rounded-[1.1rem] bg-background p-3">
          <span className="mx-auto block h-1 w-8 rounded-full bg-foreground/25" />
          <span className="bg-signal block h-16 rounded-lg sm:h-24" />
          <span className="block h-2 w-3/4 rounded-full bg-foreground/60" />
          <span className="block h-2 w-1/2 rounded-full bg-muted" />
          <span className="block h-7 rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
}
