import { Link } from "@tanstack/react-router";
import { BrowserFrame } from "../BrowserFrame";
import { useEnquiryModal } from "../EnquiryModal";
import { Reveal } from "../Reveal";
import { saasProducts, type SaasProduct } from "./products";

function Facts({ items, dark }: { items: readonly string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((f) => (
        <li
          key={f}
          className={
            dark
              ? "rounded-full border border-ink-line px-3 py-1 font-mono text-[10px] tracking-wide text-ink-muted uppercase"
              : "rounded-full border border-border bg-ivory-2 px-3 py-1 font-mono text-[10px] tracking-wide text-muted-foreground uppercase"
          }
        >
          {f}
        </li>
      ))}
    </ul>
  );
}

/* The first product: a wide, dark card with its living interface beside the copy. */
function FeaturedProduct({ p }: { p: SaasProduct }) {
  return (
    <article className="grid grid-cols-1 gap-8 rounded-2xl bg-ink p-6 text-ink-fg lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:p-10">
      <div>
        <span className="label-mono text-(--brand)">{p.category}</span>
        <h2 className="headline heading-section mt-4">
          {p.Wordmark ? <p.Wordmark tone="dark" /> : p.name}
        </h2>
        <p className="mt-3 text-[17px] tracking-tight text-ink-fg/90">{p.tagline}</p>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-muted">{p.summary}</p>
        <div className="mt-6">
          <Facts items={p.facts} dark />
        </div>
        <p className="label-mono mt-6 text-ink-muted">{p.priceNote}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={p.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-ink-line px-5 py-3 text-sm font-medium transition-colors hover:bg-ink-2"
          >
            Visit site ↗
          </a>
          {p.trialUrl ? (
            <a
              href={p.trialUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Start free trial
              <span className="transition-transform group-hover:translate-x-0.5">↗</span>
            </a>
          ) : null}
        </div>
      </div>
      <div>
        <BrowserFrame
          url={p.externalUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          tone="dark"
        >
          {p.FeaturedPreview ? <p.FeaturedPreview /> : <p.Preview />}
        </BrowserFrame>
        <p className="label-mono mt-3 text-ink-muted">
          {p.featuredPreviewCaption ?? "Illustrative interface · fictional data"}
        </p>
      </div>
    </article>
  );
}

/* Every product after the first: a compact card in a responsive grid. */
function ProductCard({ p }: { p: SaasProduct }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-panel">
      <div className="max-h-72 overflow-hidden rounded-lg">
        <BrowserFrame
          url={p.externalUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          tone="dark"
        >
          <p.Preview />
        </BrowserFrame>
      </div>
      <span className="label-mono mt-5 text-brand">{p.category}</span>
      <h2 className="mt-2 text-xl font-medium tracking-tight">
        {p.Wordmark ? <p.Wordmark /> : p.name}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.summary}</p>
      <div className="mt-4">
        <Facts items={p.facts} />
      </div>
      <p className="label-mono mt-4 text-muted-foreground">{p.priceNote}</p>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        {p.to ? (
          <Link
            to={p.to}
            className="group inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-ink-fg transition-colors hover:bg-brand hover:text-ink"
          >
            See {p.name}
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        ) : null}
        <a
          href={p.externalUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          Visit site ↗
        </a>
      </div>
    </article>
  );
}

/* Closing card after the product list: mirrors the MoreCard in SelectedWork. */
function MoreCard({ onEnquire }: { onEnquire: () => void }) {
  return (
    <button
      type="button"
      onClick={onEnquire}
      className="group relative isolate flex h-full min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-ink-line bg-ink p-6 text-left text-ink-fg sm:min-h-[460px] lg:min-h-[520px] lg:p-10"
    >
      {/* Lens flare: bright source at top-right, a diagonal chain of ghosts  */}
      {/* toward bottom-left, one anamorphic streak and a soft lens veil.      */}

      {/* Hot source: tight white-hot core wrapped in a brand halo. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-10 -z-10 size-96 rounded-full mix-blend-screen opacity-90 motion-safe:animate-[flare-breathe_7s_ease-in-out_infinite]"
        style={{
          background:
            "radial-gradient(closest-side, white 0%, color-mix(in oklch, var(--brand) 90%, white) 6%, color-mix(in oklch, var(--brand) 60%, transparent) 22%, transparent 65%)",
          filter: "blur(6px)",
        }}
      />
      {/* Starburst spikes from the source. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-6 right-6 -z-10 size-72 mix-blend-screen opacity-80 motion-safe:animate-[flare-twinkle_9s_ease-in-out_infinite]"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, transparent 0 4deg, color-mix(in oklch, var(--brand) 85%, white) 5deg, transparent 6deg 44deg, color-mix(in oklch, var(--brand) 70%, transparent) 45deg, transparent 46deg 94deg, color-mix(in oklch, var(--brand) 85%, white) 95deg, transparent 96deg 134deg, color-mix(in oklch, var(--brand) 70%, transparent) 135deg, transparent 136deg 184deg, color-mix(in oklch, var(--brand) 85%, white) 185deg, transparent 186deg 224deg, color-mix(in oklch, var(--brand) 70%, transparent) 225deg, transparent 226deg 274deg, color-mix(in oklch, var(--brand) 85%, white) 275deg, transparent 276deg 314deg, color-mix(in oklch, var(--brand) 70%, transparent) 315deg, transparent 316deg 360deg)",
          WebkitMaskImage:
            "radial-gradient(closest-side, #000 0 4%, rgba(0,0,0,0.9) 10%, transparent 55%)",
          maskImage:
            "radial-gradient(closest-side, #000 0 4%, rgba(0,0,0,0.9) 10%, transparent 55%)",
          filter: "blur(1.5px)",
        }}
      />
      {/* Anamorphic horizontal streak through the source. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-[-20%] -z-10 h-2 w-[140%] mix-blend-screen opacity-70 motion-safe:animate-[flare-breathe_7s_ease-in-out_infinite]"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, color-mix(in oklch, var(--brand) 40%, transparent) 30%, color-mix(in oklch, var(--brand) 95%, white) 72%, color-mix(in oklch, var(--brand) 40%, transparent) 85%, transparent 100%)",
          filter: "blur(3px)",
        }}
      />
      {/* Ghost chain: a line of iris artefacts drifting from the source       */}
      {/* diagonally through the card. Positioned along the top-right →        */}
      {/* bottom-left axis in token colours.                                    */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[14%] right-[18%] -z-10 size-20 rounded-full mix-blend-screen opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklch, var(--brand) 55%, transparent), transparent 70%)",
          filter: "blur(2px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[30%] right-[34%] -z-10 size-10 rounded-full mix-blend-screen opacity-80"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklch, var(--warn) 70%, white) 0%, color-mix(in oklch, var(--warn) 30%, transparent) 50%, transparent 80%)",
          filter: "blur(0.5px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[46%] right-[52%] -z-10 size-16 rounded-full mix-blend-screen opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklch, var(--live) 45%, transparent) 0%, transparent 75%)",
          filter: "blur(1.5px)",
        }}
      />
      {/* Hexagonal iris ghost — subtle polygon shape, not a perfect circle. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[60%] right-[66%] -z-10 size-12 mix-blend-screen opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklch, var(--brand) 65%, white) 0%, color-mix(in oklch, var(--brand) 25%, transparent) 55%, transparent 90%)",
          clipPath:
            "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
          filter: "blur(0.8px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[74%] right-[80%] -z-10 size-24 rounded-full mix-blend-screen opacity-55"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklch, var(--warn) 45%, transparent) 0%, transparent 80%)",
          filter: "blur(4px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-6 -left-6 -z-10 size-32 rounded-full mix-blend-screen opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklch, var(--brand) 55%, white) 0%, color-mix(in oklch, var(--brand) 15%, transparent) 55%, transparent 85%)",
          filter: "blur(2px)",
        }}
      />
      {/* Lens veil — wide, low-contrast haze across the glass. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 mix-blend-screen opacity-30"
        style={{
          background:
            "radial-gradient(120% 90% at 100% 0%, color-mix(in oklch, var(--brand) 22%, transparent) 0%, transparent 55%)",
        }}
      />
      {/* Top-edge highlight. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-(--brand)/70 to-transparent"
      />
      <span className="label-mono text-ink-muted">More</span>
      <div>
        <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
          More SaaS products on the way.
        </h3>
        <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-ink-muted">
          New products are in the works. Have an idea you want to build as a SaaS? Let's scope it
          together.
        </p>
      </div>
      <span className="inline-flex items-center gap-2 font-mono text-[12px] text-(--brand)">
        Start a project
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </button>
  );
}

export function SaasIndex() {
  const openEnquiry = useEnquiryModal();
  const [featured, ...rest] = saasProducts;

  return (
    <section className="relative overflow-hidden bg-ivory pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 atmosphere-ivory opacity-80" />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="label-mono hero-rise text-brand">SaaS</span>
          <h1
            className="headline display-xl hero-rise mt-5 max-w-2xl"
            style={{ animationDelay: "80ms" }}
          >
            Software products built by Startup Setup.
          </h1>
          <p
            className="hero-rise mt-5 max-w-xl text-[16px] leading-relaxed text-muted-foreground"
            style={{ animationDelay: "160ms" }}
          >
            Each product has its own page with how it works, what it covers and how it is priced.
          </p>
        </div>

        <div className="mt-10 space-y-12">
          {featured ? (
            <Reveal>
              <FeaturedProduct p={featured} />
            </Reveal>
          ) : null}

          {rest.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <ProductCard p={p} />
                </Reveal>
              ))}
            </div>
          ) : null}

          <Reveal className="defer-paint">
            <MoreCard onEnquire={() => openEnquiry()} />
          </Reveal>

          <Reveal className="defer-paint">
            <div className="flex flex-col gap-4 rounded-xl border border-dashed border-border bg-ivory-2/60 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[17px] font-medium tracking-tight">
                  Building a SaaS product of your own?
                </p>
                <p className="mt-1 text-[15px] text-muted-foreground">
                  Tell us what you're trying to build and we'll scope the product and the system
                  behind it.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-ink-fg transition-colors hover:bg-brand hover:text-ink"
              >
                Start a project
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
