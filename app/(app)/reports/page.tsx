"use client";

import { Receipt, CheckCircle2, Clock3, Users, Landmark, Scale3d, TrendingUp, Package } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { StatCard } from "@/components/modules/stat-card";
import { ReportDownloadMenu } from "@/components/modules/report-download-menu";
import {
  MonthlyRevenueChart,
  StaffStatusChart,
  TopSellingItemsChart,
} from "@/components/modules/report-charts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { reportMetrics, topSellingItems, monthlyRevenue } from "@/lib/mock-data";
import { buildReportSnapshot } from "@/lib/report-snapshot";
import { currency } from "@/lib/utils";

export default function ReportsPage() {
  const snapshot = buildReportSnapshot();
  const m = reportMetrics;
  const staffRows = snapshot.staff;

  return (
    <PageShell
      title="Business Reports Dashboard"
      description="Consolidated financial and operational metrics across all modules."
      actions={<ReportDownloadMenu />}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Invoiced" value={currency(m.totalInvoiced)} icon={Receipt} tone="primary" delta={11.2} />
        <StatCard label="Total Paid" value={currency(m.totalPaid)} icon={CheckCircle2} tone="success" delta={9.4} />
        <StatCard label="Delayed Payments" value={currency(m.delayedPayments)} icon={Clock3} tone="warning" delta={-2.1} />
        <StatCard
          label="Revenue This Month"
          value={currency(m.revenueThisMonth)}
          icon={TrendingUp}
          tone="info"
          delta={snapshot.meta.revenueGrowth}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Assets" value={currency(m.assets)} icon={Landmark} tone="primary" />
        <StatCard label="Total Liabilities" value={currency(m.liabilities)} icon={Scale3d} tone="destructive" />
        <StatCard label="Net Worth" value={currency(snapshot.meta.netWorth)} icon={Package} tone="success" />
        <StatCard label="Collection Rate" value={`${snapshot.meta.collectionRate}%`} icon={Users} tone="info" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="glass-panel h-full">
          <CardHeader>
            <CardTitle>Staff Status</CardTitle>
            <CardDescription>Live workforce allocation</CardDescription>
          </CardHeader>
          <CardContent>
            <StaffStatusChart data={staffRows} />
            <div className="mt-4 space-y-2">
              {staffRows.map((s, idx) => {
                const tone = (["success", "info", "warning"] as const)[idx];
                return (
                  <div key={s.label} className="flex items-center justify-between rounded-lg border border-border p-3">
                    <Badge variant={tone}>{s.label}</Badge>
                    <span className="font-figures text-lg font-semibold">{s.value}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel flex h-full flex-col xl:col-span-2">
          <CardHeader>
            <CardTitle>Top Selling Items</CardTitle>
            <CardDescription>By revenue contribution this quarter</CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col">
            <TopSellingItemsChart data={topSellingItems} />
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel mt-6">
        <CardHeader>
          <CardTitle>Revenue - Last 6 Months</CardTitle>
          <CardDescription>Monthly invoiced revenue trend</CardDescription>
        </CardHeader>
        <CardContent>
          <MonthlyRevenueChart data={monthlyRevenue} />
        </CardContent>
      </Card>
    </PageShell>
  );
}
