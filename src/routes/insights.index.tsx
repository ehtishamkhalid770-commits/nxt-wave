import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Info, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PageHero } from "@/components/site/sections";
import { articles, categories, formatDate, type Article } from "@/content/insights";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/insights/")({
  validateSearch: (search): { q?: string; category?: string } => {
    const q = search["q"];
    const category = search["category"];
    return {
      ...(typeof q === "string" && q ? { q: q.slice(0, 80) } : {}),
      ...(typeof category === "string" && category ? { category } : {}),
    };
  },
  head: () => ({
    meta: pageMeta({
      title: "Insights: AI, Remote Work, Search & Growth",
      description:
        "The Nxt Wave Group knowledge center: practical articles on AI automation, digital transformation, remote workforce, SEO, AEO, GEO and performance marketing.",
    }),
  }),
  component: InsightsPage,
});

export function SampleNotice({ className }: { className?: string }) {
  return (
    <p className={cn("flex items-start gap-2.5 rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-3 text-sm text-foreground/90", className)}>
      <Info className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
      <span>
        <strong className="font-semibold">Demonstration content.</strong> These are sample articles with sample authors
        and dates, shown to illustrate the knowledge center. They will be replaced with published articles.
      </span>
    </p>
  );
}

function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  return (
    <article className="h-full">
      <Link
        to="/insights/$slug"
        params={{ slug: article.slug }}
        className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/60"
      >
        <span className="flex items-center justify-between gap-4">
          <span className="eyebrow">{article.category}</span>
          <span className="rounded-full border border-border px-2.5 py-0.5 text-[0.68rem] tracking-wide text-muted-foreground uppercase">Sample</span>
        </span>
        <h3 className={cn("mt-8 font-display font-semibold tracking-tight group-hover:text-cyan", large ? "text-2xl lg:text-3xl" : "text-xl")}>
          {article.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <span className="mt-auto flex items-center justify-between gap-4 pt-8 text-sm text-muted-foreground">
          <span>
            <time dateTime={article.published}>{formatDate(article.published)}</time> · {article.readMinutes} min read
          </span>
          <ArrowUpRight className="size-4 shrink-0 group-hover:text-cyan" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}

function InsightsPage() {
  const { q = "", category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = categories.find((c) => c === category);
  const term = q.trim().toLowerCase();
  const filtering = term.length > 0 || activeCategory !== undefined;

  const results = articles.filter((a) => {
    if (activeCategory && a.category !== activeCategory) return false;
    if (!term) return true;
    return `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(term);
  });
  const featured = articles.filter((a) => a.featured);

  const setQuery = (value: string) =>
    navigate({
      to: ".",
      search: (prev) => {
        const { q: _q, ...rest } = prev;
        return value ? { ...rest, q: value } : rest;
      },
      replace: true,
      resetScroll: false,
    });

  const setCategory = (value: string | undefined) =>
    navigate({
      to: ".",
      search: (prev) => {
        const { category: _c, ...rest } = prev;
        return value ? { ...rest, category: value } : rest;
      },
      replace: true,
      resetScroll: false,
    });

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="IDEAS FOR WHAT COMES NEXT."
        lead="Practical thinking on AI, automation, remote work, search and business growth."
        crumbs={[{ label: "Home", to: "/" }, { label: "Insights" }]}
        wave={false}
      />

      <section className="section-y">
        <div className="container-x">
          <SampleNotice />

          {!filtering && (
            <div className="mt-12">
              <h2 className="display-3">Featured articles</h2>
              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {featured.map((a) => (
                  <ArticleCard key={a.slug} article={a} large />
                ))}
              </div>
            </div>
          )}

          <div className="mt-16">
            <h2 className="display-3">{filtering ? "Search results" : "All articles"}</h2>
            <div className="mt-8 flex flex-col gap-5">
              <div className="relative max-w-xl">
                <label htmlFor="insights-search" className="sr-only">
                  Search articles
                </label>
                <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input
                  id="insights-search"
                  type="search"
                  value={q}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles"
                  maxLength={80}
                  className="h-12 rounded-full border-input bg-card pr-4 pl-11 text-base md:text-base"
                />
              </div>
              <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={!activeCategory}
                  onClick={() => setCategory(undefined)}
                  className={cn(
                    "h-10 rounded-full border px-4 text-sm transition-colors",
                    !activeCategory ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground/85 hover:border-foreground/40",
                  )}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={activeCategory === c}
                    onClick={() => setCategory(activeCategory === c ? undefined : c)}
                    className={cn(
                      "h-10 rounded-full border px-4 text-sm transition-colors",
                      activeCategory === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground/85 hover:border-foreground/40",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "article" : "articles"}
              {activeCategory ? ` in ${activeCategory}` : ""}
              {term ? ` matching "${q.trim()}"` : ""}
            </p>

            {results.length > 0 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            ) : (
              <div className="panel mt-6 flex flex-col items-start gap-4 p-8">
                <p className="font-display text-xl font-semibold">No articles match yet.</p>
                <p className="text-muted-foreground">Try a different search term or category.</p>
                <button
                  type="button"
                  onClick={() => navigate({ to: ".", search: {}, replace: true, resetScroll: false })}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm hover:border-foreground/40"
                >
                  <X className="size-4" aria-hidden="true" />
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
