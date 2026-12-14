import { Link } from "@tanstack/react-router";
import { useEnquiryModal } from "./EnquiryModal";
import { HeroBuildAnimation } from "./HeroBuildAnimation";
import { cn } from "@/lib/utils";

export function Hero() {
  const openEnquiry = useEnquiryModal();
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ivory pt-28 pb-14 lg:flex lg:min-h-screen lg:items-center lg:pt-24 lg:pb-16"
    >
      <div className="pointer-events-none absolute inset-0 atmosphere-ivory" />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60 [mask-image:radial-gradient(120%_80%_at_50%_0%,black,transparent)]" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] xl:gap-14">
          <div>
            <div className="hero-rise flex items-center gap-3">
              <span className="label-mono text-brand">Digital product studio</span>
              <span className="h-px w-12 bg-border" />
              <span className="label-mono text-muted-foreground">India · Remote</span>
            </div>

            <h1 className="headline display-xl hero-rise mt-6" style={{ animationDelay: "80ms" }}>
              Websites and software that bring you <span className="text-brand">customers,</span>{" "}
              not just a page.
            </h1>

            <p
              className="hero-rise mt-6 max-w-xl text-[16px] leading-relaxed text-muted-foreground lg:text-[17px]"
              style={{ animationDelay: "160ms" }}
            >
              We build the website, booking and follow-up systems that turn enquiries into paying
              customers, so nothing gets lost in WhatsApp chats and spreadsheets.
            </p>

            <div
              className="hero-rise mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="group inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Start your project
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </button>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-md border border-input px-5 py-3 text-sm font-medium transition-colors hover:bg-ivory-3"
              >
                View our work
              </a>
            </div>

            <dl
              className="hero-rise mt-12 grid max-w-2xl grid-cols-2 gap-y-6 border-t border-border pt-5 sm:grid-cols-4"
              style={{ animationDelay: "320ms" }}
            >
              {[
                ["Websites", "Designed to win customers"],
                ["Software", "Any software, built to fit"],
                ["Automation", "Repetitive tasks, handled"],
                ["AI systems", "Agents that do real work"],
              ].map(([t, s], i) => (
                <div
                  key={t}
                  className={cn(
                    i % 2 === 1 && "border-l border-border pl-5",
                    i % 2 === 0 && i > 0 && "sm:border-l sm:border-border sm:pl-5",
                  )}
                >
                  <dt className="text-sm font-medium">{t}</dt>
                  <dd className="mt-0.5 text-[13px] leading-snug text-muted-foreground">{s}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-deck-in relative" style={{ animationDelay: "120ms" }}>
            <div className="pointer-events-none absolute -inset-6 -z-10 hidden rounded-3xl bg-brand/8 blur-2xl lg:block" />
            <HeroBuildAnimation className="lg:translate-y-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
