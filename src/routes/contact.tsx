import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/sections";
import { pageMeta } from "@/lib/seo";
import { serviceOptions, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  validateSearch: (search): { form?: string; service?: string } => {
    const form = search["form"];
    const service = search["service"];
    return {
      ...(form === "remote" ? { form } : {}),
      ...(typeof service === "string" && service ? { service } : {}),
    };
  },
  head: () => ({
    meta: pageMeta({
      title: "Contact Us: Let's Talk About What's Next",
      description:
        "Start a conversation with NXT Wave Group about AI automation, remote resources, software development or digital growth.",
    }),
  }),
  component: ContactPage,
});

const routes = [
  ["Remote resource enquiries", "Tell us the roles and experience you need."],
  ["AI automation consultations", "Explore which processes could be automated."],
  ["Digital growth consultations", "Discuss SEO, AEO, GEO and performance marketing."],
  ["Software and development projects", "Share what you want to build."],
  ["Strategic business partnerships", "Talk to us about working together."],
] as const;

function ContactPage() {
  const { form, service } = Route.useSearch();
  const navigate = Route.useNavigate();
  const remote = form === "remote";
  const preset = serviceOptions.find((o) => o === service);
  const { email, phone, address } = site.contact;

  const tabs = [
    { key: "general", label: "General enquiry", active: !remote },
    { key: "remote", label: "Remote resources", active: remote },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="LET'S TALK ABOUT WHAT'S NEXT."
        lead="Tell us about your business and what you want to achieve. Choose a general enquiry, or the dedicated form for remote workforce requirements."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
        wave={false}
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <h2 className="display-3">WHAT WE CAN HELP WITH.</h2>
            <ul className="mt-6 border-t border-border">
              {routes.map(([title, body]) => (
                <li key={title} className="border-b border-border py-4">
                  <p className="font-display text-lg font-medium">{title}</p>
                  <p className="mt-1 text-muted-foreground">{body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <h2 className="eyebrow">Working with us</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                We work remotely with businesses in the United States, Canada, the United Kingdom and Europe. The
                enquiry form is the best way to reach us.
              </p>
              {(email || phone || address) && (
                <address className="mt-5 space-y-3 not-italic">
                  {email && (
                    <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-cyan">
                      <Mail className="size-4 text-cyan" aria-hidden="true" /> {email}
                    </a>
                  )}
                  {phone && (
                    <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-3 hover:text-cyan">
                      <Phone className="size-4 text-cyan" aria-hidden="true" /> {phone}
                    </a>
                  )}
                  {address && (
                    <p className="flex items-start gap-3">
                      <MapPin className="mt-1 size-4 text-cyan" aria-hidden="true" /> {address}
                    </p>
                  )}
                </address>
              )}
            </div>

            <Link to="/services" className="mt-10 inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.12em] text-cyan uppercase hover:text-foreground">
              Explore our services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div id="form" className="scroll-mt-28">
            <div role="group" aria-label="Enquiry type" className="mb-5 inline-flex rounded-full border border-border bg-card p-1">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={t.active}
                  onClick={() =>
                    navigate({
                      to: ".",
                      search: (prev) => {
                        const { form: _f, ...rest } = prev;
                        return t.key === "remote" ? { ...rest, form: "remote" } : rest;
                      },
                      replace: true,
                      resetScroll: false,
                    })
                  }
                  className={cn(
                    "h-11 rounded-full px-5 font-display text-xs font-semibold tracking-[0.12em] uppercase transition-colors",
                    t.active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {remote ? (
              <EnquiryForm key="remote" kind="remote" />
            ) : (
              <EnquiryForm key={`contact-${preset ?? ""}`} kind="contact" {...(preset ? { defaultService: preset } : {})} />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
