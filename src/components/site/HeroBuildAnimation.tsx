import { memo, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useOnScreen } from "./useOnScreen";

type Pos = { x: number; y: number };
type Waypoint = Pos & { at: number; click?: boolean };
type Stage = 0 | 1 | 2; // 0 broken, 1 building, 2 done

type CursorSpec = {
  label: string;
  pill: string;
  arrow: string;
  ripple: string;
  script: readonly Waypoint[];
};

// Positions are percentages of the stage. Cursors enter and leave from outside it.
const CURSORS: readonly CursorSpec[] = [
  {
    label: "Design",
    pill: "bg-brand text-ink",
    arrow: "fill-brand",
    ripple: "bg-brand",
    script: [
      { at: 0, x: -10, y: 25 },
      { at: 200, x: 62, y: 7 },
      { at: 900, x: 66, y: 8, click: true },
      { at: 2100, x: 18, y: 24 },
      { at: 2800, x: 22, y: 26, click: true },
      { at: 3300, x: 44, y: 54 },
      { at: 3900, x: 42, y: 58, click: true },
      { at: 6000, x: 110, y: 4 },
    ],
  },
  {
    label: "Copy",
    pill: "bg-ink-fg text-ink",
    arrow: "fill-ink-fg",
    ripple: "bg-ink-fg",
    script: [
      { at: 0, x: 110, y: 30 },
      { at: 300, x: 30, y: 7 },
      { at: 1500, x: 34, y: 8, click: true },
      { at: 2400, x: 28, y: 7 },
      { at: 5800, x: 110, y: 18 },
    ],
  },
  {
    label: "Dev",
    pill: "bg-live text-ink",
    arrow: "fill-live",
    ripple: "bg-live",
    script: [
      { at: 0, x: -10, y: 78 },
      { at: 200, x: 26, y: 46 },
      { at: 1600, x: 28, y: 48, click: true },
      { at: 2300, x: 20, y: 62 },
      { at: 3100, x: 40, y: 50, click: true },
      { at: 5900, x: -12, y: 92 },
    ],
  },
  {
    label: "Data",
    pill: "bg-warn text-white",
    arrow: "fill-warn",
    ripple: "bg-warn",
    script: [
      { at: 0, x: 110, y: 62 },
      { at: 300, x: 86, y: 36 },
      { at: 2600, x: 84, y: 40, click: true },
      { at: 3400, x: 80, y: 58 },
      { at: 3700, x: 86, y: 54, click: true },
      { at: 6000, x: 110, y: 72 },
    ],
  },
  {
    label: "Analytics",
    pill: "bg-whatsapp text-white",
    arrow: "fill-whatsapp",
    ripple: "bg-whatsapp",
    script: [
      { at: 0, x: 110, y: 92 },
      { at: 300, x: 82, y: 22 },
      { at: 1800, x: 84, y: 24, click: true },
      { at: 2700, x: 50, y: 24, click: true },
      { at: 5600, x: 110, y: 100 },
    ],
  },
  {
    label: "Automation",
    pill: "bg-brand text-ink",
    arrow: "fill-brand",
    ripple: "bg-brand",
    script: [
      { at: 0, x: 50, y: 114 },
      { at: 300, x: 30, y: 88 },
      { at: 3500, x: 46, y: 87, click: true },
      { at: 4500, x: 64, y: 88, click: true },
      { at: 6100, x: 72, y: 114 },
    ],
  },
  {
    label: "QA",
    pill: "bg-live text-ink",
    arrow: "fill-live",
    ripple: "bg-live",
    script: [
      { at: 0, x: -10, y: 40 },
      { at: 3300, x: -10, y: 40 },
      { at: 3500, x: 12, y: 52 },
      { at: 4100, x: 30, y: 46 },
      { at: 4700, x: 34, y: 50, click: true },
      { at: 5400, x: 56, y: 62 },
      { at: 6200, x: -12, y: 56 },
    ],
  },
];

