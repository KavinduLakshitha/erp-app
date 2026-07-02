import * as React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { currency } from "@/lib/utils";

const BAR_TOTAL_W = 100; // SVG units (viewBox width for the bar column)
const BAR_H = 12;

/**
 * RevenueTable - replaces CSS div bar charts.
 * Renders month | amount | proportional SVG bar | MoM delta.
 * No external charting dependency. Consistent with the "Ledger & Brass" identity.
 */
export function RevenueTable({
  data,
  className,
}: {
  data: { month: string; revenue: number }[];
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="pb-2.5 text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
              Month
            </th>
            <th className="pb-2.5 text-right font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
              Revenue
            </th>
            <th className="pb-2.5 px-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
              Trend
            </th>
            <th className="pb-2.5 text-right font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
              MoM
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => {
            const prev = i > 0 ? data[i - 1].revenue : null;
            const delta =
              prev !== null && prev > 0
                ? ((d.revenue - prev) / prev) * 100
                : null;
            const positive = delta !== null ? delta >= 0 : true;
            const barW = (d.revenue / max) * BAR_TOTAL_W;

            return (
              <tr
                key={d.month}
                className="border-b border-border/40 last:border-0"
              >
                <td className="py-3 font-figures text-xs text-muted-foreground">
                  {d.month}
                </td>
                <td className="py-3 text-right font-figures text-sm font-medium tabular-nums">
                  {currency(d.revenue)}
                </td>
                <td className="py-3 px-5">
                  <svg
                    width="100%"
                    viewBox={`0 0 ${BAR_TOTAL_W} ${BAR_H}`}
                    preserveAspectRatio="none"
                    className="h-3 w-full min-w-[80px]"
                    aria-hidden
                  >
                    {/* Track */}
                    <rect
                      x={0}
                      y={2}
                      width={BAR_TOTAL_W}
                      height={BAR_H - 4}
                      rx={2}
                      className="fill-muted"
                    />
                    {/* Fill */}
                    <rect
                      x={0}
                      y={2}
                      width={barW}
                      height={BAR_H - 4}
                      rx={2}
                      className="fill-primary/70"
                    />
                  </svg>
                </td>
                <td className="py-3 text-right">
                  {delta !== null ? (
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 font-figures text-xs font-medium",
                        positive ? "text-success" : "text-destructive"
                      )}
                    >
                      {positive ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {Math.abs(delta).toFixed(1)}%
                    </span>
                  ) : (
                    <span className="font-figures text-xs text-muted-foreground">-</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
