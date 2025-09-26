"use client";

import { useState } from "react";
import { CloudArrowUpIcon, DocumentArrowDownIcon } from "@heroicons/react/24/outline";
import { format } from "date-fns";
import { Card } from "../../components/Card";
import { Table } from "../../components/Table";
import { StatusChip } from "../../components/StatusChip";
import { mergeDocument, detectFields, type TemplateDocument } from "../../lib/merge-engine";
import { useLeases } from "../../hooks/useLeases";

const fieldDescriptions = [
  { key: "property_code", description: "Unique property identifier" },
  { key: "property_address", description: "Full property address" },
  { key: "landlord_name", description: "Landlord legal name" },
  { key: "landlord_address", description: "Landlord registered address" },
  { key: "tenant_name", description: "Tenant company/individual name" },
  { key: "tenant_address", description: "Tenant correspondence address" },
  { key: "rent", description: "Lease rent amount" },
  { key: "start_date", description: "Lease start date" },
  { key: "end_date", description: "Lease end date" }
] as const;

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<TemplateDocument[]>([]);
  const { leases } = useLeases();

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Templates</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
          Upload Word or PDF templates, detect merge fields, and generate executed agreements instantly.
        </p>
      </header>

      <Card
        title="Upload Templates"
        subtitle="Drag & drop Word/PDF files. Field detection is simulated via merge engine stubs."
      >
        <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-10 text-center text-slate-600 transition hover:border-primary hover:bg-primary/10 dark:border-primary/30 dark:bg-slate-900/40 dark:text-slate-300">
          <CloudArrowUpIcon className="h-10 w-10 text-primary" />
          <div>
            <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">Drop template here</p>
            <p className="text-sm text-slate-500 dark:text-slate-300">Supports .docx and .pdf</p>
          </div>
          <input
            type="file"
            accept=".docx,.pdf"
            className="hidden"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              const detected = await detectFields(file);
              setTemplates((prev) => [
                ...prev,
                {
                  id: `tmpl-${Date.now()}`,
                  name: file.name,
                  uploadedAt: new Date().toISOString(),
                  fields: detected
                }
              ]);
            }}
          />
        </label>
      </Card>

      <Card title="Available Merge Fields" subtitle="Use these tokens within your template">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fieldDescriptions.map((field) => (
            <li
              key={field.key}
              className="rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm dark:border-slate-700 dark:bg-slate-900/60"
            >
              <p className="font-semibold text-slate-800 dark:text-slate-100">{`{${field.key}}`}</p>
              <p className="mt-1 text-slate-500 dark:text-slate-300">{field.description}</p>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Template Library" subtitle="Uploaded templates ready for merge">
        <Table
          data={templates}
          columns={[
            {
              header: "Template",
              accessor: (template) => (
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-100">{template.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">
                    Uploaded {format(new Date(template.uploadedAt), "dd MMM yyyy, HH:mm")}
                  </p>
                </div>
              )
            },
            {
              header: "Fields",
              accessor: (template) => (
                <div className="flex flex-wrap gap-2">
                  {template.fields.map((field) => (
                    <StatusChip key={field} label={`{${field}}`} tone="info" />
                  ))}
                </div>
              )
            },
            {
              header: "Actions",
              accessor: (template) => (
                <button
                  type="button"
                  onClick={async () => {
                    const lease = leases[0];
                    if (!lease) return;
                    await mergeDocument(template, {
                      property_code: lease.propertyCode,
                      property_address: lease.property?.address ?? "",
                      landlord_name: lease.landlord?.name ?? "",
                      landlord_address: lease.landlord?.address ?? "",
                      tenant_name: lease.tenant?.name ?? "",
                      tenant_address: lease.tenant?.address ?? "",
                      rent: `£${lease.rent.toLocaleString()}`,
                      start_date: lease.startDate,
                      end_date: lease.endDate
                    });
                    alert(`Merge triggered for ${template.name}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
                >
                  <DocumentArrowDownIcon className="h-4 w-4" />
                  Merge Sample
                </button>
              )
            }
          ]}
          emptyState={<p className="text-sm text-slate-500">No templates yet. Upload above to get started.</p>}
        />
      </Card>
    </div>
  );
}
