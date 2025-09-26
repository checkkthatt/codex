"use client";

import { useMemo, useState } from "react";
import { Card } from "../../components/Card";
import { Timeline } from "../../components/Timeline";
import { StatusChip } from "../../components/StatusChip";
import { useLeases } from "../../hooks/useLeases";
import { useProperties } from "../../hooks/useProperties";

export default function TimelinePage() {
  const { leases } = useLeases();
  const { properties } = useProperties();
  const [selectedCode, setSelectedCode] = useState<string | "all">("all");

  const grouped = useMemo(() => {
    return leases.reduce<Record<string, typeof leases>>((acc, lease) => {
      acc[lease.propertyCode] = [...(acc[lease.propertyCode] ?? []), lease];
      return acc;
    }, {});
  }, [leases]);

  const filteredEntries = useMemo(() => {
    if (selectedCode === "all") {
      return Object.entries(grouped);
    }
    return selectedCode in grouped ? [[selectedCode, grouped[selectedCode]]] : [];
  }, [grouped, selectedCode]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Property Timeline</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
            Visualise lease coverage, identify amber gaps and resolve overlap conflicts quickly.
          </p>
        </div>
        <select
          value={selectedCode}
          onChange={(event) => setSelectedCode(event.target.value as typeof selectedCode)}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="all">All properties</option>
          {properties.map((property) => (
            <option key={property.code} value={property.code}>
              {property.code} — {property.address}
            </option>
          ))}
        </select>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredEntries.map(([code, propertyLeases]) => (
          <Card
            key={code}
            title={`Timeline — ${code}`}
            subtitle={`${propertyLeases.length} leases`}
            action={
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300">
                <StatusChip label="Gap" tone="warning" />
                <StatusChip label="Overlap" tone="danger" />
                <StatusChip label="Active" tone="default" />
              </div>
            }
          >
            <Timeline leases={propertyLeases} />
          </Card>
        ))}
      </div>
    </div>
  );
}
