import { Reveal } from "./Reveal";

const vendors = [
  {
    tag: "Vendor 1",
    name: "Website builder",
    pain: "One-time website development with no ongoing maintenance or long-term support.",
    friction: 82,
  },
  {
    tag: "Vendor 2",
    name: "Software",
    pain: "The software is built around the software, not the business processes.",
    friction: 74,
  },
  {
    tag: "Vendor 3",
    name: "Digital Marketing agency",
    pain: "The marketing team can't see the sales team's data, and vice versa.",
    friction: 68,
  },
  {
    tag: "Vendor 4",
    name: "Automation platform",
    pain: "The automation is built around the software, not the business processes.",
    friction: 61,
  },
] as const;

const modules = [
  {
    tag: "Module 01",
    name: "Website",
    benefit: "End-to-end website development with ongoing maintenance, dedicated support, and long-term partnership.",
  },
  {
    tag: "Module 02",
    name: "Software Solutions",
    benefit: "Custom Software built around your business processes, not the other way around.",
  },
  {
    tag: "Module 03",
    name: "Digital Growth",
    benefit: "Social media handles,  Meta and Google ads  all run off the same live data.",
  },
  {
    tag: "Module 04",
    name: "AI & Automation",
    benefit: "Ai tools and automations that work with your existing systems, not against them.",
  },
] as const;

export function WhyUs({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" } = {}) {
  const Heading = headingLevel;

  return (
    <section id="why" className="relative overflow-clip bg-ink py-20 text-ink-fg lg:py-24">
      <div className="pointer-events-none absolute inset-0 atmosphere-ink" />
      <div className="pointer-events-none absolute inset-0 grid-lines-dark opacity-60" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <Reveal className="grid grid-cols-1 gap-6 border-b border-ink-line pb-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <span className="label-mono text-[12px] text-brand">Why Startup Setup</span>
            <Heading className="headline heading-section mt-4">
              One system, not four vendors.
            </Heading>
          </div>
          <p className="max-w-[60ch] text-[16px] leading-relaxed text-pretty text-ink-muted">
            Most businesses end up stitching a website, CRM, booking tool and automations together
            from different suppliers. We build them as one connected system, around how your
            business already works.
          </p>
        </Reveal>

        <Reveal
          delay={100}
          className="od-stage mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0"
        >
          {/* Left: four vendors */}
          <div className="od-vendor flex flex-col rounded-2xl border border-vendor-line bg-vendor p-5 sm:p-7 lg:rounded-r-none">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-[26px] leading-none font-semibold tracking-tight text-vendor-red">
                  Four vendors
                </h3>
                <p className="label-mono text-[12px] mt-2 text-vendor-dim">Fragmented stack</p>
              </div>
              <span className="label-mono text-[12px] rounded-full border border-vendor-line px-3 py-1 text-vendor-red">
                High friction
              </span>
            </div>

            <div className="mt-6 grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2">
              {vendors.map((v) => (
                <div
                  key={v.tag}
                  className="flex flex-col rounded-xl border border-vendor-line bg-vendor-2 p-4 transition-shadow duration-300 hover:border-vendor-mid"
                >
                  <div className="flex items-center justify-between">
                    <span className="label-mono text-[12px] rounded-full bg-vendor-line px-2.5 py-0.5 text-vendor-dim">
                      {v.tag}
                    </span>
                    <span aria-hidden className="flicker-dot size-1.5 rounded-full bg-vendor-red" />
                  </div>
                  <p className="mt-5 text-[18px] leading-tight font-semibold text-vendor-fg">
                    {v.name}
                  </p>
                  <p className="mt-2 flex-1 text-[14px] leading-normal text-pretty text-vendor-dim">
                    {v.pain}
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-vendor-line">
                      <div
                        className="od-bar h-full rounded-full bg-gradient-to-r from-vendor-mid to-vendor-red"
                        style={{ width: `${v.friction}%` }}
                      />
                    </div>
                    <span className="od-pct font-mono text-[12px] tabular-nums text-vendor-red">
                      {v.friction}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 border-l border-vendor-mid bg-vendor-2 px-4 py-3 text-[14px] leading-normal text-pretty text-vendor-dim">
              Multiple contracts. Multiple systems. Endless repetition of customer information at
              every handoff
            </p>
          </div>

          {/* Divider + arrow */}
          <div className="relative flex items-center justify-center lg:w-16">
            <div
              aria-hidden
              className="od-line absolute top-1/2 left-0 h-px w-full bg-gradient-to-r from-vendor-red via-ink-line to-brand lg:top-0 lg:left-1/2 lg:h-full lg:w-px lg:bg-gradient-to-b"
            />
            <span
              aria-hidden
              className="relative grid size-10 place-items-center rounded-full border border-ink-line bg-ink font-mono text-[18px] text-brand"
            >
              <span className="rotate-90 lg:rotate-0">→</span>
            </span>
          </div>

          {/* Right: one system */}
          <div className="glow-border flex flex-col rounded-2xl border border-brand/25 bg-ink-2 p-5 sm:p-7 lg:rounded-l-none">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-[26px] leading-none font-semibold tracking-tight text-(--brand)">
                  One system
                </h3>
                <p className="label-mono text-[12px] mt-2 text-ink-muted">Unified stack</p>
              </div>
              <span className="label-mono text-[12px] rounded-full border border-brand/25 px-3 py-1 text-(--brand)">
                Zero friction
              </span>
            </div>

            <div className="mt-6 grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2">
              {modules.map((m, i) => (
                <div
                  key={m.tag}
                  style={{ "--i": i } as React.CSSProperties}
                  className="od-module relative flex flex-col overflow-hidden rounded-xl border border-ink-line bg-ink p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-panel-dark hover:border-brand/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="label-mono text-[12px] text-(--brand)">{m.tag}</span>
                    <span aria-hidden className="size-1.5 rounded-full bg-brand" />
                  </div>
                  <p className="mt-5 text-[18px] leading-tight font-semibold text-white">
                    {m.name}
                  </p>
                  <p className="mt-2 flex-1 pb-4 text-[14px] leading-normal text-pretty text-ink-muted">
                    {m.benefit}
                  </p>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-brand/30" />
                </div>
              ))}
            </div>

            <p className="mt-5 border-l border-brand/40 bg-ink px-4 py-3 text-[14px] leading-normal text-pretty text-ink-muted">
              One unified contract. Multiple services one provider. A complete range of services,
              all within one seamless experience
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