// Region indices
const HEADER = 0;
const TILES = 1;
const TABLE = 2;
const PIPELINE = 3;
const AUTOMATION = 4;
const REGION_COUNT = 5;

const STAGE_EVENTS: readonly { at: number; region: number; stage: Stage }[] = [
  { at: 900, region: HEADER, stage: 1 },
  { at: 1700, region: HEADER, stage: 2 },
  { at: 1600, region: TABLE, stage: 1 },
  { at: 3100, region: TABLE, stage: 2 },
  { at: 1900, region: TILES, stage: 1 },
  { at: 2800, region: TILES, stage: 2 },
  { at: 2600, region: PIPELINE, stage: 1 },
  { at: 3700, region: PIPELINE, stage: 2 },
  { at: 3500, region: AUTOMATION, stage: 1 },
  { at: 4500, region: AUTOMATION, stage: 2 },
];

const QA_AT = 4800;
const TOAST_AT = 5400;
const CYCLE_MS = 10800;
const RESET_AT = CYCLE_MS - 700;
const TITLE = "Your Business CRM";

const ZERO_STAGES: Stage[] = Array.from({ length: REGION_COUNT }, () => 0 as Stage);

function Skeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-2.5 p-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-2.5">
          <span className="size-6 shrink-0 animate-pulse rounded-full bg-brand/20" />
          <span
            className="h-2.5 animate-pulse rounded-full bg-brand/15"
            style={{ width: `${70 - i * 14}%`, animationDelay: `${i * 120}ms` }}
          />
        </div>
      ))}
    </div>
  );
}

function Region({
  stage,
  broken,
  polished,
  skeletonRows,
  className,
}: {
  stage: Stage;
  broken: ReactNode;
  polished: ReactNode;
  skeletonRows?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative grid overflow-hidden rounded-lg border bg-ink-2 transition-[border-color] duration-300",
        stage === 0 && "border-warn/40",
        stage === 1 && "border-dashed border-brand",
        stage === 2 && "border-ink-line",
        className,
      )}
    >
      <div
        aria-hidden={stage !== 0}
        className={cn(
          "col-start-1 row-start-1 transition-[opacity,transform] duration-300 motion-reduce:transition-none",
          stage === 0 ? "opacity-100" : "scale-[0.97] opacity-0",
        )}
      >
        {broken}
      </div>
      <div
        aria-hidden
        className={cn(
          "col-start-1 row-start-1 transition-opacity duration-200",
          stage === 1 ? "opacity-100" : "opacity-0",
        )}
      >
        <Skeleton rows={skeletonRows ?? 2} />
        {stage === 1 && (
          <span className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-brand/15 px-2 py-0.5 font-mono text-[9px] tracking-wide text-ink-fg uppercase">
            <span className="size-1.5 animate-pulse rounded-full bg-brand" />
            Building
          </span>
        )}
      </div>
      <div
        aria-hidden={stage !== 2}
        className={cn(
          "col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
          stage === 2 ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
        )}
      >
        {polished}
      </div>
      {stage === 2 && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-lg ring-2 ring-brand/60"
          style={{ animation: "ping 700ms cubic-bezier(0,0,0.2,1) 1 forwards" }}
        />
      )}
    </div>
  );
}

function BrokenHeader() {
  return (
    <div className="flex items-center justify-between gap-2 bg-ink-3 px-3 py-2.5">
      <span className="truncate font-mono text-[11px] text-ink-muted">
        Book1_final_FINAL(2).xlsx
      </span>
      <span className="rounded bg-warn/15 px-1.5 py-0.5 font-mono text-[10px] text-warn">
        Not saved
      </span>
    </div>
  );
}

const TYPE_DELAY_MS = 120;
const TYPE_STEP_MS = 45;

