import { Link, useLocation } from "@tanstack/react-router";
import { MessageSquareText } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** A quiet consultation shortcut that appears once the visitor has scrolled past the first screen. */
export function StickyCta() {
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/contact")) return null;

  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 transition-all duration-500 sm:right-6 sm:bottom-6",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <Link
        to="/contact"
        tabIndex={shown ? 0 : -1}
        aria-hidden={!shown}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground/15 bg-primary px-5 font-display text-xs font-semibold tracking-[0.12em] text-primary-foreground uppercase shadow-glow transition-transform hover:-translate-y-0.5"
      >
        <MessageSquareText className="size-4" aria-hidden="true" />
        Book a consultation
      </Link>
    </div>
  );
}
