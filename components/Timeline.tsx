import { differenceInCalendarDays, format, parseISO } from "date-fns";
import clsx from "classnames";
import type { Lease } from "../data/sample-data";

export type TimelineLease = Lease & {
  color?: string;
};

export type TimelineProps = {
  leases: TimelineLease[];
};

const getBarStyle = (lease: Lease, earliest: Date, totalRange: number) => {
  const start = parseISO(lease.startDate);
  const end = parseISO(lease.endDate);
  const offset = Math.max(differenceInCalendarDays(start, earliest), 0);
  const length = Math.max(differenceInCalendarDays(end, start), 1);

  return {
    left: `${(offset / totalRange) * 100}%`,
    width: `${(length / totalRange) * 100}%`
  };
};

const statusStyles: Record<string, string> = {
  Active: "bg-primary/80 text-white",
  Expiring: "bg-warning/80 text-white",
  Gap: "bg-warning/10 text-warning border border-dashed border-warning/60",
  Overlap: "bg-danger/80 text-white",
  Upcoming: "bg-info/70 text-white"
};

export const Timeline = ({ leases }: TimelineProps) => {
  if (leases.length === 0) {
    return <p className="text-sm text-slate-500">No leases scheduled for this property.</p>;
  }

  const sorted = [...leases].sort(
    (a, b) => parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime()
  );
  const firstStart = parseISO(sorted[0].startDate);
  const lastEnd = parseISO(sorted[sorted.length - 1].endDate);
  const totalDays = Math.max(differenceInCalendarDays(lastEnd, firstStart), 1);

  return (
    <div className="space-y-4">
      {sorted.map((lease) => {
        const style = getBarStyle(lease, firstStart, totalDays);
        const label = `${format(parseISO(lease.startDate), "dd MMM yyyy")} → ${format(
          parseISO(lease.endDate),
          "dd MMM yyyy"
        )}`;
        return (
          <div key={lease.id} className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-300">
              <span>{lease.id}</span>
              <span>{label}</span>
            </div>
            <div className="relative h-10 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
              <div
                className={clsx(
                  "absolute top-1/2 flex -translate-y-1/2 items-center justify-between rounded-xl px-3 py-1 text-xs font-semibold shadow-lg",
                  statusStyles[lease.status] ?? "bg-primary/70 text-white"
                )}
                style={style}
              >
                <span>{lease.status}</span>
                <span>£{lease.rent.toLocaleString()}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
