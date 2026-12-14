import { useState } from "react";
import { useEnquiryModal } from "./EnquiryModal";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Digital Marketing",
    price: 7999 as number | null,
    sub: "Consistent content and search visibility across the platforms your customers use.",
    includes: [
      "4-5 posts/week (reels, videos & photos)",
      "SEO",
      "Handles all platforms (Meta, LinkedIn, Google, etc.)",
    ],
    addons: [
      { id: "meta-ads", label: "Meta Ads", price: 4999 as number | null },
      { id: "google-ads", label: "Google Ads", price: 4999 as number | null },
    ],
    cta: "Start your project",
    featured: false,
  },
  {
    name: "Website",
    price: 19999 as number | null,
    sub: "Custom business website designed around what your customers need to see and do.",
    includes: [
      "Custom UI/UX design",
      "Mobile-first responsive build",
      "Business pages & content structure",
      "WhatsApp / enquiry integration",
      "SEO-ready structure",
    ],
    cta: "Start your project",
    featured: false,
  },
  {
    name: "Website + Google Business Profile",
    price: 24999 as number | null,
    sub: "Everything in the website package, plus a stronger local business presence.",
    includes: [
      "Everything in Website",
      "Google Business Profile setup",
      "Local business information",
      "Location & directions",
      "Local-search-ready structure",
    ],
    cta: "Start your project",
    featured: true,
  },
];

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Addon = { id: string; label: string; price: number | null };

function AdLogo({ id }: { id: string }) {
  if (id === "meta-ads")
    return (
      <svg viewBox="0 0 24 12" className="h-3 w-5 shrink-0 text-meta" aria-hidden>
        <path
          d="M12 6c-2-3-3.5-4-5.5-4C3.5 2 2 4 2 6s1.5 4 4.5 4c2 0 3.5-1 5.5-4zm0 0c2 3 3.5 4 5.5 4 3 0 4.5-2 4.5-4s-1.5-4-4.5-4C15.5 2 14 3 12 6z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (id === "google-ads")
    return (
      <svg viewBox="0 0 48 48" className="size-4 shrink-0" aria-hidden>
        <path
          className="fill-google-yellow"
          d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
        />
        <path
          className="fill-google-red"
          d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
        />
        <path
          className="fill-google-green"
          d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
        />
        <path
          className="fill-google-blue"
          d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
        />
      </svg>
    );
  return null;
}

function CardFx({ featured }: { featured: boolean }) {
  return (
    <>
      <span
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
          featured ? "bg-brand" : "bg-ink",
        )}
      />
      <span
        className={cn(
          "card-shine pointer-events-none absolute -inset-y-4 left-0 w-1/3 bg-gradient-to-r from-transparent to-transparent blur-md",
          featured ? "via-brand/25" : "via-ink/10",
        )}
      />
    </>
  );
}

function priceLabel(base: number | null, addons: Addon[]) {
  const unpriced = addons.some((a) => a.price === null);
  const sum = addons.reduce((t, a) => t + (a.price ?? 0), 0);
  if (base === null && addons.length === 0) return "Price on request";
  if (base === null) return unpriced || sum === 0 ? "Price on request" : formatINR(sum);
  const total = formatINR(base + sum);
  return unpriced ? `${total} + add-on quote` : total;
}

