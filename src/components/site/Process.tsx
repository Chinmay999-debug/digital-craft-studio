import { useEffect, useRef, useState } from "react";
import { BrowserFrame } from "./BrowserFrame";
import { Reveal } from "./Reveal";
import { useOnScreen } from "./useOnScreen";
import { cn } from "@/lib/utils";

type Base = { n: string; title: string; url: string };
// Stages 01-03 are a spreadsheet becoming an app; from 04 on it is the live product.
type SheetStage = Base & { view: "raw" | "clean" | "board" };
type AppStage = Base & {
  view: "app";
  listLabel: string;
  // [text, tag, flag]. flag "new" highlights a fresh change, "late" marks a problem.
  list: [string, string, string?][];
  stats: [string, string, string?][];
  tag: string;
  cardTitle: string;
  cardBody: string;
  points: string[];
  // Set on stages that apply a customer change request.
  applied?: string;
};
type Stage = SheetStage | AppStage;

const stages: Stage[] = [
  { n: "01", title: "Discover", url: "orders_final_v3 (copy).xlsx", view: "raw" },
  { n: "02", title: "Plan & Design", url: "orders_workflow.xlsx", view: "clean" },
  { n: "03", title: "Build", url: "staging.yourbusiness.in", view: "board" },
  {
    n: "04",
    title: "Launch",
    url: "yourbusiness.in/login",
    view: "app",
    listLabel: "Go live",
    list: [
      ["Tested on real devices", "Done"],
      ["Existing orders imported", "Done"],
      ["Team logins created", "Done"],
      ["Domain connected", "Done"],
      ["Team walkthrough", "Done"],
    ],
    stats: [
      ["Checks passed", "12/12"],
      ["Team members", "4"],
      ["Status", "Live"],
    ],
    tag: "New · Live",
    cardTitle: "Your team is in",
    cardBody: "Real orders now run through the system.",
    points: ["Deployed and secured", "Team onboarded", "Support on call"],
  },
  {
    n: "05",
    title: "Support & Improve",
    url: "yourbusiness.in/activity",
    view: "app",
    listLabel: "Activity",
    list: [
      ["Order #1043 marked out for delivery", "Just now"],
      ["Order #1042 packed by Ravi", "Today"],
      ["New order #1045 received", "Today"],
      ["Payment received for #1041", "Today"],
      ["Daily summary sent", "Evening"],
    ],
    stats: [
      ["Orders today", "14"],
      ["Delivered", "11"],
      ["Pending", "3"],
    ],
    tag: "New · Shipped",
    cardTitle: "Daily summary",
    cardBody: "Orders in, packed and delivered, sent every evening.",
    points: ["Sent every evening", "Orders, packed, delivered", "Ready for the next feature"],
    applied: "Daily summary added",
  },
  {
    n: "05",
    title: "Support & Improve",
    url: "yourbusiness.in/orders",
    view: "app",
    listLabel: "Orders",
    list: [
      ["#1045 · New order", "Unassigned"],
      ["#1043 · Delivery: Amit", "Out", "new"],
      ["#1042 · Delivery: Amit", "Packed", "new"],
      ["#1041 · Delivery: Sana", "Delivered", "new"],
      ["#1040 · Delivery: Sana", "Delivered", "new"],
    ],
    stats: [
      ["Orders today", "14"],
      ["Delivered", "11"],
      ["Pending", "3"],
    ],
    tag: "Change · Live",
    cardTitle: "Partner on every order",
    cardBody: "Shown on the order board, the order page and the daily summary.",
    points: ["Added to the order board", "Shown on each order page", "Included in the summary"],
    applied: "Delivery partner added to every order",
  },
  {
    n: "05",
    title: "Support & Improve",
    url: "yourbusiness.in/orders",
    view: "app",
    listLabel: "Orders",
    list: [
      ["#1043 · Delivery: Amit", "Late 25 min", "late"],
      ["#1042 · Delivery: Amit", "On time"],
      ["#1041 · Delivery: Sana", "Delivered"],
      ["#1039 · Delivery: Amit", "Late 40 min", "late"],
      ["#1038 · Delivery: Sana", "Delivered"],
    ],
    stats: [
      ["Orders today", "14"],
      ["On time", "12"],
      ["Late", "2", "late"],
    ],
    tag: "Change · Live",
    cardTitle: "Late deliveries flagged",
    cardBody: "Anything over 20 minutes turns red on the board.",
    points: ["Red flag on late orders", "Late count at the top", "Same rule in the summary"],
    applied: "Late deliveries flagged in red",
  },
];