function TypedTitle({ run, instant }: { run: boolean; instant: boolean }) {
  const [typed, setTyped] = useState(instant ? TITLE.length : 0);
  useEffect(() => {
    if (instant) {
      setTyped(TITLE.length);
      return;
    }
    if (!run) {
      setTyped(0);
      return;
    }
    let n = 0;
    let interval = 0;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        n += 1;
        setTyped(n);
        if (n >= TITLE.length) window.clearInterval(interval);
      }, TYPE_STEP_MS);
    }, TYPE_DELAY_MS);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [run, instant]);
  const typing = typed > 0 && typed < TITLE.length;
  return (
    <>
      {TITLE.slice(0, typed)}
      {typing && (
        <span className="ml-px inline-block h-3 w-px animate-pulse bg-ink-fg align-middle" />
      )}
    </>
  );
}

function PolishedHeader({ run, instant }: { run: boolean; instant: boolean }) {
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2.5">
      <div className="flex items-center gap-2">
        <span className="grid size-5 place-items-center rounded bg-brand text-[10px] font-semibold text-ink">
          S
        </span>
        <span className="min-w-[8.5rem] text-[12px] font-medium">
          <TypedTitle run={run} instant={instant} />
        </span>
      </div>
      <div className="hidden items-center gap-1 sm:flex">
        {["Leads", "Bookings", "Reports"].map((t, i) => (
          <span
            key={t}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px]",
              i === 0 ? "bg-ink-fg text-ink" : "text-ink-muted",
            )}
          >
            {t}
          </span>
        ))}
      </div>
      <span className="rounded-md bg-brand px-2.5 py-1 text-[11px] font-medium text-ink">
        + New lead
      </span>
    </div>
  );
}

function BrokenTiles() {
  return (
    <div className="grid grid-cols-3 divide-x divide-ink-line font-mono text-[11px] text-ink-muted">
      {[
        ["Total", "#REF!"],
        ["This week", "???"],
        ["Avg reply", "#N/A"],
      ].map(([k, v]) => (
        <div key={k} className="px-3 py-2.5">
          <span className="block text-[10px]">{k}</span>
          <span className="mt-1 block text-warn">{v}</span>
        </div>
      ))}
    </div>
  );
}

function PolishedTiles({ on }: { on: boolean }) {
  const bars = [35, 55, 42, 70, 58, 85, 100];
  const days = [1, 1, 0, 1, 1, 1, 0];
  return (
    <div className="grid grid-cols-3 divide-x divide-ink-line">
      <div className="px-3 py-2.5">
        <span className="block text-[10px] text-ink-muted">Leads</span>
        <div className="mt-1.5 flex h-6 items-end gap-[3px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="h-full w-1.5 origin-bottom rounded-sm bg-brand transition-transform duration-500 ease-out"
              style={{
                transform: `scaleY(${on ? h / 100 : 0.06})`,
                transitionDelay: on ? `${i * 60}ms` : "0ms",
              }}
            />
          ))}
        </div>
      </div>
      <div className="px-3 py-2.5">
        <span className="block text-[10px] text-ink-muted">Bookings</span>
        <div className="mt-2 flex gap-1.5">
          {days.map((d, i) => (
            <span
              key={i}
              className={cn(
                "size-3 rounded-full transition-[transform,background-color] duration-300",
                on && d ? "scale-100 bg-live" : "scale-75 bg-ink-3",
              )}
              style={{ transitionDelay: on ? `${200 + i * 70}ms` : "0ms" }}
            />
          ))}
        </div>
      </div>
      <div className="px-3 py-2.5">
        <span className="block text-[10px] text-ink-muted">Reply time</span>
        <span className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium">
          <span className="size-2 rounded-full bg-whatsapp" />
          Instant
        </span>
      </div>
    </div>
  );
}

