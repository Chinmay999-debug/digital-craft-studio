import { cn } from "@/lib/utils";
import { STATUS_LABEL, type ToothStatus } from "./toothStatus";

// FDI notation, drawn as a clinician sees the mouth: upper arch over lower arch.
const UPPER = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28] as const;
const LOWER = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38] as const;

const STATUS_STYLE: Record<ToothStatus, string> = {
  healthy: "border-ink-line bg-ink-3 text-ink-muted",
  filling: "border-transparent bg-brand text-ink",
  caries: "border-warn/60 bg-warn/20 text-(--warn)",
  crown: "border-live/60 bg-live/15 text-(--live)",
  missing: "border-dashed border-ink-line bg-transparent text-ink-muted/50",
};

function Row({
  teeth,
  statuses,
  selected,
}: {
  teeth: readonly number[];
  statuses: Partial<Record<number, ToothStatus>>;
  selected: number | null;
}) {
  return (
    <div className="grid grid-cols-8 gap-1 sm:grid-cols-16">
      {teeth.map((n) => {
        const status = statuses[n] ?? "healthy";
        return (
          <div
            key={n}
            className={cn(
              "grid aspect-square place-items-center rounded-[5px] border font-mono text-[11px] transition-colors duration-500 sm:aspect-[3/4] sm:text-[10px]",
              STATUS_STYLE[status],
              selected === n && "ring-2 ring-(--brand) ring-offset-1 ring-offset-ink-2",
            )}
          >
            {n}
          </div>
        );
      })}
    </div>
  );
}

export function ToothChart({
  statuses,
  selected,
}: {
  statuses: Partial<Record<number, ToothStatus>>;
  selected: number | null;
}) {
  return (
    <div
      role="img"
      aria-label="Illustrative 32-tooth dental chart in FDI notation"
      className="space-y-1.5"
    >
      <Row teeth={UPPER} statuses={statuses} selected={selected} />
      <div className="h-px bg-ink-line" />
      <Row teeth={LOWER} statuses={statuses} selected={selected} />
    </div>
  );
}

export function ChartLegend() {
  const items: ToothStatus[] = ["healthy", "filling", "caries", "crown", "missing"];
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
      {items.map((s) => (
        <li
          key={s}
          className="flex items-center gap-1.5 font-mono text-[10px] text-ink-muted uppercase"
        >
          <span className={cn("size-2.5 rounded-[3px] border", STATUS_STYLE[s])} />
          {STATUS_LABEL[s]}
        </li>
      ))}
    </ul>
  );
}