// `stage` is the index into `stages` that each message belongs to.
// A message with `change` is a customer change request: the product pane shows it being worked on
// until the studio's reply moves it to the stage that applies it.
const thread: { from: "you" | "studio"; text: string; stage: number; change?: string }[] = [
  { from: "studio", text: "Who is involved in an order today?", stage: 0 },
  { from: "you", text: "Me, two packers and a delivery partner. Sent it over.", stage: 0 },
  {
    from: "studio",
    text: "Here is the workflow map. Order, packing, delivery, payment. Right?",
    stage: 1,
  },
  { from: "you", text: "Yes. Can the delivery partner update from their phone?", stage: 1 },
  { from: "studio", text: "Yes. The staging link is ready. Try it on your phone.", stage: 2 },
  { from: "studio", text: "Tested and deployed. Your team can log in now.", stage: 3 },
  { from: "you", text: "Can we get a daily summary?", stage: 3, change: "Add a daily summary" },
  { from: "studio", text: "Added. It lands every evening.", stage: 4 },
  {
    from: "you",
    text: "Can you show which delivery partner has each order?",
    stage: 4,
    change: "Show the delivery partner on every order",
  },
  { from: "studio", text: "Done. It's on the board and every order page now.", stage: 5 },
  {
    from: "you",
    text: "Great. Flag anything delivered late in red.",
    stage: 5,
    change: "Flag late deliveries in red",
  },
  { from: "studio", text: "Added. Over 20 minutes turns red.", stage: 6 },
];

const STEP_MS = 1900;

// WhatsApp-style wallpaper: faint line doodles tiled over the warm beige chat background.
const WALLPAPER = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" fill="none" stroke="#000" stroke-opacity=".07" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="7"/><path d="M70 14l9 9m0-9l-9 9"/><rect x="88" y="62" width="16" height="12" rx="3"/><path d="M18 70c4-8 10-8 14 0s10 8 14 0"/><path d="M62 98l8-10 8 10z"/><path d="M96 20c3 0 5 2 5 5s-2 5-5 5"/><circle cx="30" cy="104" r="3"/></svg>`,
)}")`;

const SHEET_HEAD = ["Order", "Customer", "Items", "Packed?", "Delivery", "Paid"];
const RAW_ROWS: string[][] = [
  ["1041", "sana k", "2kg rice,, oil", "yes", "AMIT??", "#REF!"],
  ["1042", "Rahul M.", "see whatsapp", "done", "amit", "450 paid?"],
  ["1042", "Rahul M.", "see whatsapp", "done", "amit", "450 paid?"],
  ["", "", "", "", "", ""],
  ["1043", "priya", "#N/A", "no", "—", "pending"],
  ["1044", "???", "1 box", "packed", "sana", "12/03 paid"],
  ["1045", "new?", "call back", "", "", ""],
];
const CLEAN_GROUPS: [string, number][] = [
  ["Order", 3],
  ["Packing", 1],
  ["Delivery", 1],
  ["Payment", 1],
];
const CLEAN_HEAD = ["Order", "Customer", "Items", "Packed by", "Partner", "Paid"];
// [value, wasBroken]
const CLEAN_ROWS: [string, boolean][][] = [
  [
    ["#1041", false],
    ["Sana K.", true],
    ["2 kg rice, oil", true],
    ["Ravi", true],
    ["Amit", true],
    ["Paid", true],
  ],
  [
    ["#1042", false],
    ["Rahul M.", false],
    ["5 kg flour", true],
    ["Ravi", true],
    ["Amit", true],
    ["Paid", true],
  ],
  [
    ["#1043", false],
    ["Priya S.", true],
    ["3 items", true],
    ["—", false],
    ["—", false],
    ["Pending", false],
  ],
  [
    ["#1044", false],
    ["Meera D.", true],
    ["1 box", false],
    ["Ravi", true],
    ["Sana", false],
    ["Paid", true],
  ],
  [
    ["#1045", false],
    ["Neel P.", true],
    ["Call back", false],
    ["—", false],
    ["—", false],
    ["Pending", false],
  ],
];

