import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useLocation,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { StickyCta } from "@/components/site/StickyCta";
import { cta } from "@/components/site/cta";
import { getOrigin } from "@/lib/origin";
import { jsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32 pb-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="display-2 mt-4 max-w-3xl">THIS PAGE HAS MOVED ON.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">
        The page you're looking for doesn't exist or has been moved. Let's get you back on course.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className={cta()}>
          Back to home
        </Link>
        <Link to="/services" className={cta({ variant: "outline" })}>
          Explore our services
        </Link>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => ({ origin: getOrigin() }),
  staleTime: Infinity,
  head: ({ loaderData, matches }) => {
    const origin = loaderData?.origin;
    const path = matches[matches.length - 1]?.pathname ?? "/";
    const url = origin ? `${origin}${path === "/" ? "/" : path.replace(/\/$/, "")}` : undefined;
    return {
      // Each content route sets its own title and description. Never add og:image or
      // twitter:image here: every page without its own would inherit the root's preview image.
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#07111F" },
        { title: `${site.name} | ${site.tagline}` },
        { name: "description", content: site.description },
        { name: "author", content: site.name },
        { property: "og:title", content: `${site.name} | ${site.tagline}` },
        { property: "og:description", content: site.description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: site.name },
        { name: "twitter:card", content: "summary_large_image" },
        ...(url ? [{ property: "og:url", content: url }] : []),
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap",
        },
        ...(url ? [{ rel: "canonical", href: url }] : []),
      ],
      scripts: [
        jsonLd({
          "@type": "Organization",
          name: site.name,
          slogan: site.tagline,
          description: site.description,
          ...(origin ? { url: origin, logo: `${origin}/favicon.svg` } : {}),
          areaServed: site.markets,
          knowsAbout: [
            "AI automation",
            "Custom software development",
            "Remote workforce",
            "Search engine optimization",
            "Answer engine optimization",
            "Generative engine optimization",
            "Performance marketing",
          ],
          ...(site.contact.email ? { email: site.contact.email } : {}),
          ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
          ...(site.contact.address ? { address: site.contact.address } : {}),
        }),
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { pathname } = useLocation();
  // The first page is server-rendered and must be visible at once; later pages fade in.
  const navigated = useRef(false);
  useEffect(() => {
    navigated.current = true;
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <Header />
        <motion.main
          id="main"
          key={pathname}
          initial={navigated.current ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </motion.main>
        <Footer />
        <StickyCta />
      </MotionConfig>
    </QueryClientProvider>
  );
}