function BrokenSheet() {
  const rows: ReadonlyArray<readonly [string, string, string, boolean]> = [
    ["Rahul", "call back??", "#REF!", true],
    ["rahul ", "???", "pending", false],
    ["Priya", "quote sent?", "#N/A", true],
    ["Order 14", "—", "?", false],
  ];
  return (
    <div className="font-mono text-[11px] text-ink-muted">
      <div className="grid grid-cols-[1.4rem_1fr_1fr_1fr] border-b border-ink-line bg-ink-3 text-[10px]">
        {["", "A", "B", "C"].map((c, i) => (
          <span key={i} className="border-r border-ink-line px-2 py-1 last:border-r-0">
            {c}
          </span>
        ))}
      </div>
      {rows.map(([a, b, c, bad], i) => (
        <div
          key={i}
          className={cn(
            "grid grid-cols-[1.4rem_1fr_1fr_1fr] border-b border-ink-line last:border-b-0",
            i === 1 && "bg-warn/10",
          )}
        >
          <span className="border-r border-ink-line bg-ink-3 px-1.5 py-1.5 text-[10px]">
            {i + 1}
          </span>
          <span className={cn("border-r border-ink-line px-2 py-1.5", i === 3 && "text-right")}>
            {a}
          </span>
          <span className="border-r border-ink-line px-2 py-1.5">{b}</span>
          <span className={cn("px-2 py-1.5", bad && "bg-warn/15 text-warn")}>{c}</span>
        </div>
      ))}
    </div>
  );
}

function PolishedTable({ on, qa }: { on: boolean; qa: boolean }) {
  const rows = [
    ["Rahul M.", "Website form", "New", "bg-brand/12 text-(--brand)"],
    ["Priya S.", "WhatsApp", "Replied", "bg-warn/15 text-warn"],
    ["Order #14", "Online store", "Booked", "bg-live/20 text-ink-fg"],
    ["Aarav K.", "Google profile", "New", "bg-brand/12 text-(--brand)"],
  ] as const;
  return (
    <div className="divide-y divide-ink-line">
      {rows.map(([name, src, status, tone], i) => (
        <div
          key={name}
          className={cn(
            "flex items-center gap-2.5 px-3 py-[7px] transition-[opacity,transform] duration-400 ease-out",
            on ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0",
          )}
          style={{ transitionDelay: on ? `${120 + i * 70}ms` : "0ms" }}
        >
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink-3 text-[10px] font-medium">
            {name.charAt(0)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12px] font-medium">{name}</span>
            <span className="block truncate text-[10.5px] text-ink-muted">{src}</span>
          </span>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", tone)}>
            {status}
          </span>
          <span
            className={cn(
              "grid size-4 place-items-center rounded-full bg-live/25 text-[9px] text-ink-fg transition-[opacity,transform] duration-300",
              qa ? "scale-100 opacity-100" : "scale-50 opacity-0",
            )}
            style={{ transitionDelay: qa ? `${i * 110}ms` : "0ms" }}
          >
            ✓
          </span>
        </div>
      ))}
    </div>
  );
}

function BrokenNotes() {
  return (
    <div className="space-y-2 p-2.5">
      {["call back!!!", "who sent quote??", "Sunday - check"].map((n, i) => (
        <div
          key={n}
          className={cn(
            "rounded-sm bg-warn/20 px-2 py-2 font-mono text-[10.5px] text-ink-fg/80 shadow-sm",
            i === 0 && "-rotate-2",
            i === 1 && "rotate-1",
            i === 2 && "-rotate-1",
          )}
        >
          {n}
        </div>
      ))}
    </div>
  );
}

