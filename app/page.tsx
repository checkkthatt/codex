"use client";

import { format, parseISO } from "date-fns";
import { KpiCard } from "../components/KpiCard";
import { Card } from "../components/Card";
import { Table } from "../components/Table";
import { StatusChip } from "../components/StatusChip";
import { useLeases } from "../hooks/useLeases";
import { useReminders } from "../hooks/useReminders";

export default function DashboardPage() {
  const { leases, metrics } = useLeases();
  const { reminders } = useReminders();

  const expiringSoon = leases
    .filter((lease) => lease.status === "Expiring")
    .slice(0, 5);

  const arrears = leases.filter((lease) =>
    lease.paymentSummary?.some((payment) => payment.status === "Overdue")
  );

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
          Monitor lease activity, stay ahead of gaps and overlaps, and keep tenants and landlords informed.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active Leases" value={metrics.total} trend="Portfolio" />
        <KpiCard label="Expiring Soon" value={metrics.expiring} variant="warning" trend="30 days" />
        <KpiCard label="Gaps Detected" value={metrics.gaps} variant="info" trend="Action" />
        <KpiCard label="Overlaps" value={metrics.overlaps} variant="danger" trend="Resolve" />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card
          title="Upcoming Expiries"
          subtitle="Focus on renewals and negotiation windows"
          className="lg:col-span-2"
          action={<button className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white">View All</button>}
        >
          <Table
            data={expiringSoon}
            columns={[
              {
                header: "Lease",
                accessor: (lease) => (
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-100">{lease.id}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-300">{lease.property?.address}</p>
                  </div>
                )
              },
              {
                header: "Parties",
                accessor: (lease) => (
                  <div className="text-xs text-slate-500 dark:text-slate-300">
                    <p>L: {lease.landlord?.name}</p>
                    <p>T: {lease.tenant?.name}</p>
                  </div>
                )
              },
              {
                header: "End Date",
                accessor: (lease) => (
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {format(parseISO(lease.endDate), "dd MMM yyyy")}
                  </span>
                )
              },
              {
                header: "Status",
                accessor: (lease) => <StatusChip label={lease.status} tone="warning" />
              }
            ]}
            emptyState={<p className="text-sm">No expiries within the next 30 days.</p>}
          />
        </Card>

        <Card
          title="Reminder Queue"
          subtitle="Automated alerts for lease lifecycle"
        >
          <ul className="space-y-4">
            {reminders.slice(0, 6).map((reminder) => (
              <li key={reminder.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-sm dark:border-slate-700 dark:bg-slate-900/40">
                <div>
                  <p className="font-medium text-slate-700 dark:text-slate-100">{reminder.type}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{reminder.description}</p>
                </div>
                <div className="text-right text-xs text-slate-500 dark:text-slate-300">
                  <p>{format(parseISO(reminder.dueDate), "dd MMM yyyy")}</p>
                  <p className="mt-1">
                    <StatusChip
                      label={reminder.status}
                      tone={reminder.status === "Sent" ? "success" : "info"}
                    />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Rent Arrears" subtitle="Monitor overdue payments and follow-up actions">
        <Table
          data={arrears}
          columns={[
            {
              header: "Lease",
              accessor: (lease) => (
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-100">{lease.id}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{lease.property?.code}</p>
                </div>
              )
            },
            {
              header: "Tenant",
              accessor: (lease) => (
                <span className="text-sm text-slate-600 dark:text-slate-200">{lease.tenant?.name}</span>
              )
            },
            {
              header: "Due",
              accessor: (lease) => (
                <div className="text-right text-sm text-danger">
                  £
                  {lease.paymentSummary
                    ?.filter((payment) => payment.status === "Overdue")
                    .reduce((sum, payment) => sum + payment.amount, 0)
                    .toLocaleString()}
                </div>
              ),
              className: "text-right"
            },
            {
              header: "Status",
              accessor: () => <StatusChip label="Overdue" tone="danger" />,
              className: "text-right"
            }
          ]}
          emptyState={<p className="text-sm">All rent payments are up to date.</p>}
        />
      </Card>
    </div>
  );
}
