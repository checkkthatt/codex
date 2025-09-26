import clsx from "classnames";
import type { ReactNode } from "react";

export type Column<T> = {
  header: string;
  accessor: (item: T) => ReactNode;
  className?: string;
};

export type TableProps<T> = {
  data: T[];
  columns: Column<T>[];
  emptyState?: ReactNode;
};

export const Table = <T,>({ data, columns, emptyState }: TableProps<T>) => {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-300">
        {emptyState || "No records yet"}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
        <thead className="bg-slate-50/80 dark:bg-slate-900/60">
          <tr>
            {columns.map((column) => (
              <th
                key={column.header}
                scope="col"
                className={clsx(
                  "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300",
                  column.className
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white/70 dark:divide-slate-800 dark:bg-slate-900/60">
          {data.map((item, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/60">
              {columns.map((column) => (
                <td key={column.header} className={clsx("px-4 py-3 text-sm text-slate-600 dark:text-slate-200", column.className)}>
                  {column.accessor(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
