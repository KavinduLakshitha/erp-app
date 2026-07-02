import { reportMetrics, topSellingItems, monthlyRevenue } from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export interface ReportSnapshot {
  generatedAt: Date;
  financial: Array<{ label: string; value: number; formatted: string }>;
  balanceSheet: Array<{ label: string; value: number; formatted: string }>;
  staff: Array<{ label: string; value: number }>;
  topSellingItems: Array<{ rank: number; name: string; unitsSold: number; revenue: number }>;
  monthlyRevenue: Array<{ month: string; revenue: number }>;
  meta: {
    revenueGrowth: number;
    collectionRate: number;
    netWorth: number;
  };
}

export function buildReportSnapshot(): ReportSnapshot {
  const m = reportMetrics;
  const revenueGrowth = ((m.revenueThisMonth - m.revenueLastMonth) / m.revenueLastMonth) * 100;
  const collectionRate = Math.round((m.totalPaid / m.totalInvoiced) * 100);
  const netWorth = m.assets - m.liabilities;

  return {
    generatedAt: new Date(),
    financial: [
      { label: "Total Invoiced", value: m.totalInvoiced, formatted: currency(m.totalInvoiced) },
      { label: "Total Paid", value: m.totalPaid, formatted: currency(m.totalPaid) },
      { label: "Delayed Payments", value: m.delayedPayments, formatted: currency(m.delayedPayments) },
      { label: "Revenue This Month", value: m.revenueThisMonth, formatted: currency(m.revenueThisMonth) },
      { label: "Revenue Last Month", value: m.revenueLastMonth, formatted: currency(m.revenueLastMonth) },
      { label: "Revenue Growth (MoM)", value: revenueGrowth, formatted: `${revenueGrowth.toFixed(1)}%` },
    ],
    balanceSheet: [
      { label: "Total Assets", value: m.assets, formatted: currency(m.assets) },
      { label: "Total Liabilities", value: m.liabilities, formatted: currency(m.liabilities) },
      { label: "Net Worth", value: netWorth, formatted: currency(netWorth) },
      { label: "Collection Rate", value: collectionRate, formatted: `${collectionRate}%` },
    ],
    staff: [
      { label: "Active", value: m.staff.active },
      { label: "Assigned", value: m.staff.assigned },
      { label: "Available", value: m.staff.available },
    ],
    topSellingItems: [...topSellingItems]
      .sort((a, b) => b.revenue - a.revenue)
      .map((item, idx) => ({
        rank: idx + 1,
        name: item.name,
        unitsSold: item.unitsSold,
        revenue: item.revenue,
      })),
    monthlyRevenue: [...monthlyRevenue],
    meta: { revenueGrowth, collectionRate, netWorth },
  };
}