function PolishedPipeline({ on }: { on: boolean }) {
  const stages = [
    ["New", 78, "bg-brand"],
    ["Replied", 52, "bg-warn"],
    ["Booked", 34, "bg-live"],
  ] as const;
  return (
    <div className="space-y-3 p-3">
      <span className="label-mono text-ink-muted">Pipeline</span>
      {stages.map(([label, w, tone], i) => (
        <div key={label}>
          <span className="text-[11px] font-medium">{label}</span>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-3">
            <div
              className={cn(
                "h-full w-full origin-left rounded-full transition-transform duration-700 ease-out",
                tone,
              )}
              style={{
                transform: `scaleX(${on ? w / 100 : 0})`,
                transitionDelay: on ? `${150 + i * 120}ms` : "0ms",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

type Size = { w: number; h: number };

function Cursor({
  spec,
  pos,
  clickKey,
  size,
}: {
  spec: CursorSpec;
  pos: Pos;
  clickKey: number;
  size: Size;
}) {
  // Moved with transform (composited) rather than left/top, which forced a layout every frame.
  const x = (pos.x / 100) * size.w;
  const y = (pos.y / 100) * size.h;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 z-20 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform motion-reduce:hidden"
      style={{ transform: `translate3d(${x}px, ${y}px, 0)` }}
    >
      {clickKey > 0 && (
        <span
          key={clickKey}
          className={cn("absolute -top-3 -left-3 size-8 rounded-full", spec.ripple)}
          style={{ animation: "ping 550ms cubic-bezier(0,0,0.2,1) 1 forwards" }}
        />
      )}
      <svg width="26" height="26" viewBox="0 0 24 24">
        <path
          d="M4 2 L4 19 L8.5 15 L11.5 22 L14.5 20.7 L11.6 13.8 L18 13.5 Z"
          className={spec.arrow}
          stroke="var(--color-ink)"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          "absolute top-6 left-5 rounded-full px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap",
          spec.pill,
        )}
      >
        {spec.label}
      </span>
    </div>
  );
}

const START_POSITIONS: Pos[] = CURSORS.map((c) => ({
  x: c.script[0]?.x ?? 0,
  y: c.script[0]?.y ?? 0,
}));

/**
 * Owns cursor positions and click ripples so cursor moves (~40 per loop) re-render
 * only this layer, not the whole mock-up. Restarts its script whenever `cycle` changes.
 */
const CursorLayer = memo(function CursorLayer({
  cycle,
  active,
  size,
}: {
  cycle: number;
  active: boolean;
  size: Size | null;
}) {
  const [positions, setPositions] = useState<Pos[]>(START_POSITIONS);
  const [clicks, setClicks] = useState<number[]>(() => CURSORS.map(() => 0));

  useEffect(() => {
    if (!active || cycle === 0) return;
    setPositions(START_POSITIONS);
    const timers: number[] = [];
    CURSORS.forEach((c, ci) => {
      c.script.forEach((wp) => {
        timers.push(
          window.setTimeout(() => {
            setPositions((p) => p.map((pos, i) => (i === ci ? { x: wp.x, y: wp.y } : pos)));
            if (wp.click) setClicks((k) => k.map((n, i) => (i === ci ? n + 1 : n)));
          }, wp.at + 60),
        );
      });
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [cycle, active]);

  if (!size) return null;
  return (
    <>
      {CURSORS.map((c, i) => (
        <Cursor
          key={c.label}
          spec={c}
          pos={positions[i] ?? { x: 0, y: 0 }}
          clickKey={clicks[i] ?? 0}
          size={size}
        />
      ))}
    </>
  );
});

export function HeroBuildAnimation({ className }: { className?: string }) {
  const { ref: rootRef, active } = useOnScreen<HTMLDivElement>();
  const [stages, setStages] = useState<Stage[]>(ZERO_STAGES);
  const [cycleId, setCycleId] = useState(0);
  const [qa, setQa] = useState(false);
  const [toast, setToast] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timers = useRef<number[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<Size | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      setSize((prev) =>
        prev && prev.w === el.clientWidth && prev.h === el.clientHeight
          ? prev
          : { w: el.clientWidth, h: el.clientHeight },
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setStages(ZERO_STAGES.map(() => 2 as Stage));
      setQa(true);
      return;
    }
    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };

    const cycle = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];

      setStages(ZERO_STAGES);
      setQa(false);
      setToast(false);
      setCycleId((n) => n + 1);

      STAGE_EVENTS.forEach((e) =>
        later(
          () => setStages((s) => s.map((v, i) => (i === e.region ? e.stage : v))),
          e.at + 650, // cursor travel time
        ),
      );
      later(() => setQa(true), QA_AT + 650);
      later(() => setToast(true), TOAST_AT + 650);
      later(() => setToast(false), RESET_AT - 900);
      later(() => setStages(ZERO_STAGES), RESET_AT);
    };

    cycle();
    const interval = window.setInterval(cycle, CYCLE_MS);
    return () => {
      window.clearInterval(interval);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, [active]);

  const total = stages.reduce<number>((a, b) => a + b, 0);
  const allDone = stages.every((s) => s === 2);
  const none = stages.every((s) => s === 0);
  const caption = none
    ? "Before · spreadsheet chaos"
    : allDone
      ? "After · your own system"
      : "Rebuilding…";

  return (
    <div
      ref={rootRef}
      className={cn(
        "overflow-hidden rounded-xl border border-ink-line bg-ink text-ink-fg shadow-panel",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink-line bg-ink-2 px-4 py-3">
        <span className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-ink-line" />
          <span className="size-2 rounded-full bg-ink-line" />
          <span className="size-2 rounded-full bg-ink-line" />
        </span>
        <span
          className={cn(
            "label-mono transition-colors duration-500",
            allDone ? "text-live" : none ? "text-warn" : "text-ink-muted",
          )}
          aria-live="polite"
        >
          {caption}
        </span>
      </div>
      <div className="h-0.5 bg-ink-3" aria-hidden>
        <div
          className="h-full w-full origin-left bg-brand transition-transform duration-500 ease-out"
          style={{ transform: `scaleX(${total / (REGION_COUNT * 2)})` }}
        />
      </div>

      <div
        ref={stageRef}
        className="relative grid min-h-[500px] grid-cols-[1.7fr_1fr] grid-rows-[auto_auto_1fr_auto] gap-3 overflow-hidden p-4 [contain:layout_paint]"
      >
        <Region
          stage={stages[HEADER] ?? 0}
          className="col-span-2"
          broken={<BrokenHeader />}
          polished={<PolishedHeader run={stages[HEADER] === 2} instant={reduced} />}
          skeletonRows={1}
        />
        <Region
          stage={stages[TILES] ?? 0}
          className="col-span-2"
          broken={<BrokenTiles />}
          polished={<PolishedTiles on={stages[TILES] === 2} />}
          skeletonRows={1}
        />
        <Region
          stage={stages[TABLE] ?? 0}
          broken={<BrokenSheet />}
          polished={<PolishedTable on={stages[TABLE] === 2} qa={qa} />}
          skeletonRows={4}
        />
        <Region
          stage={stages[PIPELINE] ?? 0}
          broken={<BrokenNotes />}
          polished={<PolishedPipeline on={stages[PIPELINE] === 2} />}
          skeletonRows={3}
        />
        <Region
          stage={stages[AUTOMATION] ?? 0}
          className="col-span-2"
          broken={
            <p className="px-3 py-2.5 font-mono text-[11px] text-warn">
              No reminders · following up from memory
            </p>
          }
          polished={
            <p className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-medium">
              <span className="grid size-4 place-items-center rounded-full bg-live/20 text-[10px] text-live">
                ✓
              </span>
              Auto-reply on · follow-ups scheduled
            </p>
          }
          skeletonRows={1}
        />

        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-[76px] right-5 z-30 flex items-center gap-2 rounded-lg border border-ink-line bg-ink-3 px-3 py-2 text-[11.5px] font-medium shadow-panel transition-[opacity,transform] duration-500 ease-out",
            toast ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
          )}
        >
          <span className="size-2 rounded-full bg-whatsapp" />
          New lead captured · reply sent
        </div>

        {!reduced && <CursorLayer cycle={cycleId} active={active} size={size} />}
      </div>
    </div>
  );
}
