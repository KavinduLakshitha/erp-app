"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------- */
/*  Lightweight Sidebar primitive (SidebarProvider / Sidebar / Menu items) */
/* ---------------------------------------------------------------------- */

type SidebarContextValue = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  toggle: () => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within a SidebarProvider");
  return ctx;
}

export function SidebarProvider({ children, defaultCollapsed = false }: { children: React.ReactNode; defaultCollapsed?: boolean }) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const toggle = React.useCallback(() => setCollapsed((c) => !c), []);

  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed, toggle, mobileOpen, setMobileOpen }}>
      <div className="flex min-h-screen w-full bg-background">{children}</div>
    </SidebarContext.Provider>
  );
}

export function Sidebar({ children, className }: { children: React.ReactNode; className?: string }) {
  const { collapsed, mobileOpen, setMobileOpen } = useSidebar();
  return (
    <>
      {/* mobile scrim */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm md:hidden" onClick={() => setMobileOpen(false)} />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200 ease-in-out md:sticky md:top-0 md:h-screen",
          collapsed ? "w-[72px]" : "w-[260px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          className
        )}
      >
        {children}
      </aside>
    </>
  );
}

export function SidebarHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex h-16 shrink-0 items-center border-b border-sidebar-border px-4", className)}>{children}</div>;
}

export function SidebarFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mt-auto shrink-0 border-t border-sidebar-border p-3", className)}>{children}</div>;
}

export function SidebarContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex-1 overflow-y-auto scrollbar-thin px-2 py-3", className)}>{children}</div>;
}

export function SidebarGroup({ children, label }: { children: React.ReactNode; label?: string }) {
  const { collapsed } = useSidebar();
  return (
    <div className="mb-4">
      {label && !collapsed && (
        <div className="px-2.5 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40">{label}</div>
      )}
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

export function SidebarMenuButton({
  icon: Icon,
  label,
  active,
  badge,
  onClick,
  href,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  badge?: string | number;
  onClick?: () => void;
  href?: string;
}) {
  const { collapsed } = useSidebar();
  const Comp: any = href ? "a" : "button";
  return (
    <Comp
      href={href}
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={cn(
        "group relative flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-sidebar-accent/15 text-sidebar-accent"
          : "text-sidebar-foreground/70 hover:bg-sidebar-border/50 hover:text-sidebar-foreground"
      )}
    >
      {active && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-sidebar-accent" />}
      <Icon className={cn("h-[18px] w-[18px] shrink-0", active && "text-sidebar-accent")} />
      {!collapsed && <span className="truncate">{label}</span>}
      {!collapsed && badge !== undefined && (
        <span className="ml-auto rounded-full bg-sidebar-accent/20 px-1.5 py-0.5 text-[10px] font-semibold text-sidebar-accent">
          {badge}
        </span>
      )}
    </Comp>
  );
}

export function SidebarTrigger({ className }: { className?: string }) {
  const { toggle, setMobileOpen } = useSidebar();
  return (
    <button
      onClick={() => {
        toggle();
        setMobileOpen(false);
      }}
      className={cn("hidden h-8 w-8 items-center justify-center rounded-md border border-border hover:bg-accent md:inline-flex", className)}
      aria-label="Toggle sidebar"
    >
      <PanelIcon />
    </button>
  );
}

export function SidebarMobileTrigger({ className }: { className?: string }) {
  const { setMobileOpen } = useSidebar();
  return (
    <button
      onClick={() => setMobileOpen(true)}
      className={cn("inline-flex h-8 w-8 items-center justify-center rounded-md border border-border hover:bg-accent md:hidden", className)}
      aria-label="Open menu"
    >
      <MenuIcon />
    </button>
  );
}

function PanelIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}
