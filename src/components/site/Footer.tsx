import { Link } from "@tanstack/react-router";
import { megaMenu, site } from "@/lib/site";
import { Logo } from "./Logo";

const company = [
  ["/about", "About"],
  ["/services", "Our services"],
  ["/industries", "Industries"],
  ["/insights", "Insights"],
  ["/contact", "Contact"],
] as const;

export function Footer() {
  const { email, phone, address, legalName } = site.contact;
  return (
    <footer className="border-t border-border bg-graphite">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.4fr]">
          <div>
            <Link to="/" aria-label="nxt wave group home" className="inline-block rounded-md">
              <Logo />
            </Link>
            <p className="mt-5 font-display text-lg font-medium">{site.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A global technology, AI and digital growth partner, working remotely with businesses in the United States,
              Canada, the United Kingdom and Europe.
            </p>
            {(email || phone || address) && (
              <address className="mt-6 space-y-1 text-sm text-muted-foreground not-italic">
                {email && (
                  <a className="block hover:text-foreground" href={`mailto:${email}`}>
                    {email}
                  </a>
                )}
                {phone && (
                  <a className="block hover:text-foreground" href={`tel:${phone}`}>
                    {phone}
                  </a>
                )}
                {address && <span className="block">{address}</span>}
              </address>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {megaMenu.map((group) => (
              <div key={group.title}>
                <p className="eyebrow">{group.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to="/services/$slug"
                        params={{ slug: item.slug }}
                        {...(item.hash ? { hash: item.hash } : {})}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="eyebrow">Company</p>
              <ul className="mt-4 space-y-2.5">
                {company.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {legalName ?? site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link to="/privacy" className="hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-foreground">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
