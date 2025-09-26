import clsx from "classnames";

export type ChipTone = "default" | "success" | "warning" | "danger" | "info";

const toneClasses: Record<ChipTone, string> = {
  default: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-danger/10 text-danger",
  info: "bg-info/10 text-info"
};

export type StatusChipProps = {
  label: string;
  tone?: ChipTone;
};

export const StatusChip = ({ label, tone = "default" }: StatusChipProps) => {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        toneClasses[tone]
      )}
    >
      {label}
    </span>
  );
};
