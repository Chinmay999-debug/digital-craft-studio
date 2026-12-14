import { useState } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const faqs = [
  [
    "What does Startup Setup build?",
    "We design and build custom business websites and custom business software (CRMs, dashboards and internal tools), with automation and AI capabilities built in where useful.",
  ],
  [
    "How much does a website cost?",
    "Websites are ₹19,999. A website with Google Business Profile setup is ₹24,999. Custom software is scoped and priced around your requirements.",
  ],
  [
    "Can I see the private software you've built?",
    "Systems like the Acoflex PVC Admin Panel and AI Bank Statement Analyzer are private client systems, so we don't publish links. We can walk you through a demo on request.",
  ],
  [
    "How long does a project take?",
    "It depends on scope. Websites are typically the faster track; software is delivered in focused milestones so you see working pieces as we go. We commit to a timeline after the discovery stage.",
  ],
] as const;

export function Faq({
  headingLevel = "h2",
  items = faqs,
  heading = "Questions we get before we start.",
}: {
  headingLevel?: "h1" | "h2";
  items?: readonly (readonly [string, string])[];
  heading?: string;
} = {}) {
  const Heading = headingLevel;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative overflow-hidden bg-ivory py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 atmosphere-ivory opacity-80" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="faq-drift absolute -left-6 top-[6%] select-none font-mono text-[9rem] font-bold leading-none text-foreground opacity-[0.09] sm:text-[12rem] lg:text-[15rem]">
          ?
        </span>
        <span className="faq-drift-rev absolute left-[22%] top-[52%] select-none font-mono text-[5rem] font-bold leading-none text-foreground opacity-[0.07] sm:text-[7rem]">
          ?
        </span>
        <span className="faq-drift absolute left-[6%] bottom-[4%] select-none font-mono text-[7rem] font-bold leading-none text-foreground opacity-[0.08] sm:text-[9rem]">
          ?
        </span>
        <span className="faq-drift-rev absolute right-[3%] top-[8%] select-none font-mono text-[6rem] font-bold leading-none text-foreground opacity-[0.07] sm:text-[8rem]">
          ?
        </span>
        <span className="faq-drift absolute right-[8%] bottom-[6%] select-none font-mono text-[8rem] font-bold leading-none text-foreground opacity-[0.08] sm:text-[11rem] lg:text-[13rem]">
          ?
        </span>
        <span className="faq-drift-rev absolute left-[40%] top-[20%] hidden select-none font-mono text-[6rem] font-bold leading-none text-foreground opacity-[0.06] lg:block">
          ?
        </span>
        <span className="faq-drift absolute left-[30%] bottom-[12%] select-none font-mono text-[5rem] font-bold leading-none text-foreground opacity-[0.07] sm:text-[7rem]">
          ?
        </span>
        <span className="faq-drift-rev absolute right-[20%] top-[40%] hidden select-none font-mono text-[6rem] font-bold leading-none text-foreground opacity-[0.07] lg:block">
          ?
        </span>
      </div>
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <Reveal>
            <span className="label-mono text-brand">FAQ</span>
            <Heading className="headline heading-section mt-4">{heading}</Heading>
            <p className="mt-4 max-w-sm text-[15px] text-muted-foreground">
              Anything else, ask directly. We answer scope and pricing questions before you commit
              to anything.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              {items.map(([q, a], i) => (
                <div
                  key={q}
                  className={cn(
                    "relative overflow-hidden border-b border-border transition-colors last:border-0 hover:bg-ivory-2",
                    open === i && "bg-ivory-2",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute right-[12%] top-1/2 z-0 -translate-y-1/2 select-none font-mono text-4xl font-semibold leading-none text-foreground transition-all duration-300 ease-out sm:text-5xl lg:text-6xl",
                      open === i ? "scale-100 opacity-[0.12]" : "scale-90 opacity-[0.07]",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(open === i ? null : i)}
                    className="relative z-10 flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="relative z-10 text-[15px] font-medium tracking-tight">
                      {q}
                    </span>
                    <span className="relative z-10 h-3.5 w-3.5 shrink-0">
                      {/* horizontal bar: always shown (the "−") */}
                      <span
                        className={cn(
                          "absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full transition-colors duration-300",
                          open === i ? "bg-foreground/50" : "bg-foreground/25",
                        )}
                      />
                      {/* vertical bar: only when closed, so closed = "+", open = "−" */}
                      <span
                        className={cn(
                          "absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 rounded-full transition-all duration-300",
                          open === i
                            ? "scale-y-0 bg-foreground/50"
                            : "scale-y-100 bg-foreground/25",
                        )}
                      />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "relative z-10 grid transition-all duration-300",
                      open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl px-6 pb-5 text-[15px] leading-relaxed text-muted-foreground">
                        {a}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-4 border-t border-border bg-ivory-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[15px] font-medium tracking-tight">
                  Not finding your query?{" "}
                  <span className="text-muted-foreground">Contact now.</span>
                </p>
                <a
                  href="#contact"
                  className="group inline-flex w-fit items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Contact now
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
