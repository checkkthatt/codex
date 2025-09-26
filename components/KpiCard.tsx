import clsx from "classnames";

export type KpiVariant = "primary" | "success" | "warning" | "danger" | "info";

const variantClasses: Record<KpiVariant, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-danger/10 text-danger",
  info: "bg-info/10 text-info"
};

export type KpiCardProps = {
  label: string;
  value: string | number;
  variant?: KpiVariant;
  trend?: string;
};

export const KpiCard = ({ label, value, variant = "primary", trend }: KpiCardProps) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70">
      <p className="text-sm font-medium uppercase tracking-wide text-slate-500 dark:text-slate-300">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <p className="text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
        {trend && <span className={clsx("rounded-full px-3 py-1 text-xs font-semibold", variantClasses[variant])}>{trend}</span>}
      </div>
    </div>
  );
};
