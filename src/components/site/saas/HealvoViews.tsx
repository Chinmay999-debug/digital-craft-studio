import { Pill } from "../mocks";
import { useOnScreen } from "../useOnScreen";
import { cn } from "@/lib/utils";
import { useCycle } from "./useCycle";
import { ChartLegend, ToothChart } from "./ToothChart";
import { STATUS_LABEL, type ToothStatus } from "./toothStatus";

/*
 * Illustrative recreations of the Healvo workflow, built from the features Healvo
 * lists on healvo.in. All names, times and amounts are fictional.
 */

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function PanelHead({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-[13px] font-medium tracking-tight text-ink-fg">{title}</p>
      {meta ? <span className="font-mono text-[10px] text-ink-muted uppercase">{meta}</span> : null}
    </div>
  );
}

/* ---------------- Patient record: dental chart ---------------- */

type Step = { tooth: number; status: ToothStatus; note: string };

const BASE: Partial<Record<number, ToothStatus>> = {
  16: "filling",
  26: "crown",
  38: "missing",
  48: "missing",
};

const STEPS: readonly Step[] = [
  { tooth: 36, status: "caries", note: "Cavity found at check-up. Filling planned." },
  { tooth: 36, status: "filling", note: "Filling completed. Note saved to the visit." },
  { tooth: 46, status: "caries", note: "Early cavity flagged. Follow-up booked." },
  { tooth: 11, status: "crown", note: "Crown fitted. Prescription added to the record." },
];

const RECORD_TABS = ["Chart", "Notes", "Prescriptions", "Visits", "Billing"] as const;

