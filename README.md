# OrbitPoint ERP — Resellable Frontend Template

A fully mocked, front-end-only ERP demo built with **Next.js 14 (App Router)**, **React**, **Tailwind CSS**, and **shadcn/ui**. No backend required — every module runs on in-memory mock data and React state.

## Design language: "Ledger & Brass"

- **Palette** — deep ink-navy surfaces (`hsl(222 47% 7%)`) with a single warm brass/amber accent (`hsl(34 95% 55%)`), cyan reserved strictly for informational states, plus standard semantic success/warning/destructive colors for data.
- **Type** — Space Grotesk (display/headers), Inter (UI/body), IBM Plex Mono (all numeric/ledger figures — see the `.font-figures` utility and `font-mono tabular-nums`).
- **Signature element** — the `.ledger-grid` faint graph-paper background behind every page header, echoing a physical ledger book, paired with `.glass-panel` cards (translucent, blurred, hairline border) for a premium command-center feel.
- Fully supports light/dark via the `.dark` class on `<html>` (dark is the default in `app/layout.tsx`).

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — it redirects to `/dashboard`.

## File structure

```
app/
  layout.tsx                     Root layout, fonts, metadata
  globals.css                    Design tokens, ledger-grid & glass-panel utilities
  page.tsx                       Redirects "/" -> "/dashboard"
  (app)/
    layout.tsx                   SidebarProvider + AppSidebar wrapper (shared shell)
    dashboard/page.tsx           Metric cards, revenue trend, recent calls/assignments
    customer/page.tsx            Regular/Corporate tabs, merit config, feedback, quick stats
    customer-relationships/page.tsx   Call logging, reminders, edit/close dialogs (CRM)
    human-resources/page.tsx     6-tab HR suite: data, attendance, performance, salary,
                                  service records, customer assignments
    assignments/page.tsx         Filterable table, create/details dialogs
    sales/page.tsx                Journal entry, ledger view, payment reminders, reports
    inventory/page.tsx           Stock table, transactions, add item/record txn dialogs
    reports/page.tsx             Dense statistical grid across all modules
components/
  layout/
    app-sidebar.tsx              Collapsible nav with all module links
    page-shell.tsx                Topbar (search, notifications) + page header wrapper
  modules/
    stat-card.tsx                 Reusable metric card w/ delta indicator
  ui/                             shadcn/ui primitives (button, card, tabs, dialog, table,
                                   badge, input, label, select, separator, avatar, progress,
                                   textarea, dropdown-menu, sidebar)
lib/
  mock-data.ts                    All mock arrays + TypeScript types for every module
  utils.ts                        cn(), currency(), initials() helpers
```

## Notes for resale / customization

- Swap `lib/mock-data.ts` for real API calls — every page consumes typed arrays from this single file, so wiring a backend means replacing the import source, not the UI.
- All tables include working client-side sort and/or filter (see `human-resources`, `sales`, and `assignments` pages for patterns to copy).
- Sidebar nav items live in `components/layout/app-sidebar.tsx` — add a route there and drop a matching folder in `app/(app)/` to extend the template.
- Tailwind tokens (colors, radius, shadows) are centralized in `app/globals.css` — retheme the whole app by editing the CSS variables, no component edits needed.
