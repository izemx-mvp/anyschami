import { hoursRows, site, type DayKey } from "@/config/site";
import { useOpenStatus } from "@/hooks/use-open-status";
import { cn } from "@/lib/utils";

interface HoursTableProps {
  tone?: "default" | "dark";
  className?: string;
  /** Show a visual 8h–20h bar for each row. */
  withBar?: boolean;
}

const START = 8 * 60;
const END = 20 * 60;
const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

export function HoursTable({ tone = "default", className, withBar = false }: HoursTableProps) {
  const status = useOpenStatus();
  const rows = hoursRows();
  const dark = tone === "dark";

  return (
    <ul className={cn("flex flex-col", className)} aria-label="Horaires d'ouverture du cabinet">
      {rows.map((row) => {
        const isToday = status !== null && row.days.includes(status.today);
        const ranges = site.hours[row.days[0] as DayKey];
        const closed = ranges.length === 0;
        return (
          <li
            key={row.label}
            className={cn(
              "relative rounded-2xl px-4 py-3.5 transition-colors",
              isToday && (dark ? "bg-white/10" : "bg-mint/55"),
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <span
                className={cn(
                  "inline-flex items-center gap-2 text-[0.95rem] font-bold",
                  dark ? "text-white" : "text-foreground",
                )}
              >
                {row.label}
                {isToday ? (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[0.65rem] font-extrabold tracking-wider uppercase",
                      dark ? "bg-mint text-primary" : "bg-primary text-white",
                    )}
                  >
                    Aujourd'hui
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  "text-sm tabular-nums",
                  dark ? "text-white/80" : "text-muted-foreground",
                  closed && "italic",
                )}
              >
                {row.value}
              </span>
            </div>
            {withBar ? (
              <div
                aria-hidden="true"
                className={cn(
                  "relative mt-3 h-2 overflow-hidden rounded-full",
                  dark ? "bg-white/10" : "bg-primary/8",
                )}
              >
                {ranges.map((r) => {
                  const left = ((toMin(r.open) - START) / (END - START)) * 100;
                  const width = ((toMin(r.close) - toMin(r.open)) / (END - START)) * 100;
                  return (
                    <span
                      key={r.open}
                      className={cn(
                        "absolute inset-y-0 rounded-full",
                        isToday ? "bg-pulse" : dark ? "bg-white/40" : "bg-primary/45",
                      )}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    />
                  );
                })}
              </div>
            ) : null}
          </li>
        );
      })}
      {withBar ? (
        <li
          aria-hidden="true"
          className={cn(
            "flex justify-between px-4 pt-2 text-[0.7rem] font-semibold tabular-nums",
            dark ? "text-white/50" : "text-muted-foreground/70",
          )}
        >
          <span>8h</span>
          <span>12h</span>
          <span>16h</span>
          <span>20h</span>
        </li>
      ) : null}
    </ul>
  );
}
