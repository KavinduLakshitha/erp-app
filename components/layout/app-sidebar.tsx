"use client";
import * as React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Contact,
  UserSquare2,
  ClipboardList,
  Receipt,
  Boxes,
  BarChart3,
  Compass,
  Settings,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const primaryNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customer", label: "Customer Management", icon: Users },
  { href: "/customer-relationships", label: "Relationships (CRM)", icon: Contact },
  { href: "/human-resources", label: "Human Resources", icon: UserSquare2 },
  { href: "/assignments", label: "Assignments", icon: ClipboardList, badge: 5 },
  { href: "/sales", label: "Sales & Expenses", icon: Receipt },
  { href: "/inventory", label: "Inventory", icon: Boxes },
  { href: "/reports", label: "Reports", icon: BarChart3 },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { collapsed } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Compass className="h-4.5 w-4.5" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold leading-tight">OrbitPoint</p>
              <p className="truncate text-[11px] text-sidebar-foreground/50">Operations ERP</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup label="Workspace">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="block">
              <SidebarMenuButton
                icon={item.icon}
                label={item.label}
                active={pathname === item.href}
                badge={item.badge}
              />
            </Link>
          ))}
        </SidebarGroup>

        <SidebarGroup label="System">
          <SidebarMenuButton icon={Settings} label="Settings" />
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-2.5 overflow-hidden rounded-lg px-1 py-1">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarFallback className="bg-primary/15 text-primary">RS</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">Ravindu Silva</p>
              <p className="truncate text-[11px] text-sidebar-foreground/50">Operations Admin</p>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={async () => {
            await fetch("/api/auth/logout", { method: "POST" });
            window.location.href = "/login";
          }}
          className="mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-border/50 hover:text-sidebar-foreground"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Sign out</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
