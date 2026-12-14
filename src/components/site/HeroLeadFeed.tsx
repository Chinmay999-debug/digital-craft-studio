import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Lead = { name: string; source: string; message: string };
type FeedItem = { id: number; lead: Lead; stage: 0 | 1 | 2 };

const LEADS: readonly Lead[] = [
  { name: "Aarav S.", source: "Website form", message: "Need a site for my clinic" },
  { name: "Meera K.", source: "WhatsApp", message: "Can I book a slot for Saturday?" },
  { name: "Rohan T.", source: "Google profile", message: "Do you build billing software?" },
  { name: "Sana P.", source: "WhatsApp", message: "Price for an online store?" },
  { name: "Vikram D.", source: "Website form", message: "Want to automate my follow-ups" },
];

const STAGES = [
  { label: "Enquiry received", tone: "text-brand", dot: "bg-brand" },
  { label: "Auto-reply sent on WhatsApp", tone: "text-warn", dot: "bg-warn" },
  { label: "Added to CRM · follow-up set", tone: "text-live", dot: "bg-live" },
] as const;

const MAX_ITEMS = 4;
const NEW_EVERY_MS = 3400;

function initials(name: string) {
  return name.charAt(0);
}

export function HeroLeadFeed({ className }: { className?: string }) {
  const [items, setItems] = useState<FeedItem[]>([]);
  const counter = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    const setStage = (id: number, stage: 1 | 2) =>
      setItems((list) => list.map((it) => (it.id === id ? { ...it, stage } : it)));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setItems(LEADS.slice(0, MAX_ITEMS).map((lead, i) => ({ id: i, lead, stage: 2 as const })));
      return;
    }

    const push = () => {
      const id = counter.current++;
      const lead = LEADS[id % LEADS.length];
      if (!lead) return;
      setItems((list) => [{ id, lead, stage: 0 as const }, ...list].slice(0, MAX_ITEMS));
      later(() => setStage(id, 1), 1100);
      later(() => setStage(id, 2), 2300);
    };

    push();
    const interval = window.setInterval(push, NEW_EVERY_MS);
    return () => {
      window.clearInterval(interval);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, []);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-ivory shadow-panel",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-ivory-2 px-4 py-3">
        <span className="label-mono text-muted-foreground">Incoming enquiries</span>
        <span className="label-mono flex items-center gap-1.5 text-live">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-1.5 rounded-full bg-live" />
          </span>
          Live
        </span>
      </div>

      <ul className="min-h-[392px] space-y-2.5 p-4" aria-live="polite">
        {items.map(({ id, lead, stage }) => {
          const current = STAGES[stage];
          return (
            <li
              key={id}
              className="animate-in fade-in slide-in-from-top-3 rounded-lg border border-border bg-ivory p-3 duration-500"
            >
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ivory-3 text-[13px] font-medium">
                  {initials(lead.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium">{lead.name}</span>
                    <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
                      {lead.source}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12.5px] text-muted-foreground">
                    “{lead.message}”
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-border pt-2.5">
                <div className="flex items-center gap-1" aria-hidden>
                  {STAGES.map((s, i) => (
                    <span
                      key={s.label}
                      className={cn(
                        "h-1 w-6 rounded-full transition-colors duration-500",
                        i <= stage ? s.dot : "bg-border",
                      )}
                    />
                  ))}
                </div>
                <span
                  key={stage}
                  className={cn(
                    "animate-in fade-in text-[11.5px] font-medium duration-300",
                    current.tone,
                  )}
                >
                  {current.label}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
