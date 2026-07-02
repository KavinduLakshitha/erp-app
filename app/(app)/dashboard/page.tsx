"use client";
import { Users, Banknote, ClipboardList, Boxes, ArrowRight, Phone, AlertTriangle } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { StatCard } from "@/components/modules/stat-card";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RevenueTable } from "@/components/modules/revenue-table";
import { TimelineRow } from "@/components/modules/timeline-row";
import { DispatchRow } from "@/components/modules/dispatch-row";
import {
  customers,
  assignments,
  callRecords,
  paymentReminders,
  reportMetrics,
  monthlyRevenue,
} from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export default function DashboardPage() {
  const activeCustomers = customers.filter((c) => c.status === "active").length;
  const pendingAssignments = assignments.filter((a) => a.status !== "Completed" && a.status !== "Cancelled").length;
  const overdue = paymentReminders.filter((p) => p.status === "Overdue");
  const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.revenue));

  return (
    <PageShell title="Dashboard" description="Live snapshot of customers, revenue, and field operations." eyebrow="MODULE / DASHBOARD">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Customers" value={String(activeCustomers)} icon={Users} delta={8.2} tone="primary" />
        <StatCard label="Monthly Revenue" value={currency(reportMetrics.revenueThisMonth)} icon={Banknote} delta={14.9} tone="success" glow={true} />
        <StatCard label="Pending Assignments" value={String(pendingAssignments)} icon={ClipboardList} delta={-3.1} tone="warning" />
        <StatCard label="Inventory Value" value={currency(reportMetrics.assets)} icon={Boxes} delta={2.4} tone="info" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Revenue Trend</CardTitle>
              <CardDescription>Last 6 months, invoiced revenue</CardDescription>
            </div>
            <Badge variant="success">+14.9% MoM</Badge>
          </CardHeader>
          <CardContent className="p-0">
            <RevenueTable data={monthlyRevenue} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Health</CardTitle>
            <CardDescription>Invoiced vs collected</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-muted-foreground">Collected</span>
                <span className="font-figures font-medium">{currency(reportMetrics.totalPaid)}</span>
              </div>
              <Progress value={(reportMetrics.totalPaid / reportMetrics.totalInvoiced) * 100} />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-warning/30 bg-warning/10 p-3">
              <div className="flex items-center gap-2 text-sm">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <span>{overdue.length} overdue invoice{overdue.length !== 1 ? "s" : ""}</span>
              </div>
              <span className="font-figures text-sm font-semibold text-warning">{currency(reportMetrics.delayedPayments)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Calls</CardTitle>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-0 px-4 pb-4">
            {callRecords.slice(0, 4).map((c, i, arr) => (
              <TimelineRow
                key={c.id}
                time={c.date}
                name={c.customer}
                label={c.purpose}
                outcome={c.outcome}
                outcomeVariant={c.outcome === "Closed" ? "success" : c.outcome === "No answer" ? "destructive" : "info"}
                isLast={i === arr.length - 1}
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Active Assignments</CardTitle>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {assignments.filter((a) => a.status !== "Completed").slice(0, 4).map((a) => (
              <DispatchRow
                key={a.id}
                priority={a.priority as any}
                title={a.title}
                meta={`${a.customer} · ${a.assignee}`}
                status={a.status}
                statusVariant={a.priority === "Urgent" ? "destructive" : a.priority === "High" ? "warning" : "secondary"}
              />
            ))}
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