export function Pricing({
  headingLevel = "h2",
  preview = false,
}: { headingLevel?: "h1" | "h2"; preview?: boolean } = {}) {
  const Heading = headingLevel;
  const openEnquiry = useEnquiryModal();
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const toggleAddon = (tier: string, id: string) =>
    setSelected((prev) => {
      const cur = prev[tier] ?? [];
      return { ...prev, [tier]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });
  const chosenAddons = (t: (typeof tiers)[number]): Addon[] =>
    "addons" in t ? t.addons.filter((a) => (selected[t.name] ?? []).includes(a.id)) : [];
  const customSoftwareButton = (
    <button
      type="button"
      onClick={() => openEnquiry({ service: "Custom software" })}
      className="group flex w-full max-w-xl flex-col gap-4 rounded-xl border border-border bg-card p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-panel"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="label-mono text-muted-foreground">Custom pricing</span>
          <h3 className="mt-2 text-lg font-medium tracking-tight">Custom Software</h3>
        </div>
        <span className="inline-flex items-center gap-2 rounded-md border border-input px-3 py-1.5 text-sm font-medium transition-colors group-hover:bg-ivory-3">
          Talk about your project
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        Software built around how your business runs: CRM, customer portal, dashboard, or something
        else entirely.
      </p>
    </button>
  );
  return (
    <section id="pricing" className="relative overflow-hidden bg-ivory py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 atmosphere-ivory opacity-80" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
          <div>
            <span className="label-mono text-brand">Pricing</span>
            <Heading className="headline heading-section mt-4">Clear starting points.</Heading>
          </div>
          <p className="max-w-sm text-[15px] text-muted-foreground">
            Tell us about your business and the problem you're solving. We'll scope the right
            website or software and quote it clearly.
          </p>
        </Reveal>

        {preview ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {tiers.map((t, i) => (
                <Reveal key={t.name} delay={i * 90} className="h-full">
                  <Link
                    to="/pricing"
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-xl border p-7 transition-all duration-300 hover:-translate-y-1",
                      t.featured
                        ? "border-transparent bg-ink text-ink-fg shadow-panel-dark"
                        : "border-border bg-card hover:shadow-panel",
                    )}
                  >
                    {t.featured && (
                      <div className="pointer-events-none absolute inset-0 grid-lines-dark opacity-50" />
                    )}
                    <CardFx featured={t.featured} />
                    <div className="relative flex items-center justify-between">
                      <span
                        className={cn(
                          "label-mono",
                          t.featured ? "text-brand" : "text-muted-foreground",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {t.featured && (
                        <span className="rounded-full bg-brand px-2.5 py-1 font-mono text-[10px] tracking-wider text-primary-foreground uppercase">
                          Popular
                        </span>
                      )}
                    </div>
                    <h3 className="relative mt-5 text-lg font-medium tracking-tight">{t.name}</h3>
                    <p
                      className={cn(
                        "relative mt-2 text-sm",
                        t.featured ? "text-ink-muted" : "text-muted-foreground",
                      )}
                    >
                      {t.sub}
                    </p>
                    <p className="relative mt-6 text-[clamp(1.75rem,2.4vw,2.5rem)] leading-none font-medium tracking-tight">
                      {priceLabel(t.price, [])}
                    </p>
                    <ul
                      className={cn(
                        "relative mt-6 space-y-2.5 border-t pt-6 text-sm",
                        t.featured
                          ? "border-ink-line text-ink-muted"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      {t.includes.slice(0, 3).map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="flex-1" />
                    <span
                      className={cn(
                        "relative mt-8 inline-flex items-center gap-2 text-sm font-medium",
                        t.featured ? "text-ink-fg" : "text-ink",
                      )}
                    >
                      View details
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <Reveal delay={240} className="mt-6 flex justify-end">
              {customSoftwareButton}
            </Reveal>
            <Reveal
              delay={300}
              className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-ivory-2 px-6 py-5"
            >
              <p className="text-sm text-muted-foreground">
                Not sure which fits? We'll scope it and quote it clearly.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/pricing"
                  className="group inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-ink-fg transition-colors hover:bg-brand"
                >
                  See more
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </Reveal>
          </>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 90} className="h-full">
                <div
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-xl border p-7 transition-all duration-300 hover:-translate-y-1.5",
                    t.featured
                      ? "border-transparent bg-ink text-ink-fg shadow-panel-dark"
                      : "border-border bg-card hover:shadow-panel",
                  )}
                >
                  <CardFx featured={t.featured} />
                  <div className="relative flex items-start justify-between gap-4 lg:min-h-[2.25rem] xl:min-h-0">
                    <span
                      className={cn(
                        "label-mono",
                        t.featured ? "text-brand" : "text-muted-foreground",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t.featured && (
                      <span className="label-mono flex items-center gap-2 text-ink-muted">
                        <span className="live-dot size-1.5 rounded-full bg-brand" />
                        Recommended starting point
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-lg font-medium tracking-tight lg:min-h-[3.5rem] xl:min-h-0">
                    {t.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm lg:min-h-[3.75rem] xl:min-h-0",
                      t.featured ? "text-ink-muted" : "text-muted-foreground",
                    )}
                  >
                    {t.sub}
                  </p>
                  <p
                    key={priceLabel(t.price, chosenAddons(t))}
                    className="price-pop mt-6 text-[clamp(1.5rem,2vw,2rem)] font-medium tracking-tight"
                  >
                    {priceLabel(t.price, chosenAddons(t))}
                  </p>

                  <div
                    className={cn(
                      "mt-6 border-t pt-6",
                      t.featured ? "border-ink-line" : "border-border",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[10px] tracking-wider uppercase",
                        t.featured ? "text-ink-muted" : "text-muted-foreground",
                      )}
                    >
                      Includes
                    </span>
                    <ul
                      className={cn(
                        "mt-3 space-y-2.5 text-sm",
                        t.featured ? "text-ink-muted" : "text-muted-foreground",
                      )}
                    >
                      {t.includes.map((p, k) => (
                        <li
                          key={p}
                          style={{ transitionDelay: `${k * 40}ms` }}
                          className="flex items-start gap-2.5 transition-transform duration-300 group-hover:translate-x-1"
                        >
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-150" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {"addons" in t && (
                    <div className="mt-6 border-t border-border pt-6">
                      <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                        Add-ons
                      </span>
                      <ul className="mt-3 space-y-2">
                        {t.addons.map((a) => {
                          const on = (selected[t.name] ?? []).includes(a.id);
                          return (
                            <li key={a.id}>
                              <button
                                type="button"
                                role="checkbox"
                                aria-checked={on}
                                onClick={() => toggleAddon(t.name, a.id)}
                                className={cn(
                                  "flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left text-sm transition-colors",
                                  on
                                    ? "border-ink bg-ivory-2 text-ink"
                                    : "border-border text-muted-foreground hover:bg-ivory-2",
                                )}
                              >
                                <span
                                  className={cn(
                                    "flex size-4 shrink-0 items-center justify-center rounded-sm border",
                                    on ? "border-ink bg-brand" : "border-input",
                                  )}
                                >
                                  {on && (
                                    <svg
                                      viewBox="0 0 12 12"
                                      className="size-3 text-ink"
                                      aria-hidden
                                    >
                                      <path
                                        d="M2.5 6.5l2.2 2.2L9.5 3.8"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  )}
                                </span>
                                <AdLogo id={a.id} />
                                <span
                                  className={cn(
                                    "flex-1",
                                    a.id === "meta-ads" && "font-medium text-meta",
                                    a.id === "google-ads" && "font-medium text-google-blue",
                                  )}
                                >
                                  {a.label}
                                </span>
                                <span
                                  className={cn(
                                    "font-mono text-[12px]",
                                    a.price !== null && "font-bold text-ink",
                                  )}
                                >
                                  {a.price === null ? "Price TBC" : `+${formatINR(a.price)}`}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  <div className="flex-1" />
                  <button
                    type="button"
                    onClick={() => {
                      const addons = chosenAddons(t);
                      openEnquiry({
                        service: t.name,
                        ...(t.price !== null ? { price: priceLabel(t.price, addons) } : {}),
                        ...(addons.length > 0
                          ? {
                              addons: addons.map((a) =>
                                a.price === null ? a.label : `${a.label} (+${formatINR(a.price)})`,
                              ),
                            }
                          : {}),
                      });
                    }}
                    className={cn(
                      "mt-8 inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
                      t.featured
                        ? "bg-brand text-primary-foreground hover:opacity-90"
                        : "border border-input hover:bg-ivory-3",
                    )}
                  >
                    {t.cta} →
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {!preview && (
          <Reveal delay={280} className="mt-10 border-t border-border pt-6">
            <div className="mb-6 flex justify-end">{customSoftwareButton}</div>
            <p className="max-w-2xl text-xs text-muted-foreground">
              Project pricing covers the agreed scope. Domain, hosting, paid third-party services
              and ongoing work outside the agreed scope are separate and communicated upfront.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
