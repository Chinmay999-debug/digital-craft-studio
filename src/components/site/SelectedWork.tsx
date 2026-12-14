import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BrowserFrame } from "./BrowserFrame";
import { Pill } from "./mocks";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type Project = {
  index: string;
  name: string;
  category: string;
  isPrivate: boolean;
  scope: string[];
  url?: string;
  note: string;
  description: string;
  visual: React.ReactNode;
};

/* Confidential — real dashboard can't be shown, so this is an original, */
/* illustrative recreation of the system's real workflow, not the actual UI. */
function SaralVidyaPreview() {
  const applications: {
    initials: string;
    name: string;
    detail: string;
    status: "Documents" | "Disbursed";
  }[] = [
    { initials: "RA", name: "R. Ahuja", detail: "MS CS · Canada", status: "Documents" },
    { initials: "KJ", name: "K. Joshi", detail: "MBA · UK", status: "Disbursed" },
  ];
  const statusTone: Record<"Documents" | "Disbursed", "brand" | "live"> = {
    Documents: "brand",
    Disbursed: "live",
  };
  return (
    <div className="flex h-full flex-col justify-between bg-white p-4 text-ink">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-semibold">Saral Vidya</p>
          <p className="font-mono text-[9px] tracking-wide text-muted-foreground uppercase">
            Study Loan CRM
          </p>
        </div>
      </div>
      <div className="space-y-2">
        {applications.map((a) => (
          <div
            key={a.name}
            className="flex items-center gap-3 rounded-lg border border-border bg-ivory-2/60 px-3 py-2.5"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand/12 text-[10px] font-medium text-brand">
              {a.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-medium">{a.name}</p>
              <p className="truncate text-[9.5px] text-muted-foreground">{a.detail}</p>
            </div>
            <Pill tone={statusTone[a.status]}>{a.status}</Pill>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
        <span className="live-dot size-1.5 rounded-full bg-live" />
        Domestic & abroad loans, one pipeline
      </div>
    </div>
  );
}

/* Confidential — real dashboard can't be shown, so this is an original, */
/* illustrative recreation of the system's real workflow, not the actual UI. */
function RealfinservPreview() {
  const rows: {
    customer: string;
    detail: string;
    status: "Disbursed" | "Underwriting";
  }[] = [
    { customer: "Applicant R.K.", detail: "Personal Loan · HDFC Bank", status: "Disbursed" },
    { customer: "Applicant S.M.", detail: "Personal Loan · ICICI Bank", status: "Underwriting" },
  ];
  const statusTone: Record<"Disbursed" | "Underwriting", "live" | "brand"> = {
    Disbursed: "live",
    Underwriting: "brand",
  };
  return (
    <div className="flex h-full flex-col justify-between bg-white p-4 text-ink">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-semibold">Realfinserv</p>
          <p className="font-mono text-[9px] tracking-wide text-muted-foreground uppercase">
            Status Portal
          </p>
        </div>
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div
            key={r.customer}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-ivory-2/60 px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium">{r.customer}</p>
              <p className="truncate text-[9.5px] text-muted-foreground">{r.detail}</p>
            </div>
            <Pill tone={statusTone[r.status]}>{r.status}</Pill>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
        <span className="live-dot size-1.5 rounded-full bg-live" />
        WhatsApp auto-notify on every status change
      </div>
    </div>
  );
}

/* Confidential — real dashboard can't be shown, so this is an original, */
/* illustrative recreation of the system's real workflow, not the actual UI. */
function StatementAnalyzerPreview() {
  const metrics = [
    { label: "Opening balance", value: "₹2,14,300" },
    { label: "Closing balance", value: "₹3,42,180" },
    { label: "Total credits", value: "₹4,86,000" },
    { label: "Total debits", value: "₹3,58,120" },
  ];
  return (
    <div className="flex h-full flex-col justify-between bg-white p-4 text-ink">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-semibold">Bank Statement Analyzer</p>
          <p className="font-mono text-[9px] tracking-wide text-muted-foreground uppercase">
            PDF → Financial summary
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-ivory-2/60 px-3 py-2">
            <p className="font-mono text-[8.5px] tracking-wide text-muted-foreground uppercase">
              {m.label}
            </p>
            <p className="mt-0.5 text-[13px] font-semibold tracking-tight">{m.value}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
        <span className="live-dot size-1.5 rounded-full bg-live" />
        EMI detected · ₹18,400/mo · HDFC Bank
      </div>
    </div>
  );
}

const projects: Project[] = [
  {
    index: "01",
    name: "Arise Physiotherapy",
    category: "Public website · Healthcare",
    isPrivate: false,
    url: "arisephysiotherapy.com",
    scope: ["Custom design", "Appointment booking", "WhatsApp/Call", "Mobile-first"],
    note: "Live website",
    description:
      "A custom physiotherapy website built around patient journeys, clear treatment information and appointment conversion.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/arise-physiotherapy.webp`}
        alt="Arise Physiotherapy website, built by Startup Setup"
        width={800}
        height={459}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    ),
  },
  {
    index: "02",
    name: "Ilona Clinics",
    category: "Public website · Healthcare",
    isPrivate: false,
    url: "ilonaclinics.com",
    scope: ["Custom identity", "Consultation booking", "WhatsApp/Call", "Service discovery"],
    note: "Live website",
    description:
      "A dual-specialty clinic website for dermatology and endocrinology, structured around clear service discovery and consultation booking.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/ilona-clinics.webp`}
        alt="Ilona Clinics website, built by Startup Setup"
        width={800}
        height={459}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    ),
  },
  {
    index: "03",
    name: "PhysioZen",
    category: "Public website · Healthcare",
    isPrivate: false,
    url: "physiozenphysiotherapycentre.com",
    scope: ["Custom design", "Treatment pages", "WhatsApp/Call", "Contact"],
    note: "Live website",
    description:
      "A calm, conversion-focused website for a physiotherapy practice, built around treatment information and direct patient contact.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/physiozen.webp`}
        alt="PhysioZen website, built by Startup Setup"
        width={800}
        height={459}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    ),
  },
  {
    index: "04",
    name: "Mahalaxmi Solar Service",
    category: "Public website · Solar energy",
    isPrivate: false,
    url: "mahalaxmisolarservice.com",
    scope: ["Custom design", "Service pages", "WhatsApp/Call", "Mobile-first"],
    note: "Live website",
    description:
      "A website for a Jaipur solar company, built around complete solar solutions and clear enquiry paths.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/mahalaxmi-solar.webp`}
        alt="Mahalaxmi Solar Service website, built by Startup Setup"
        width={800}
        height={459}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    ),
  },
  {
    index: "05",
    name: "Acoflex PVC",
    category: "Public website · Industrial",
    isPrivate: false,
    url: "www.acoflexpvc.com",
    scope: ["Custom design", "Product range", "WhatsApp/Call", "Contact"],
    note: "Live website",
    description:
      "A website for an Ambala pipe manufacturer, presenting its plumbing, drainage and agricultural pipe range.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/acoflex-pvc.webp`}
        alt="Acoflex PVC website, built by Startup Setup"
        width={800}
        height={459}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    ),
  },
];

