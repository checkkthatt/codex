import clsx from "classnames";
import type { ReactNode } from "react";

export type CardProps = {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export const Card = ({ title, subtitle, action, children, className }: CardProps) => {
  return (
    <section
      className={clsx(
        "card-shadow rounded-2xl border border-slate-200 bg-white/90 p-6 backdrop-blur-sm transition hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/80",
        className
      )}
    >
      {(title || action) && (
        <header className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>}
            {subtitle && <p className="text-sm text-slate-500 dark:text-slate-300">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">{children}</div>
    </section>
  );
};
