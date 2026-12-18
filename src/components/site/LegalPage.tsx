import { Link } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";
import { Breadcrumbs } from "./sections";

export type LegalSection = { heading: string; paragraphs: string[]; list?: string[] };

/** Shared layout for the policy pages. The notice makes clear these are drafts awaiting legal review. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <article className="container-x max-w-4xl pt-32 pb-24 lg:pt-44">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: title }]} />
      <h1 className="display-2 mt-8">{title}</h1>
      <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{intro}</p>
      <p className="mt-8 flex items-start gap-2.5 rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-3 text-sm text-foreground/90">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Draft for review.</strong> This page is a general template. Items in square
          brackets are placeholders for details that have not been provided, and the text should be reviewed by a
          qualified legal adviser before the site is relied on.
        </span>
      </p>
      <div className="mt-12 space-y-10">
        {sections.map((s, i) => (
          <section key={s.heading}>
            <h2 className="display-3">
              {i + 1}. {s.heading}
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-foreground/85">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list && (
                <ul className="list-disc space-y-2 pl-6 marker:text-cyan">
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-14 border-t border-border pt-8 text-muted-foreground">
        Questions about this page?{" "}
        <Link to="/contact" className="text-cyan underline underline-offset-4 hover:text-foreground">
          Contact us
        </Link>
        .
      </p>
    </article>
  );
}