/* Illustrative recreation (no real screens): solar installation ERP workflow. */
function SolarErpPreview() {
  const jobs: { name: string; detail: string; status: "Survey" | "Installing" }[] = [
    { name: "Site 01", detail: "Rooftop · Residential", status: "Survey" },
    { name: "Site 02", detail: "Rooftop · Commercial", status: "Installing" },
  ];
  const tone: Record<"Survey" | "Installing", "brand" | "live"> = {
    Survey: "brand",
    Installing: "live",
  };
  return (
    <div className="flex h-full flex-col justify-between bg-white p-4 text-ink">
      <div>
        <p className="text-[12px] font-semibold">Solar Installation ERP</p>
        <p className="font-mono text-[9px] tracking-wide text-muted-foreground uppercase">
          Survey → Quote → Install → Commission
        </p>
      </div>
      <div className="space-y-2">
        {jobs.map((j) => (
          <div
            key={j.name}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-ivory-2/60 px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium">{j.name}</p>
              <p className="truncate text-[9.5px] text-muted-foreground">{j.detail}</p>
            </div>
            <Pill tone={tone[j.status]}>{j.status}</Pill>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Illustrative recreation (no real screens): payment gateway status feed. */
function QivropayPreview() {
  const rows: { name: string; detail: string; status: "Paid" | "Pending" }[] = [
    { name: "Payment link", detail: "Checkout · UPI", status: "Paid" },
    { name: "Payment link", detail: "Checkout · Card", status: "Pending" },
  ];
  const tone: Record<"Paid" | "Pending", "live" | "brand"> = { Paid: "live", Pending: "brand" };
  return (
    <div className="flex h-full flex-col justify-between bg-white p-4 text-ink">
      <div>
        <p className="text-[12px] font-semibold">Qivropay</p>
        <p className="font-mono text-[9px] tracking-wide text-muted-foreground uppercase">
          Payment gateway
        </p>
      </div>
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-ivory-2/60 px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium">{r.name}</p>
              <p className="truncate text-[9.5px] text-muted-foreground">{r.detail}</p>
            </div>
            <Pill tone={tone[r.status]}>{r.status}</Pill>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Private business software shown under "Custom software". */
const customSoftwareProjects: Project[] = [
  {
    index: "01",
    name: "Saral Vidya",
    category: "Private business software",
    isPrivate: true,
    scope: [
      "Domestic & abroad loans",
      "Document tracking",
      "Stage-wise pipeline",
      "WhatsApp updates",
    ],
    note: "Education loan management system",
    description:
      "A custom system for managing education-loan enquiries, applications, documents, follow-ups and progress through to sanction and disbursal.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/saral-vidya.webp`}
        alt="Saral Vidya loan management dashboard"
        width={1000}
        height={558}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
  {
    index: "02",
    name: "Realfinserv Status Portal",
    category: "Private business software",
    isPrivate: true,
    scope: [
      "Loan application pipeline",
      "Status tracking",
      "WhatsApp automation",
      "Zero manual follow-ups",
    ],
    note: "Loan application & status portal",
    description:
      "A custom portal for the team to manage loan applications, with automatic WhatsApp updates to customers on every status change.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/realfinserv-new.webp`}
        alt="Realfinserv loan pipeline and status dashboard"
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
  {
    index: "03",
    name: "AI Bank Statement Analyzer",
    category: "Private business software",
    isPrivate: true,
    scope: [
      "PDF statement parsing",
      "Automated financial summary",
      "Credit & debit analysis",
      "Loan & EMI detection",
    ],
    note: "AI-powered financial analysis tool",
    description:
      "A tool that reads bank statement PDFs and produces a structured summary of balances, credits, debits and detected EMI payments.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/ai-bank.webp`}
        alt="AI Bank Statement Analyzer summary dashboard"
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
  {
    index: "04",
    name: "Solar Installation ERP",
    category: "Private business software",
    isPrivate: true,
    scope: [],
    note: "ERP for solar installation",
    description:
      "A custom ERP for running solar installation projects from survey to commissioning.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/solar-erp.webp`}
        alt="Solar Installation ERP dashboard"
        width={1200}
        height={686}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
  {
    index: "05",
    name: "Qivropay",
    category: "Private business software",
    isPrivate: true,
    scope: [],
    note: "Payment gateway",
    description: "A custom payment gateway for accepting and tracking online payments.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/qivropay.webp`}
        alt="Qivropay payment gateway dashboard"
        width={1200}
        height={686}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
  {
    index: "06",
    name: "Acoflex PVC Admin Panel",
    category: "Private business software",
    isPrivate: true,
    scope: [],
    note: "Lead management admin panel",
    description: "An admin panel for adding and changing leads.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/acoflex-pvc-admin.webp`}
        alt="Acoflex PVC admin panel for adding and changing leads"
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
];

/* Fill this list to populate the SaaS section (same `Project` shape as above). */
const saasProjects: Project[] = [
  {
    index: "01",
    name: "Healvo",
    category: "SaaS · Healthcare",
    isPrivate: false,
    url: "healvo.in",
    scope: [],
    note: "Live product",
    description: "Dental clinic software.",
    visual: (
      <img
        src={`${import.meta.env.BASE_URL}work/healvo.webp`}
        alt="Healvo dental clinic software"
        width={1200}
        height={686}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
];

type Accent = "brand" | "live" | "warn";

/* One accent per group; applied through a CSS variable so every colour is a token. */
const ACCENT_VAR: Record<Accent, string> = {
  brand: "var(--brand)",
  live: "var(--live)",
  warn: "var(--warn)",
};

/* Dark card with a per-group accent. Content eases in (staggered) whenever the card */
/* comes to the front of the deck; a sheen sweeps the preview; the glow drifts.      */
function ProjectCard({ p, front, accent }: { p: Project; front: boolean; accent: Accent }) {
  const badgeLabel = p.isPrivate ? "Private" : p.url ? "Live" : "Reference";
  const rise = (i: number) => ({
    style: { transitionDelay: front ? `${140 + i * 70}ms` : "0ms" },
    className: cn(
      "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
      front ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
    ),
  });
  return (
    <article
      style={{ "--card-accent": ACCENT_VAR[accent] } as React.CSSProperties}
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-xl border border-ink-line bg-ink text-ink-fg transition-[border-color,box-shadow] duration-300 hover:border-(--card-accent)/60 hover:shadow-panel-dark"
    >
      {/* drifting accent glow + contour texture + top highlight */}
      <div
        aria-hidden
        className="float-slow pointer-events-none absolute -top-28 -right-24 -z-10 size-[24rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--card-accent)_30%,transparent),transparent)] blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-80"
      />
      <div
        aria-hidden
        className="grid-lines-dark pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-(--card-accent) to-transparent"
      />

      <div className="relative p-3 pb-0">
        <div className="relative overflow-hidden rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <BrowserFrame
            url={p.url ?? (p.isPrivate ? "private-system.internal" : "reference-on-request")}
            tone="dark"
            className="shadow-none"
            bodyClassName="h-[150px] overflow-hidden sm:h-[170px]"
          >
            {p.visual}
          </BrowserFrame>
          {/* sheen sweeps across the preview each time the card comes forward */}
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent motion-reduce:hidden",
              front
                ? "translate-x-[330%] transition-transform delay-200 duration-[1200ms] ease-out"
                : "-translate-x-full transition-none",
            )}
          />
        </div>
        {p.isPrivate && (
          <p className="mt-2 px-0.5 font-mono text-[9.5px] leading-snug tracking-wide text-ink-muted">
            Illustrative recreation of the workflow · not the live system.
          </p>
        )}
      </div>

      <div className="relative flex flex-1 flex-col p-4">
        <div
          {...rise(0)}
          className={cn(rise(0).className, "mb-2.5 flex items-center justify-between gap-3")}
        >
          <span className="grid h-5 min-w-7 place-items-center rounded-full bg-(--card-accent) px-1.5 font-mono text-[10px] font-medium text-ink">
            {p.index}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink-line bg-ink-2 px-2.5 py-1 label-mono text-ink-fg">
            <span
              className={cn(
                "size-1.5 rounded-full bg-(--card-accent)",
                (p.isPrivate || p.url) && "live-dot",
              )}
            />
            {badgeLabel}
          </span>
        </div>
        <div {...rise(1)} className={rise(1).className}>
          <span className="label-mono text-ink-muted">{p.category}</span>
          <h3 className="mt-1 text-lg font-medium tracking-tight">
            {p.url ? (
              <a
                href={`https://${p.url}`}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {p.name} <span className="text-(--card-accent)">↗</span>
              </a>
            ) : (
              p.name
            )}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-(--card-accent)">{p.note}</p>
        </div>
      </div>
    </article>
  );
}

/* Decorative side rail for the deck (lg+): contour lines fading toward the */
/* cards, a ruler edge on the inner side and a vertical caption. Not content. */
function Rail({ side, label }: { side: "left" | "right"; label: string }) {
  const left = side === "left";
  return (
    <div aria-hidden className="relative hidden select-none lg:block">
      <div
        className="grid-lines absolute inset-y-0 -inset-x-6 opacity-90"
        style={{
          WebkitMaskImage: `linear-gradient(to ${left ? "left" : "right"}, transparent 8%, #000 80%)`,
          maskImage: `linear-gradient(to ${left ? "left" : "right"}, transparent 8%, #000 80%)`,
        }}
      />
      <div
        className={cn(
          "absolute inset-y-6 w-2 bg-[repeating-linear-gradient(to_bottom,var(--border)_0_1px,transparent_1px_12px)]",
          left ? "right-0" : "left-0",
        )}
      />
      <span
        className={cn(
          "label-mono absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-muted-foreground [writing-mode:vertical-rl]",
          left ? "right-6 rotate-180" : "left-6",
        )}
      >
        {label}
      </span>
    </div>
  );
}

/* Closing card of the deck: points at the SaaS page. */
function MoreCard() {
  return (
    <Link
      to="/saas"
      className="group relative isolate flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-xl border border-ink-line bg-ink p-6 text-ink-fg sm:min-h-[260px]"
    >
      {/* Light inside the card: a soft brand glow from the top right, a faint one */}
      {/* low left, and a thin highlight along the top edge. Tokens only. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-20 -z-10 size-[26rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand)_34%,transparent),transparent)] blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-90"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-80 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--live)_16%,transparent),transparent)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-(--brand)/50 to-transparent"
      />
      <span className="label-mono text-ink-muted">More</span>
      <div>
        <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">More of what we build.</h3>
        <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-ink-muted">
          Business software, portals and automation we build for clients, from CRMs to
          WhatsApp-connected workflows.
        </p>
      </div>
      <span className="inline-flex items-center gap-2 font-mono text-[12px] text-(--brand)">
        Explore SaaS
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

/* Shown while a group has no projects yet. */
function EmptyCard({ title }: { title: string }) {
  return (
    <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-ink-line bg-ink p-7 text-center text-ink-fg sm:min-h-[260px]">
      <span className="label-mono text-ink-muted">{title}</span>
      <p className="mt-3 text-[14px] text-ink-muted">Projects coming soon.</p>
    </div>
  );
}

const MAX_PEEK = 2;

type StackCard = { key: string; label: string; node: React.ReactNode };

/* Cards sit in one grid cell and fan out behind the front one. Selecting a */
/* card (arrows, swipe, or clicking a card behind) re-sorts the offsets;     */
/* transforms animate between them.                                           */
function CardStack({
  items,
  emptyTitle,
  withMore = false,
  stagger = 0,
  accent,
}: {
  items: Project[];
  emptyTitle: string;
  accent: Accent;
  withMore?: boolean;
  /** Extra ms added to the rotation interval so the columns don't flip in lockstep. */
  stagger?: number;
}) {
  const [active, setActive] = useState(0);
  const cards: StackCard[] = [
    ...items.map((p, i) => ({
      key: p.name,
      label: p.name,
      node: <ProjectCard p={p} front={i === active} accent={accent} />,
    })),
    ...(withMore ? [{ key: "more", label: "More", node: <MoreCard /> }] : []),
  ];
  if (cards.length === 0) {
    cards.push({ key: "empty", label: emptyTitle, node: <EmptyCard title={emptyTitle} /> });
  }
  const n = cards.length;
  const go = (i: number) => setActive(((i % n) + n) % n);
  const startX = useRef<number | null>(null);

  /* Auto-rotate; pauses while hovered or focused, and is off for reduced motion. */
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (n < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), 4000 + stagger);
    return () => window.clearTimeout(t);
  }, [active, n, paused, stagger]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="mx-auto grid w-full max-w-sm flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto] gap-6"
    >
      <div
        className="grid min-w-0 touch-pan-y grid-cols-[minmax(0,1fr)] [--shift:24px] sm:[--shift:40px]"
        style={{ paddingRight: `calc(var(--shift) * ${MAX_PEEK})` }}
        onPointerDown={(e) => {
          startX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 48) go(active + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        {cards.map((c, i) => {
          const offset = (i - active + n) % n;
          const peek = Math.min(offset, MAX_PEEK);
          return (
            <div
              key={c.key}
              className="relative col-start-1 row-start-1 origin-right transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                transform: `translateX(calc(var(--shift) * ${peek})) scale(${1 - peek * 0.06})`,
                opacity: offset > MAX_PEEK ? 0 : 1 - peek * 0.08,
                zIndex: n - offset,
                pointerEvents: offset > MAX_PEEK ? "none" : undefined,
              }}
            >
              <div
                inert={offset !== 0}
                aria-hidden={offset !== 0}
                className={cn("h-full rounded-xl", offset === 0 && "shadow-panel")}
              >
                {c.node}
              </div>
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-transparent from-25% via-ivory via-50% to-ivory transition-opacity duration-500 motion-reduce:transition-none",
                  offset === 0 ? "opacity-0" : "opacity-100",
                )}
              />
              {offset !== 0 && (
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${c.label}`}
                  className="absolute inset-0 cursor-pointer rounded-xl"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className={cn("flex items-center justify-center gap-3", n < 2 && "invisible")}>
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Previous project"
          className="inline-flex size-10 items-center justify-center rounded-md border border-input transition-colors hover:bg-ivory-3"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Next project"
          className="inline-flex size-10 items-center justify-center rounded-md border border-input transition-colors hover:bg-ivory-3"
        >
          →
        </button>
        <span className="sr-only" aria-live="polite">
          {cards[active]?.label}, {active + 1} of {n}
        </span>
      </div>
    </div>
  );
}

function WorkGroup({
  index,
  title,
  blurb,
  items,
  withMore = false,
  stagger = 0,
  accent,
}: {
  accent: Accent;
  index: string;
  title: string;
  blurb: string;
  items: Project[];
  withMore?: boolean;
  stagger?: number;
}) {
  return (
    <Reveal className="flex min-w-0 flex-col">
      <div className="mb-5 border-b border-border pb-4">
        <h3 className="text-xl font-medium tracking-tight">
          <span className="label-mono mr-3 inline-flex items-center gap-2 text-muted-foreground">
            <span className="size-2 rounded-full" style={{ backgroundColor: ACCENT_VAR[accent] }} />
            {index}
          </span>
          {title}
        </h3>
        <p className="mt-1.5 text-[13.5px] text-muted-foreground">{blurb}</p>
      </div>
      <CardStack
        items={items}
        emptyTitle={title}
        withMore={withMore}
        stagger={stagger}
        accent={accent}
      />
    </Reveal>
  );
}

export function SelectedWork({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" } = {}) {
  const Heading = headingLevel;
  return (
    <section id="work" className="relative overflow-hidden bg-ivory py-14 lg:py-16">
      <div className="pointer-events-none absolute inset-0 atmosphere-ivory opacity-80" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
          <div>
            <span className="label-mono text-brand">Selected work</span>
            <Heading className="headline heading-section mt-4 max-w-2xl">
              Digital experiences built for real businesses.
            </Heading>
          </div>
          <p className="max-w-sm text-[15px] text-muted-foreground">
            Here's what we've actually shipped: public websites, custom business software and SaaS
            products.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-14 lg:grid-cols-3">
          <WorkGroup
            index="01"
            accent="brand"
            title="Sites"
            blurb="Public websites built to convert."
            items={projects}
          />
          <WorkGroup
            index="02"
            accent="warn"
            title="Custom software"
            blurb="Private business systems we can walk you through."
            items={customSoftwareProjects}
            stagger={900}
          />
          <WorkGroup
            index="03"
            accent="live"
            title="SaaS"
            blurb="Products built to run as a service."
            items={saasProjects}
            stagger={1800}
            withMore
          />
        </div>
      </div>
    </section>
  );
}
