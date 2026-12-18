import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { cta } from "@/components/site/cta";
import { Breadcrumbs } from "@/components/site/sections";
import { formatDate, getArticle, relatedArticles } from "@/content/insights";
import { jsonLd, organizationRef, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article, related: relatedArticles(article) };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    if (!a) return { meta: pageMeta({ title: "Article not found", description: site.description, noindex: true }) };
    return {
      meta: [
        ...pageMeta({ title: a.title, description: a.excerpt, type: "article" }),
        { property: "article:published_time", content: a.published },
        { property: "article:section", content: a.category },
      ],
      scripts: [
        jsonLd({
          "@type": "Article",
          headline: a.title,
          description: a.excerpt,
          articleSection: a.category,
          datePublished: a.published,
          author: organizationRef,
          publisher: organizationRef,
        }),
      ],
    };
  },
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleNotFound,
  component: ArticlePage,
});

function ArticleNotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32 pb-24">
      <p className="eyebrow">Article not found</p>
      <h1 className="display-2 mt-4">WE COULDN'T FIND THAT ARTICLE.</h1>
      <Link to="/insights" className={cn(cta(), "mt-8")}>
        Back to insights
      </Link>
    </section>
  );
}

function ArticlePage() {
  const { article: a, related } = Route.useLoaderData();

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden border-b border-border pt-32 pb-14 lg:pt-44 lg:pb-20">
          <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
          <div className="container-x max-w-4xl">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Insights", to: "/insights" }, { label: a.title }]} />
            <Link to="/insights" search={{ category: a.category }} className="eyebrow mt-8 inline-block hover:text-foreground">
              {a.category}
            </Link>
            <h1 className="display-2 mt-4">{a.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{a.excerpt}</p>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-muted-foreground">Author</dt>
                <dd className="mt-1 font-medium">{a.author}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Published</dt>
                <dd className="mt-1 font-medium">
                  <time dateTime={a.published}>{formatDate(a.published)}</time>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Reading time</dt>
                <dd className="mt-1 font-medium">{a.readMinutes} minutes</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="container-x max-w-4xl py-14 lg:py-20">
          <p className="flex items-start gap-2.5 rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-3 text-sm text-foreground/90">
            <Info className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
            <span>
              <strong className="font-semibold">Demonstration content.</strong> This is a sample article with a sample
              author and date, shown to illustrate the knowledge center.
            </span>
          </p>
          <div className="mt-10 space-y-10">
            {a.body.map((block, i) => (
              <section key={block.heading ?? i}>
                {block.heading && <h2 className="display-3">{block.heading}</h2>}
                <div className={cn("space-y-5 text-lg leading-relaxed text-foreground/85", block.heading && "mt-5")}>
                  {block.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {block.list && (
                    <ul className="list-disc space-y-2 pl-6 marker:text-cyan">
                      {block.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="panel mt-14 flex flex-col gap-5 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-semibold">Want to talk this through?</p>
              <p className="mt-1 text-muted-foreground">Tell us what you are working on and we will explore what's possible.</p>
            </div>
            <Link to="/contact" className={cn(cta(), "shrink-0")}>
              Start a conversation <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      <section className="border-t border-border bg-graphite py-16 lg:py-24" aria-labelledby="related-heading">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <h2 id="related-heading" className="display-3">
              Related articles
            </h2>
            <Link to="/insights" className="inline-flex items-center gap-2 text-sm font-medium text-cyan hover:text-foreground">
              <ArrowLeft className="size-4" aria-hidden="true" /> All insights
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to="/insights/$slug"
                params={{ slug: r.slug }}
                className="group flex h-full flex-col rounded-2xl border border-border bg-background p-7 transition-colors hover:border-cyan/60"
              >
                <span className="eyebrow">{r.category}</span>
                <span className="mt-6 font-display text-xl font-semibold group-hover:text-cyan">{r.title}</span>
                <span className="mt-auto flex items-center justify-between pt-8 text-sm text-muted-foreground">
                  {r.readMinutes} min read <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
