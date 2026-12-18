import { cva } from "class-variance-authority";

/** Shared call-to-action styling for links and buttons. */
export const cta = cva(
  "group/cta inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-glow hover:bg-primary/90 hover:-translate-y-0.5",
        outline:
          "border border-foreground/25 text-foreground hover:border-cyan hover:bg-foreground/5",
        ghost: "text-foreground hover:text-cyan",
      },
      size: {
        sm: "h-10 px-5 text-[0.7rem]",
        md: "h-12 px-6 text-xs",
        lg: "min-h-14 px-7 py-3 text-xs sm:text-[0.8rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
