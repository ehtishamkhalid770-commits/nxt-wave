import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { megaMenu } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { cta } from "./cta";

const linkClass =
  "rounded-full px-3.5 py-2 font-display text-[0.8rem] font-medium tracking-wide text-foreground/80 transition-colors hover:text-foreground data-[status=active]:text-cyan";

export function Header() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [megaOpen]);

  const hoverOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const solid = scrolled || megaOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        solid ? "border-border bg-background/85 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div ref={megaRef}>
        <div className="container-x flex h-18 items-center justify-between gap-6 py-4">
          <Link to="/" aria-label="nxt wave group home" className="shrink-0 rounded-md">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <Link to="/" className={linkClass} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/about" className={linkClass}>
              About
            </Link>
            <div onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="services-menu"
                // Keyboard activation toggles; a pointer has already opened it on hover, so a click keeps it open.
                onClick={(e) => setMegaOpen((v) => (e.detail === 0 ? !v : true))}
                className={cn(linkClass, "inline-flex items-center gap-1.5", pathname.startsWith("/services") && "text-cyan")}
              >
                Services
                <ChevronDown className={cn("size-3.5 transition-transform duration-300", megaOpen && "rotate-180")} aria-hidden="true" />
              </button>
            </div>
            <Link to="/industries" className={linkClass}>
              Industries
            </Link>
            <Link to="/insights" className={linkClass}>
              Insights
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/contact" className={cn(cta({ size: "sm" }), "hidden sm:inline-flex")}>
              Let's talk
              <ArrowRight aria-hidden="true" />
            </Link>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-foreground/15 text-foreground lg:hidden"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full overflow-y-auto border-border bg-background p-0 sm:max-w-md">
                <div className="flex min-h-full flex-col px-6 pt-6 pb-8">
                  <SheetTitle className="text-left">
                    <Logo />
                  </SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                  <nav aria-label="Mobile" className="mt-8 flex flex-col">
                    {(
                      [
                        ["/", "Home"],
                        ["/about", "About"],
                      ] as const
                    ).map(([to, label]) => (
                      <Link key={to} to={to} className="border-b border-border py-4 font-display text-xl font-medium">
                        {label}
                      </Link>
                    ))}
                    <Accordion type="single" collapsible className="border-b border-border">
                      <AccordionItem value="services" className="border-none">
                        <AccordionTrigger className="py-4 font-display text-xl font-medium hover:no-underline">
                          Services
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <Link to="/services" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan">
                            All services <ArrowUpRight className="size-4" aria-hidden="true" />
                          </Link>
                          {megaMenu.map((group) => (
                            <div key={group.title} className="mb-5 last:mb-0">
                              <p className="eyebrow mb-2">{group.title}</p>
                              <ul className="space-y-1">
                                {group.items.map((item) => (
                                  <li key={item.label}>
                                    <Link
                                      to="/services/$slug"
                                      params={{ slug: item.slug }}
                                      {...(item.hash ? { hash: item.hash } : {})}
                                      className="block py-2 text-base text-foreground/85"
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                    {(
                      [
                        ["/industries", "Industries"],
                        ["/insights", "Insights"],
                        ["/contact", "Contact"],
                      ] as const
                    ).map(([to, label]) => (
                      <Link key={to} to={to} className="border-b border-border py-4 font-display text-xl font-medium">
                        {label}
                      </Link>
                    ))}
                  </nav>
                  <Link to="/contact" className={cn(cta({ size: "lg" }), "mt-8 w-full")}>
                    Let's talk
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="services-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onPointerEnter={hoverOpen}
              onPointerLeave={hoverClose}
              className="absolute inset-x-0 top-full hidden border-b border-border bg-background/95 shadow-panel backdrop-blur-xl lg:block"
            >
              <div className="container-x grid grid-cols-[1fr_1fr_1fr_0.9fr] gap-8 py-10">
                {megaMenu.map((group) => (
                  <div key={group.title}>
                    <Link to="/services/$slug" params={{ slug: group.slug }} className="group inline-block rounded-md">
                      <p className="eyebrow">{group.title}</p>
                      <p className="mt-2 max-w-[22ch] text-sm text-muted-foreground">{group.blurb}</p>
                    </Link>
                    <ul className="mt-5 space-y-1 border-t border-border pt-4">
                      {group.items.map((item) => (
                        <li key={item.label}>
                          <Link
                            to="/services/$slug"
                            params={{ slug: item.slug }}
                            {...(item.hash ? { hash: item.hash } : {})}
                            className="group flex items-center justify-between rounded-lg px-3 py-2.5 font-display text-[0.95rem] text-foreground/90 transition-colors hover:bg-accent hover:text-foreground"
                          >
                            {item.label}
                            <ArrowUpRight className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6">
                  <div>
                    <p className="font-display text-lg font-semibold">Not sure where to start?</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      See how technology, talent and digital growth fit together.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-col gap-2">
                    <Link to="/services" className={cta({ variant: "outline", size: "sm" })}>
                      All services
                    </Link>
                    <Link to="/contact" className={cta({ size: "sm" })}>
                      Let's talk <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
