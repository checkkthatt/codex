"use client";

import { useMemo, useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Card } from "../../components/Card";
import { Table } from "../../components/Table";
import { StatusChip } from "../../components/StatusChip";
import { Modal } from "../../components/Modal";
import { FormInput, FormSection } from "../../components/Form";
import { useProperties } from "../../hooks/useProperties";

export default function PropertiesPage() {
  const { properties, createProperty } = useProperties();
  const [isOpen, setIsOpen] = useState(false);

  const groupedByType = useMemo(() => {
    return properties.reduce<Record<string, number>>((acc, property) => {
      acc[property.type] = (acc[property.type] ?? 0) + 1;
      return acc;
    }, {});
  }, [properties]);

  return (
    <div className="space-y-10">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Properties</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
            Centralise every building, flat and unit with unique property codes and documentation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary/90"
        >
          <PlusIcon className="h-4 w-4" />
          New Property
        </button>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(groupedByType).map(([type, count]) => (
          <Card key={type} title={type} subtitle="Units tracked" className="bg-gradient-to-br from-white to-slate-100 dark:from-slate-900 dark:to-slate-950">
            <p className="text-3xl font-semibold text-slate-900 dark:text-white">{count}</p>
          </Card>
        ))}
      </section>

      <Card title="Property Directory" subtitle="All units with codes, types and addresses">
        <Table
          data={properties}
          columns={[
            {
              header: "Code",
              accessor: (property) => (
                <span className="font-semibold text-slate-800 dark:text-slate-100">{property.code}</span>
              )
            },
            {
              header: "Address",
              accessor: (property) => (
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-200">{property.address}</p>
                  {property.notes && <p className="text-xs text-slate-400 dark:text-slate-400">{property.notes}</p>}
                </div>
              )
            },
            {
              header: "Type",
              accessor: (property) => <StatusChip label={property.type} tone="info" />
            }
          ]}
        />
      </Card>

      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Create Property"
        description="Capture core details for a new unit. This form is wired to the properties hook stub for now."
      >
        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            createProperty({
              id: `prop-${Date.now()}`,
              code: String(formData.get("code") ?? ""),
              address: String(formData.get("address") ?? ""),
              type: (formData.get("type") as any) ?? "Flat",
              notes: String(formData.get("notes") ?? "")
            } as any);
            setIsOpen(false);
          }}
        >
          <FormSection title="Identifiers">
            <FormInput label="Property Code" name="code" placeholder="P-010" />
            <FormInput label="Property Type" name="type" defaultValue="Flat">
              <select
                name="type"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                defaultValue="Flat"
              >
                <option value="Flat">Flat</option>
                <option value="HMO">HMO</option>
                <option value="Office">Office</option>
                <option value="Retail">Retail</option>
                <option value="Warehouse">Warehouse</option>
              </select>
            </FormInput>
          </FormSection>
          <FormSection title="Location Details">
            <FormInput label="Address" name="address" placeholder="123 Example Road, London" />
            <FormInput label="Notes" name="notes" placeholder="Parking available" />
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
              Save Property
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