function Sheet({ clean }: { clean: boolean }) {
  const head = clean ? CLEAN_HEAD : SHEET_HEAD;
  const problems = RAW_ROWS.flat().filter((c) => /[#?]/.test(c)).length;
  return (
    <div className="step-in m-3 overflow-hidden rounded-lg bg-ivory text-ink lg:min-h-[456px]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse font-mono text-[12px]">
          <thead>
            {clean ? (
              <tr>
                <th className="w-8 border border-border bg-ivory-3" />
                {CLEAN_GROUPS.map(([g, span]) => (
                  <th
                    key={g}
                    colSpan={span}
                    className="border border-border bg-brand px-2 py-1.5 text-left text-[10px] font-medium tracking-wider uppercase"
                  >
                    {g}
                  </th>
                ))}
              </tr>
            ) : (
              <tr className="text-[10px] text-muted-foreground">
                <th className="w-8 border border-border bg-ivory-3" />
                {["A", "B", "C", "D", "E", "F"].map((l) => (
                  <th key={l} className="border border-border bg-ivory-3 py-1 font-normal">
                    {l}
                  </th>
                ))}
              </tr>
            )}
            <tr>
              <th className="border border-border bg-ivory-3 text-[10px] font-normal text-muted-foreground">
                1
              </th>
              {head.map((h) => (
                <th
                  key={h}
                  className="border border-border bg-ivory-2 px-2 py-1.5 text-left font-semibold"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clean
              ? CLEAN_ROWS.map((row, ri) => (
                  <tr key={ri}>
                    <td className="border border-border bg-ivory-3 text-center text-[10px] text-muted-foreground">
                      {ri + 2}
                    </td>
                    {row.map(([v, fixed], ci) => (
                      <td
                        key={ci}
                        className={cn("border border-border px-2 py-1.5", fixed && "bg-brand/25")}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))
              : RAW_ROWS.map((row, ri) => {
                  const dup = ri === 2;
                  return (
                    <tr key={ri} className={cn(dup && "bg-warn/10")}>
                      <td className="border border-border bg-ivory-3 text-center text-[10px] text-muted-foreground">
                        {ri + 2}
                      </td>
                      {row.map((v, ci) => (
                        <td
                          key={ci}
                          className={cn(
                            "border border-border px-2 py-1.5",
                            /[#?]/.test(v) && "bg-warn/20 text-warn",
                            ci === 4 && v === "amit" && "italic",
                          )}
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  );
                })}
            {Array.from({ length: clean ? 4 : 3 }).map((_, i) => (
              <tr key={`e${i}`}>
                <td className="border border-border bg-ivory-3 py-3" />
                {head.map((h) => (
                  <td key={h} className="border border-border" />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border bg-ivory-2 px-3 py-2 font-mono text-[10px] tracking-wider uppercase">
        {clean ? (
          <>
            <span>5 rows · mapped to 4 workflow steps</span>
            <span className="text-brand">0 problems</span>
          </>
        ) : (
          <>
            <span>Who has the latest copy?</span>
            <span className="text-warn">{problems} broken cells · 1 duplicate</span>
          </>
        )}
      </div>
    </div>
  );
}

const RAIL = [
  "M4 6h16M4 12h16M4 18h16",
  "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",
  "M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a1.5 1.5 0 1 0 0-.01M17 19a1.5 1.5 0 1 0 0-.01",
  "M3 6h18v12H3zM3 10h18",
];

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 p-3">
      <nav className="hidden w-11 shrink-0 flex-col items-center gap-2 rounded-lg bg-ink-2 py-3 sm:flex">
        <span className="mb-1 flex size-7 items-center justify-center rounded-md bg-brand text-xs font-semibold">
          Y
        </span>
        {RAIL.map((d, i) => (
          <span
            key={i}
            className={cn(
              "flex size-8 items-center justify-center rounded-md",
              i === 0 ? "bg-ink-3 text-ink-fg" : "text-ink-muted",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={d} />
            </svg>
          </span>
        ))}
      </nav>
      <div className="min-w-0 flex-1 space-y-3">{children}</div>
    </div>
  );
}

const BOARD: [string, string[]][] = [
  ["New", ["#1045 · Neel P."]],
  ["Packing", ["#1043 · Priya S.", "#1044 · Meera D."]],
  ["Out for delivery", ["#1042 · Rahul M.", "#1041 · Sana K."]],
];

function Board() {
  return (
    <>
      <div className="step-in flex items-center gap-3 rounded-lg border border-dashed border-ink-line bg-ink-2 px-3.5 py-2.5">
        <span className="live-dot size-2 shrink-0 rounded-full bg-(--brand)" />
        <p className="min-w-0 flex-1 truncate text-[13px] text-ink-fg">
          <span className="mr-2 font-mono text-[10px] tracking-wider text-ink-muted uppercase">
            Staging
          </span>
          Your sheet, now an order board
        </p>
        <span className="shrink-0 font-mono text-[10px] tracking-wider text-(--brand) uppercase">
          Try it on your phone
        </span>
      </div>
      <div className="step-in grid grid-cols-3 gap-3 lg:min-h-[404px]">
        {BOARD.map(([col, cards]) => (
          <div key={col} className="rounded-lg bg-ink-2 p-3">
            <p className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">{col}</p>
            <ul className="mt-3 space-y-2">
              {cards.map((c) => (
                <li key={c} className="rounded-md bg-ink px-2.5 py-2.5 text-[12px] text-ink-fg">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export function Process({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" } = {}) {
  const Heading = headingLevel;
  // Messages visible so far. Starts at 1 so server render and first paint are sensible.
  const [shown, setShown] = useState(1);
  const [reduced, setReduced] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const onScreen = useOnScreen<HTMLDivElement>();
  const done = shown >= thread.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) setShown(thread.length);
  }, []);

  useEffect(() => {
    if (reduced || done || !onScreen.active) return;
    const t = window.setTimeout(() => setShown((n) => n + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [reduced, done, shown, onScreen.active]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [shown, reduced]);

  const lastMsg = thread[Math.min(shown, thread.length) - 1];
  const stageIndex = lastMsg?.stage ?? 0;
  const stage = stages[stageIndex] ?? stages[0]!;
  const requested = lastMsg?.change;
  const appStage = stage.view === "app" ? stage : undefined;

  return (
    <section id="process" className="relative overflow-hidden bg-ivory-2 py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 atmosphere-ivory opacity-80" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <Reveal className="border-b border-border pb-8">
          <span className="label-mono text-brand">How we work</span>
          <Heading className="headline heading-section mt-4 max-w-3xl">
            From idea to something your business can actually use.
          </Heading>
        </Reveal>

        <div
          ref={onScreen.ref}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12"
        >
          {/* Chat */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-panel">
            <div className="flex items-center gap-3 bg-ink px-5 py-4">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand text-sm font-semibold">
                S
              </span>
              <div className="leading-tight">
                <p className="text-[15px] font-medium text-ink-fg">Startup Setup</p>
                <p className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                  Sample thread
                </p>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex h-[400px] flex-col gap-2 overflow-y-auto bg-ivory-3 px-4 py-5 lg:h-0 lg:min-h-[440px] lg:flex-1"
              style={{ backgroundImage: WALLPAPER }}
            >
              {thread.slice(0, shown).map((m, i) => (
                <p
                  key={i}
                  className={cn(
                    "step-in max-w-[82%] rounded-lg px-3 py-2 text-[14px] leading-snug text-ink shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]",
                    m.from === "you"
                      ? "self-start rounded-tl-none bg-card"
                      : "self-end rounded-tr-none bg-[color-mix(in_oklch,var(--whatsapp)_24%,white)]",
                  )}
                >
                  {m.text}
                </p>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-border bg-card p-3">
              <span
                className={cn(
                  "flex-1 rounded-full px-4 py-2.5 text-center text-[13px] font-medium transition-colors",
                  done ? "bg-ink text-ink-fg" : "bg-ink/10 text-muted-foreground",
                )}
              >
                {done ? "End of thread" : "Typing…"}
              </span>
              <button
                type="button"
                onClick={() => setShown(reduced ? thread.length : 1)}
                className="rounded-full border border-border px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-ivory-3"
              >
                Replay
              </button>
            </div>
          </div>

          {/* Product */}
          <div className="min-w-0">
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                What the thread turns into
              </span>
              <span className="rounded-full bg-brand px-3 py-1 font-mono text-[11px] tracking-wider uppercase">
                {stage.n} {stage.title}
              </span>
            </div>
            <BrowserFrame tone="dark" url={stage.url}>
              {stage.view === "raw" || stage.view === "clean" ? (
                <Sheet key={stageIndex} clean={stage.view === "clean"} />
              ) : stage.view === "board" ? (
                <AppShell key={stageIndex}>
                  <Board />
                </AppShell>
              ) : appStage ? (
                <AppShell>
                  <>
                    {requested ? (
                      <div
                        key={`req-${shown}`}
                        className="step-in flex items-center gap-3 rounded-lg border border-dashed border-ink-line bg-ink-2 px-3.5 py-2.5"
                      >
                        <span className="live-dot size-2 shrink-0 rounded-full bg-(--brand)" />
                        <p className="min-w-0 flex-1 truncate text-[13px] text-ink-fg">
                          <span className="mr-2 font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                            Change requested
                          </span>
                          {requested}
                        </p>
                        <span className="shrink-0 font-mono text-[10px] tracking-wider text-(--brand) uppercase">
                          Working on it…
                        </span>
                      </div>
                    ) : appStage.applied ? (
                      <div
                        key={`done-${stageIndex}`}
                        className="step-in flex items-center gap-3 rounded-lg bg-ink-2 px-3.5 py-2.5"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className="size-3.5 shrink-0 text-(--brand)"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            d="M3 8.5l3.2 3L13 4.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <p className="min-w-0 flex-1 truncate text-[13px] text-ink-fg">
                          <span className="mr-2 font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                            Change applied
                          </span>
                          {appStage.applied}
                        </p>
                        <span className="shrink-0 font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                          Live
                        </span>
                      </div>
                    ) : null}
                    <div key={`stats-${stageIndex}`} className="step-in grid grid-cols-3 gap-3">
                      {appStage.stats.map(([label, value, flag]) => (
                        <div key={label} className="rounded-lg bg-ink-2 px-3.5 py-3">
                          <p className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                            {label}
                          </p>
                          <p
                            className={cn(
                              "mt-1 text-xl font-medium tracking-tight",
                              flag === "late" ? "text-warn" : "text-ink-fg",
                            )}
                          >
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="grid min-h-[300px] grid-cols-1 gap-3 sm:grid-cols-[1fr_1.1fr] lg:min-h-[320px]">
                      <div className="rounded-lg bg-ink-2 p-4">
                        <p className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                          {appStage.listLabel}
                        </p>
                        <ul key={`list-${stageIndex}`} className="mt-3 space-y-2">
                          {appStage.list.map(([item, meta, flag]) => (
                            <li
                              key={item}
                              className={cn(
                                "step-in flex items-center justify-between gap-3 rounded-md bg-ink px-3 py-2.5 text-[13px] text-ink-fg",
                                flag === "new" && "ring-1 ring-(--brand)/60",
                                flag === "late" && "ring-1 ring-warn/60",
                              )}
                            >
                              <span>{item}</span>
                              <span
                                className={cn(
                                  "shrink-0 font-mono text-[10px] tracking-wider uppercase",
                                  flag === "late" ? "text-warn" : "text-ink-muted",
                                )}
                              >
                                {meta}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div
                        key={`card-${stageIndex}`}
                        className="step-in flex flex-col rounded-lg bg-brand p-5 text-ink"
                      >
                        <ul className="space-y-1.5 text-[13px]">
                          {appStage.points.map((pt) => (
                            <li key={pt} className="flex items-center gap-2">
                              <svg
                                viewBox="0 0 16 16"
                                className="size-3.5 shrink-0"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path
                                  d="M3 8.5l3.2 3L13 4.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              {pt}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-auto pt-8">
                          <p className="font-mono text-[10px] tracking-wider uppercase">
                            {appStage.tag}
                          </p>
                          <p className="mt-2 text-xl font-medium tracking-tight">
                            {appStage.cardTitle}
                          </p>
                          <p className="mt-1 text-[13px]">{appStage.cardBody}</p>
                        </div>
                      </div>
                    </div>
                  </>
                </AppShell>
              ) : null}
            </BrowserFrame>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground">
              Sample conversation and sample screens. Not a real client.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
