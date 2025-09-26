# Lease Manager

Modern lease management dashboard built with Next.js 13 and Tailwind CSS. The scaffold includes sample data, reusable UI components, and placeholder hooks for CRUD operations, gap/overlap detection, rent tracking, reminders, and document template merging.

## Getting Started

```bash
npm install
npm run dev
```

The hooks currently operate on in-memory sample data for demonstration. Replace them with real API integrations in `/hooks` when ready.

## Project Structure

- `app/` – App Router pages for Dashboard, Properties, Leases, Timeline, Parties, and Templates.
- `components/` – Reusable UI primitives (cards, tables, chips, forms, modals, timeline).
- `hooks/` – Data hooks seeded with sample content and stubbed mutations.
- `data/` – Sample properties, parties, leases, and rent payments.
- `lib/merge-engine.ts` – Placeholder merge field detection and document generation helpers.

Color palette follows the primary blue, slate neutrals, success green, warning amber, danger red, and info sky blue accents specified in the brief. Dark mode is available via the theme toggle in the navigation bar.
