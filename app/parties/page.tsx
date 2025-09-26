"use client";

import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Card } from "../../components/Card";
import { Table } from "../../components/Table";
import { Modal } from "../../components/Modal";
import { FormInput, FormSection } from "../../components/Form";
import { StatusChip } from "../../components/StatusChip";
import { useParties } from "../../hooks/useParties";

export default function PartiesPage() {
  const { parties, grouped, createParty } = useParties();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-10">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Parties</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
            Maintain a directory of every landlord and tenant with their contact points.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary/90"
        >
          <PlusIcon className="h-4 w-4" />
          Add Party
        </button>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Landlords" subtitle={`${grouped.landlords.length} companies/individuals`}>
          <Table
            data={grouped.landlords}
            columns={[
              {
                header: "Name",
                accessor: (party) => (
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-100">{party.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-300">{party.address}</p>
                  </div>
                )
              },
              {
                header: "Contact",
                accessor: (party) => (
                  <div className="text-xs text-slate-500 dark:text-slate-300">
                    <p>{party.contactEmail}</p>
                    {party.contactPhone && <p>{party.contactPhone}</p>}
                  </div>
                )
              }
            ]}
          />
        </Card>

        <Card title="Tenants" subtitle={`${grouped.tenants.length} active occupants`}>
          <Table
            data={grouped.tenants}
            columns={[
              {
                header: "Name",
                accessor: (party) => (
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-100">{party.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-300">{party.address}</p>
                  </div>
                )
              },
              {
                header: "Contact",
                accessor: (party) => (
                  <div className="text-xs text-slate-500 dark:text-slate-300">
                    <p>{party.contactEmail}</p>
                    {party.contactPhone && <p>{party.contactPhone}</p>}
                  </div>
                )
              }
            ]}
          />
        </Card>
      </section>

      <Card title="Directory" subtitle="Full list of landlords and tenants">
        <Table
          data={parties}
          columns={[
            {
              header: "Name",
              accessor: (party) => (
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-100">{party.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{party.address}</p>
                </div>
              )
            },
            {
              header: "Type",
              accessor: (party) => <StatusChip label={party.type} tone={party.type === "Landlord" ? "success" : "info"} />
            },
            {
              header: "Email",
              accessor: (party) => <span className="text-sm text-slate-600 dark:text-slate-200">{party.contactEmail}</span>
            },
            {
              header: "Phone",
              accessor: (party) => <span className="text-sm text-slate-600 dark:text-slate-200">{party.contactPhone ?? "–"}</span>
            }
          ]}
        />
      </Card>

      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add Party"
        description="Store party information. Submission calls the parties hook placeholder."
      >
        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            createParty({
              id: `party-${Date.now()}`,
              name: String(formData.get("name") ?? ""),
              address: String(formData.get("address") ?? ""),
              type: (formData.get("type") as any) ?? "Landlord",
              contactEmail: String(formData.get("email") ?? ""),
              contactPhone: String(formData.get("phone") ?? "")
            } as any);
            setIsOpen(false);
          }}
        >
          <FormSection title="Profile">
            <FormInput label="Name" name="name" placeholder="Acme Holdings" />
            <FormInput label="Type" name="type" defaultValue="Landlord">
              <select
                name="type"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                defaultValue="Landlord"
              >
                <option value="Landlord">Landlord</option>
                <option value="Tenant">Tenant</option>
              </select>
            </FormInput>
            <FormInput label="Email" name="email" type="email" placeholder="contact@example.com" />
            <FormInput label="Phone" name="phone" placeholder="+44 20 1234 5678" />
          </FormSection>
          <FormSection title="Address">
            <FormInput label="Address" name="address" placeholder="100 Market Street, London" />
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
              Save Party
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
