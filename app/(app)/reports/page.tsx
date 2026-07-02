"use client";
import { Receipt, CheckCircle2, Clock3, Users, Landmark, Scale3d, TrendingUp, Package } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { StatCard } from "@/components/modules/stat-card";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { reportMetrics, topSellingItems, monthlyRevenue } from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export default function ReportsPage() {
  const m = reportMetrics;
  const revenueGrowth = (((m.revenueThisMonth - m.revenueLastMonth) / m.revenueLastMonth) * 100).toFixed(1);
  const collectionRate = Math.round((m.totalPaid / m.totalInvoiced) * 100);
  const netWorth = m.assets - m.liabilities;
  const maxRevenue = Math.max(...monthlyRevenue.map((r) => r.revenue));

  return (
    <PageShell title="Business Reports Dashboard" description="Consolidated financial and operational metrics across all modules.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Invoiced" value={currency(m.totalInvoiced)} icon={Receipt} tone="primary" delta={11.2} />
        <StatCard label="Total Paid" value={currency(m.totalPaid)} icon={CheckCircle2} tone="success" delta={9.4} />
        <StatCard label="Delayed Payments" value={currency(m.delayedPayments)} icon={Clock3} tone="warning" delta={-2.1} />
        <StatCard label="Revenue This Month" value={currency(m.revenueThisMonth)} icon={TrendingUp} tone="info" delta={Number(revenueGrowth)} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Assets" value={currency(m.assets)} icon={Landmark} tone="primary" />
        <StatCard label="Total Liabilities" value={currency(m.liabilities)} icon={Scale3d} tone="destructive" />
        <StatCard label="Net Worth" value={currency(netWorth)} icon={Package} tone="success" />
        <StatCard label="Collection Rate" value={`${collectionRate}%`} icon={Users} tone="info" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>Staff Status</CardTitle>
            <CardDescription>Live workforce allocation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Active", value: m.staff.active, tone: "success" as const },
              { label: "Assigned", value: m.staff.assigned, tone: "info" as const },
              { label: "Available", value: m.staff.available, tone: "warning" as const },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between rounded-lg border border-border p-3">
                <Badge variant={s.tone}>{s.label}</Badge>
                <span className="font-figures text-lg font-semibold">{s.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-panel xl:col-span-2">
          <CardHeader>
            <CardTitle>Top Selling Items</CardTitle>
            <CardDescription>By revenue contribution this quarter</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {topSellingItems
              .sort((a, b) => b.revenue - a.revenue)
              .map((item, idx) => {
                const max = Math.max(...topSellingItems.map((i) => i.revenue));
                return (
                  <div key={item.name}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span className="font-figures text-xs text-muted-foreground">#{idx + 1}</span>
                        {item.name}
                        <span className="text-xs text-muted-foreground">({item.unitsSold} units)</span>
                      </span>
                      <span className="font-figures font-medium">{currency(item.revenue)}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${(item.revenue / max) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel mt-6">
        <CardHeader>
          <CardTitle>Revenue - Last 6 Months</CardTitle>
          <CardDescription>Monthly invoiced revenue trend</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-40 items-end gap-4">
            {monthlyRevenue.map((r) => (
              <div key={r.month} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full items-end justify-center">
                  <div className="w-full max-w-12 rounded-t-md bg-gradient-to-t from-info/40 to-info" style={{ height: `${(r.revenue / maxRevenue) * 130}px` }} />
                </div>
                <span className="font-figures text-[11px] text-muted-foreground">{r.month}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
