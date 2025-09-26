"use client";

import { useMemo, useState } from "react";
import { format, parseISO } from "date-fns";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Card } from "../../components/Card";
import { Table } from "../../components/Table";
import { StatusChip } from "../../components/StatusChip";
import { Modal } from "../../components/Modal";
import { FormInput, FormSection } from "../../components/Form";
import { useLeases } from "../../hooks/useLeases";
import { useProperties } from "../../hooks/useProperties";
import { useParties } from "../../hooks/useParties";

const statusToneMap: Record<string, "default" | "warning" | "danger" | "success" | "info"> = {
  Active: "default",
  Gap: "info",
  Overlap: "danger",
  Expiring: "warning",
  Upcoming: "info"
};

export default function LeasesPage() {
  const { leases, createLease } = useLeases();
  const { propertyCodes } = useProperties();
  const { parties } = useParties();
  const [isOpen, setIsOpen] = useState(false);

  const counts = useMemo(() => {
    return leases.reduce(
      (acc, lease) => {
        acc[lease.status] = (acc[lease.status] ?? 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  }, [leases]);

  const landlords = parties.filter((party) => party.type === "Landlord");
  const tenants = parties.filter((party) => party.type === "Tenant");

  return (
    <div className="space-y-10">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Leases</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
            Track every agreement with automatic detection of gaps and overlaps.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary/90"
        >
          <PlusIcon className="h-4 w-4" />
          New Lease
        </button>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(counts).map(([status, value]) => (
          <Card key={status} title={status} subtitle="Current leases">
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
              <StatusChip label={status} tone={statusToneMap[status] ?? "default"} />
            </div>
          </Card>
        ))}
      </section>

      <Card title="Lease Portfolio" subtitle="Active, upcoming and historical agreements">
        <Table
          data={leases}
          columns={[
            {
              header: "Lease ID",
              accessor: (lease) => (
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{lease.id}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{lease.property?.code}</p>
                </div>
              )
            },
            {
              header: "Landlord",
              accessor: (lease) => <span className="text-sm text-slate-600 dark:text-slate-200">{lease.landlord?.name}</span>
            },
            {
              header: "Tenant",
              accessor: (lease) => <span className="text-sm text-slate-600 dark:text-slate-200">{lease.tenant?.name}</span>
            },
            {
              header: "Term",
              accessor: (lease) => (
                <div className="text-sm text-slate-600 dark:text-slate-200">
                  <p>{format(parseISO(lease.startDate), "dd MMM yyyy")}</p>
                  <p>{format(parseISO(lease.endDate), "dd MMM yyyy")}</p>
                </div>
              )
            },
            {
              header: "Rent",
              accessor: (lease) => (
                <div className="text-right text-sm font-medium text-slate-700 dark:text-slate-100">
                  £{lease.rent.toLocaleString()} / {lease.rentFrequency}
                </div>
              ),
              className: "text-right"
            },
            {
              header: "Status",
              accessor: (lease) => <StatusChip label={lease.status} tone={statusToneMap[lease.status] ?? "default"} />,
              className: "text-right"
            }
          ]}
        />
      </Card>

      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Create Lease"
        description="Capture key details. Saving will push to the leases hook and run conflict detection stubs."
      >
        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            createLease({
              id: String(formData.get("leaseId") ?? ""),
              propertyCode: String(formData.get("propertyCode") ?? ""),
              landlordId: String(formData.get("landlordId") ?? ""),
              tenantId: String(formData.get("tenantId") ?? ""),
              startDate: String(formData.get("startDate") ?? new Date().toISOString()),
              endDate: String(formData.get("endDate") ?? new Date().toISOString()),
              rent: Number(formData.get("rent") ?? 0),
              rentFrequency: (formData.get("rentFrequency") as any) ?? "Monthly",
              status: "Active"
            } as any);
            setIsOpen(false);
          }}
        >
          <FormSection title="Lease Summary">
            <FormInput label="Lease ID" name="leaseId" placeholder="LEASE-1006" />
            <FormInput label="Property" name="propertyCode">
              <select
                name="propertyCode"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {propertyCodes.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </FormInput>
            <FormInput label="Landlord" name="landlordId">
              <select
                name="landlordId"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {landlords.map((party) => (
                  <option key={party.id} value={party.id}>
                    {party.name}
                  </option>
                ))}
              </select>
            </FormInput>
            <FormInput label="Tenant" name="tenantId">
              <select
                name="tenantId"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {tenants.map((party) => (
                  <option key={party.id} value={party.id}>
                    {party.name}
                  </option>
                ))}
              </select>
            </FormInput>
          </FormSection>
          <FormSection title="Dates & Rent">
            <FormInput label="Start Date" name="startDate" type="date" />
            <FormInput label="End Date" name="endDate" type="date" />
            <FormInput label="Rent" name="rent" type="number" placeholder="3500" />
            <FormInput label="Frequency" name="rentFrequency" defaultValue="Monthly">
              <select
                name="rentFrequency"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </FormInput>
          </FormSection>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90"
            >
              Save Lease
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
