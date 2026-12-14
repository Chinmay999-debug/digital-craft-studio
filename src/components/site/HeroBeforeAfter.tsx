import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Mode = "before" | "after";

const CHAT = [
  { who: "Unknown number", text: "Price for a website?", time: "9:12", unread: 3 },
  { who: "Rahul", text: "Sent the details yesterday, any update?", time: "Yest.", unread: 2 },
  { who: "Priya", text: "Are you open on Sunday?", time: "Mon", unread: 1 },
] as const;

const SHEET = [
  ["Rahul", "call back??", "—"],
  ["Priya", "quote sent?", "—"],
  ["Order 14", "pending", "?"],
] as const;

const PIPELINE = [
  { stage: "New", tone: "bg-brand", cards: ["Website enquiry", "Booking request"] },
  { stage: "Replied", tone: "bg-warn", cards: ["Quote follow-up"] },
  { stage: "Booked", tone: "bg-live", cards: ["Consultation"] },
] as const;

function BeforeView() {
  return (
    <div className="space-y-4 p-5">
      <div className="flex items-center justify-between">
        <span className="label-mono text-muted-foreground">WhatsApp · 6 unread</span>
        <span className="label-mono text-warn">Nobody owns this</span>
      </div>
      <ul className="space-y-2">
        {CHAT.map((c, i) => (
          <li
            key={c.who}
            className={cn(
              "flex items-center gap-3 rounded-lg border border-border bg-ivory px-3 py-2.5",
              i === 1 && "-rotate-[0.6deg]",
              i === 2 && "rotate-[0.5deg]",
            )}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ivory-3 text-[11px] font-medium text-muted-foreground">
              {c.who.charAt(0)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-medium">{c.who}</span>
              <span className="block truncate text-[12px] text-muted-foreground">{c.text}</span>
            </span>
            <span className="flex flex-col items-end gap-1">
              <span className="font-mono text-[10px] text-muted-foreground">{c.time}</span>
              <span className="grid size-4 place-items-center rounded-full bg-warn text-[10px] font-medium text-white">
                {c.unread}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <div className="overflow-hidden rounded-lg border border-border bg-ivory">
        <div className="grid grid-cols-3 border-b border-border bg-ivory-3 px-3 py-1.5 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
          <span>Name</span>
          <span>Note</span>
          <span>Status</span>
        </div>
        {SHEET.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-3 border-b border-border px-3 py-2 font-mono text-[11px] text-muted-foreground last:border-b-0"
          >
            {row.map((cell, i) => (
              <span key={i}>{cell}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function AfterView() {
  return (
    <div className="space-y-4 p-5">
      <div className="flex items-center justify-between">
        <span className="label-mono text-muted-foreground">Leads · one place</span>
        <span className="label-mono flex items-center gap-1.5 text-live">
          <span className="size-1.5 rounded-full bg-live" />
          Auto-reply on
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {PIPELINE.map((col) => (
          <div key={col.stage} className="rounded-lg border border-border bg-ivory-2 p-2.5">
            <div className="mb-2 flex items-center gap-1.5">
              <span className={cn("size-1.5 rounded-full", col.tone)} />
              <span className="text-[12px] font-medium">{col.stage}</span>
            </div>
            <div className="space-y-2">
              {col.cards.map((card) => (
                <div
                  key={card}
                  className="rounded-md border border-border bg-ivory px-2.5 py-2 text-[12px] leading-snug shadow-sm"
                >
                  {card}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <ul className="space-y-2">
        {[
          "New enquiry captured from your website",
          "Instant WhatsApp reply sent to the customer",
          "Follow-up reminder set for your team",
        ].map((line) => (
          <li
            key={line}
            className="flex items-center gap-2.5 rounded-lg border border-border bg-ivory px-3 py-2.5 text-[12.5px]"
          >
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-live/15 text-[10px] text-live">
              ✓
            </span>
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HeroBeforeAfter({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("before");
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setMode((m) => (m === "before" ? "after" : "before"));
    }, 4500);
    return () => window.clearInterval(id);
  }, [auto]);

  function choose(next: Mode) {
    setAuto(false);
    setMode(next);
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-ivory shadow-panel",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-ivory-2 px-4 py-3">
        <span className="label-mono text-muted-foreground">
          {mode === "before" ? "How it runs today" : "How it runs with Startup Setup"}
        </span>
        <div
          role="tablist"
          aria-label="Before and after"
          className="relative grid grid-cols-2 rounded-full border border-border bg-ivory p-0.5 text-[12px] font-medium"
        >
          <span
            aria-hidden
            className={cn(
              "absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-ink transition-transform duration-300 ease-out",
              mode === "after" && "translate-x-full",
            )}
          />
          {(["before", "after"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => choose(m)}
              className={cn(
                "relative z-10 rounded-full px-4 py-1.5 capitalize transition-colors duration-300",
                mode === m ? "text-ink-fg" : "text-muted-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {(["before", "after"] as const).map((m) => (
          <div
            key={m}
            inert={mode !== m}
            className={cn(
              "col-start-1 row-start-1 transition-all duration-500 ease-out motion-reduce:transition-none",
              mode === m
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0",
            )}
          >
            {m === "before" ? <BeforeView /> : <AfterView />}
          </div>
        ))}
      </div>
    </div>
  );
}
