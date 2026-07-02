"use client";
import * as React from "react";
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SidebarTrigger, SidebarMobileTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function PageShell({
  title,
  description,
  eyebrow,
  actions,
  headerMeta,
  showGrid = false,
  children,
}: {
  title: string;
  description?: string;
  /** Small monospaced module label rendered above the h1 */
  eyebrow?: string;
  actions?: React.ReactNode;
  /** Optional contextual content for the right side of the sticky header */
  headerMeta?: React.ReactNode;
  /** Enable the ledger-grid background motif (opt-in; appropriate for financial modules) */
  showGrid?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      {/* Sticky topbar - this is the ONE surface that earns glass treatment */}
      <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border glass-panel px-4 md:px-6">
        <SidebarMobileTrigger />
        <SidebarTrigger />
        <div className="hidden flex-1 items-center gap-2 md:flex">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search customers, assignments, invoices…" className="pl-8" />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3">
          {headerMeta}
          <ThemeToggle />
          <button className="relative flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-accent">
            <Bell className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground">
              3
            </span>
          </button>
        </div>
      </header>

      <div className={cn("flex-1", showGrid && "ledger-grid")}>
        <div className="mx-auto w-full max-w-[1600px] px-4 py-6 md:px-6 md:py-8">
          {/* Page header - stronger typographic cliff between title and body */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              {eyebrow && (
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/50">
                  {eyebrow}
                </p>
              )}
              <h1 className="text-[2rem] font-bold leading-[1.1] tracking-[-0.025em] md:text-[2.5rem]">
                {title}
              </h1>
              {description && (
                <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
              )}
            </div>
            {actions && (
              <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
