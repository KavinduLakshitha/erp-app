"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { currency } from "@/lib/utils";

export const REPORT_CHART_COLORS = {
  primary: "hsl(32, 95%, 44%)",
  info: "hsl(199, 89%, 42%)",
  success: "hsl(152, 60%, 36%)",
  warning: "hsl(38, 92%, 46%)",
  muted: "hsl(215, 16%, 47%)",
} as const;

const STAFF_COLORS = [REPORT_CHART_COLORS.success, REPORT_CHART_COLORS.info, REPORT_CHART_COLORS.warning];

type TooltipPayload = ReadonlyArray<{ value?: unknown; name?: string; color?: string }>;

function formatTooltipValue(value: unknown, valueFormatter: (value: number) => string) {
  if (Array.isArray(value)) {
    const first = value[0];
    return typeof first === "number" ? valueFormatter(first) : String(first ?? "");
  }
  if (typeof value === "number") return valueFormatter(value);
  const parsed = Number(value);
  return Number.isFinite(parsed) ? valueFormatter(parsed) : String(value ?? "");
}

function ChartTooltip({
  active,
  payload,
  label,
  valueFormatter = currency,
}: {
  active?: boolean;
  payload?: TooltipPayload;
  label?: string | number;
  valueFormatter?: (value: number) => string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-md border border-border bg-popover px-3 py-2 text-sm shadow-md">
      {label != null && <p className="mb-1 font-medium text-foreground">{String(label)}</p>}
      {payload.map((entry) => (
        <p key={entry.name} className="font-figures text-muted-foreground">
          <span className="inline-block h-2 w-2 rounded-full mr-1.5" style={{ backgroundColor: entry.color }} />
          {entry.name}: {formatTooltipValue(entry.value, valueFormatter)}
        </p>
      ))}
    </div>
  );
}

export function MonthlyRevenueChart({ data }: { data: { month: string; revenue: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis
          tick={{ fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => `${Math.round(value / 1000)}k`}
          width={40}
        />
        <Tooltip
          cursor={{ fill: "hsl(var(--muted) / 0.4)" }}
          content={({ active, payload, label }) => (
            <ChartTooltip active={active} payload={payload as TooltipPayload} label={label} />
          )}
        />
        <Bar dataKey="revenue" name="Revenue" fill={REPORT_CHART_COLORS.info} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TopSellingItemsChart({
  data,
}: {
  data: { name: string; unitsSold: number; revenue: number }[];
}) {
  const chartData = [...data].sort((a, b) => b.revenue - a.revenue);

  return (
    <div className="h-full min-h-[220px]">
      <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => `${Math.round(value / 1000)}k`}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={140}
        />
        <Tooltip
          cursor={{ fill: "hsl(var(--muted) / 0.4)" }}
          content={({ active, payload, label }) => (
            <ChartTooltip active={active} payload={payload as TooltipPayload} label={label} />
          )}
        />
        <Bar dataKey="revenue" name="Revenue" fill={REPORT_CHART_COLORS.primary} radius={[0, 4, 4, 0]} />
      </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StaffStatusChart({ data }: { data: { label: string; value: number }[] }) {
  const chartData = data.map((row) => ({ name: row.label, value: row.value }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={52}
          outerRadius={78}
          paddingAngle={3}
        >
          {chartData.map((entry, index) => (
            <Cell key={entry.name} fill={STAFF_COLORS[index % STAFF_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => (
            <ChartTooltip active={active} payload={payload as TooltipPayload} valueFormatter={(v) => String(v)} />
          )}
        />
        <Legend verticalAlign="bottom" height={36} iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  );
}