export function RecordView() {
  const { ref, active } = useOnScreen<HTMLDivElement>();
  const i = useCycle(STEPS.length, 2400, active);
  const statuses: Partial<Record<number, ToothStatus>> = { ...BASE };
  for (const s of STEPS.slice(0, i + 1)) statuses[s.tooth] = s.status;
  const current = STEPS[i] ?? STEPS[0];

  return (
    <div ref={ref} className="space-y-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-medium tracking-tight text-ink-fg">Demo patient</p>
          <p className="font-mono text-[10px] text-ink-muted uppercase">
            Patient record · FDI chart
          </p>
        </div>
        <Pill tone="live">Visit in progress</Pill>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b border-ink-line no-scrollbar">
        {RECORD_TABS.map((t, k) => (
          <span
            key={t}
            className={cn(
              "-mb-px shrink-0 border-b-2 px-3 py-2 text-[12px]",
              k === 0 ? "border-(--brand) text-ink-fg" : "border-transparent text-ink-muted",
            )}
          >
            {t}
          </span>
        ))}
      </div>
      <ToothChart statuses={statuses} selected={current?.tooth ?? null} />
      <ChartLegend />
      {current ? (
        <div
          key={i}
          className="step-in flex items-start gap-3 rounded-lg border border-ink-line bg-ink-3 p-3"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-md bg-ink font-mono text-[12px] text-ink-fg">
            {current.tooth}
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[10px] text-ink-muted uppercase">
              Tooth {current.tooth} · {STATUS_LABEL[current.status]}
            </p>
            <p className="mt-1 text-[13px] leading-snug text-ink-fg">{current.note}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- Online booking ---------------- */

const REASONS = ["Check-up", "Pain", "Cleaning", "Other"] as const;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const SLOTS = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"] as const;
const TAKEN = "11:00";
const FREE_SLOTS = SLOTS.filter((s) => s !== TAKEN);

export function BookingView() {
  const { ref, active } = useOnScreen<HTMLDivElement>();
  const i = useCycle(FREE_SLOTS.length, 2000, active, 1);
  const picked = FREE_SLOTS[i] ?? FREE_SLOTS[0];

  return (
    <div ref={ref} className="space-y-5 p-4 sm:p-5">
      <PanelHead title="Book an appointment" meta="Opens in any browser" />
      <div>
        <p className="font-mono text-[10px] text-ink-muted uppercase">Reason for visit</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {REASONS.map((r, k) => (
            <span
              key={r}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[12px]",
                k === 0 ? "border-transparent bg-brand text-ink" : "border-ink-line text-ink-muted",
              )}
            >
              {r}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="font-mono text-[10px] text-ink-muted uppercase">Day</p>
        <div className="mt-2 grid grid-cols-6 gap-2">
          {DAYS.map((d, k) => (
            <span
              key={d}
              className={cn(
                "rounded-md border py-2 text-center text-[12px]",
                k === 2 ? "border-(--brand) text-ink-fg" : "border-ink-line text-ink-muted",
              )}
            >
              {d}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="font-mono text-[10px] text-ink-muted uppercase">Free slots</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {SLOTS.map((s) => {
            const taken = s === TAKEN;
            return (
              <span
                key={s}
                className={cn(
                  "rounded-md border py-2.5 text-center font-mono text-[12px] transition-colors duration-300",
                  taken && "border-dashed border-ink-line text-ink-muted/50 line-through",
                  !taken && s === picked && "border-transparent bg-brand text-ink",
                  !taken && s !== picked && "border-ink-line text-ink-fg",
                )}
              >
                {s}
              </span>
            );
          })}
        </div>
        <p className="mt-2 text-[12px] text-ink-muted">A taken slot can't be picked again.</p>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-lg border border-ink-line bg-ink-3 px-4 py-3">
        <span className="text-[13px] text-ink-fg">Wed · {picked}</span>
        <span className="rounded-md bg-brand px-3 py-1.5 text-[12px] font-medium text-ink">
          Confirm booking
        </span>
      </div>
    </div>
  );
}

/* ---------------- Reception and queue ---------------- */

const PATIENTS = [
  { name: "Meera K.", kind: "Booked" },
  { name: "Arjun S.", kind: "Walk-in" },
  { name: "Fatima R.", kind: "Booked" },
  { name: "Dev P.", kind: "Walk-in" },
] as const;
// Tick at which each patient enters treatment / is done. One chair, so they hand over in turn.
const TREAT_AT = [0, 2, 4, 6] as const;
const DONE_AT = [2, 4, 6, 8] as const;
const COLUMNS = ["Waiting", "In treatment", "Done"] as const;

export function QueueView() {
  const { ref, active } = useOnScreen<HTMLDivElement>();
  const t = useCycle(9, 1600, active, 3);
  const column = (p: number) => {
    if (t >= (DONE_AT[p] ?? 99)) return 2;
    if (t >= (TREAT_AT[p] ?? 99)) return 1;
    return 0;
  };

  return (
    <div ref={ref} className="space-y-4 p-4 sm:p-5">
      <PanelHead title="Reception" meta="Today's queue" />
      <div className="grid grid-cols-3 gap-2.5">
        {COLUMNS.map((label, c) => {
          const here = PATIENTS.map((p, idx) => ({ ...p, idx })).filter((p) => column(p.idx) === c);
          return (
            <div
              key={label}
              className="min-h-[15rem] rounded-lg border border-ink-line bg-ink-3/60 p-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-ink-muted uppercase">{label}</span>
                <span className="font-mono text-[10px] text-ink-fg">{here.length}</span>
              </div>
              <div className="mt-2.5 space-y-2">
                {here.map((p) => (
                  <div
                    key={p.name}
                    className="step-in rounded-md border border-ink-line bg-ink-2 p-2.5"
                  >
                    <p className="text-[12px] font-medium text-ink-fg">{p.name}</p>
                    <p
                      className={cn(
                        "mt-0.5 font-mono text-[10px] uppercase",
                        p.kind === "Walk-in" ? "text-(--warn)" : "text-ink-muted",
                      )}
                    >
                      {p.kind}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-[12px] text-ink-muted">
        Walk-ins are registered at the desk and join the queue.
      </p>
    </div>
  );
}

/* ---------------- Billing ---------------- */

const ITEMS = [
  ["Consultation", 500],
  ["Filling · tooth 36", 1800],
  ["X-ray", 300],
] as const;
const TOTAL = ITEMS.reduce((sum, [, amount]) => sum + amount, 0);
const PAID = 1500;

export function BillView() {
  const { ref, active } = useOnScreen<HTMLDivElement>();
  const step = useCycle(3, 2200, active, 2);

  return (
    <div ref={ref} className="space-y-4 p-4 sm:p-5">
      <PanelHead title="Bill · Demo patient" meta="Line items" />
      <div className="divide-y divide-ink-line rounded-lg border border-ink-line bg-ink-3/60">
        {ITEMS.map(([label, amount]) => (
          <div key={label} className="flex items-center justify-between px-4 py-3 text-[13px]">
            <span className="text-ink-fg">{label}</span>
            <span className="font-mono text-ink-fg">{inr(amount)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between px-4 py-3 text-[13px]">
          <span className="font-medium text-ink-fg">Total</span>
          <span className="font-mono font-medium text-ink-fg">{inr(TOTAL)}</span>
        </div>
      </div>
      <div className="space-y-2">
        <p className="font-mono text-[10px] text-ink-muted uppercase">
          Payments · UPI, cash or card
        </p>
        {step >= 1 ? (
          <div
            key="pay"
            className="step-in flex items-center justify-between rounded-lg border border-live/40 bg-live/10 px-4 py-3"
          >
            <span className="flex items-center gap-2 text-[13px] text-ink-fg">
              <span className="size-1.5 rounded-full bg-live" />
              Part payment · UPI
            </span>
            <span className="font-mono text-[13px] text-ink-fg">{inr(PAID)}</span>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-ink-line px-4 py-3 text-[13px] text-ink-muted">
            No payment recorded yet
          </div>
        )}
        {step >= 2 ? (
          <div
            key="bal"
            className="step-in flex items-center justify-between rounded-lg border border-warn/40 bg-warn/10 px-4 py-3"
          >
            <span className="text-[13px] text-ink-fg">Balance on patient record</span>
            <span className="font-mono text-[13px] text-(--warn)">{inr(TOTAL - PAID)}</span>
          </div>
        ) : null}
      </div>
      {step >= 2 ? (
        <div className="step-in flex items-center gap-2 text-[12px] text-ink-muted">
          <Pill tone="brand">Follow-up</Pill>
          Reminder set for the pending balance.
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- Healvo AI ---------------- */

const CHAT = [
  {
    q: "What's on today's schedule?",
    a: "6 appointments today. Next up is a check-up, booked online.",
  },
  { q: "Who is waiting right now?", a: "2 patients: Arjun S. (walk-in) and Fatima R." },
  {
    q: "What have we collected today?",
    a: `${inr(6400)} across 5 payments. ${inr(1100)} is still pending.`,
  },
] as const;

export function AiChatView({ className }: { className?: string }) {
  const { ref, active } = useOnScreen<HTMLDivElement>();
  const i = useCycle(CHAT.length, 3200, active, 1);
  const turn = CHAT[i] ?? CHAT[0];

  return (
    <div ref={ref} className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] text-ink-muted uppercase">
          Healvo AI · answers from the clinic's records
        </p>
      </div>
      <div key={i} className="step-in space-y-2.5">
        <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-brand px-3 py-2 text-[13px] text-ink">
          {turn.q}
        </p>
        <p className="w-fit max-w-[90%] rounded-lg rounded-bl-sm border border-ink-line bg-ink-3 px-3 py-2 text-[13px] leading-snug text-ink-fg">
          {turn.a}
        </p>
      </div>
    </div>
  );
}
