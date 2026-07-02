import * as React from "react";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  delta,
  deltaLabel = "vs last month",
  tone = "primary",
  /** Apply a tinted glow shadow - use sparingly, at most one card per view */
  glow = false,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  delta?: number;
  deltaLabel?: string;
  tone?: "primary" | "success" | "warning" | "info" | "destructive";
  glow?: boolean;
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    // Flat, solid card - no blur, no glass. Glow is opt-in and used at most once per view.
    <Card className={cn("relative overflow-hidden p-5", glow && "stat-glow")}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 font-figures text-2xl font-semibold md:text-[28px]">{value}</p>
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            tone === "primary" && "bg-primary/12 text-primary",
            tone === "success" && "bg-success/12 text-success",
            tone === "warning" && "bg-warning/12 text-warning",
            tone === "info" && "bg-info/12 text-info",
            tone === "destructive" && "bg-destructive/12 text-destructive"
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {delta !== undefined && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              "flex items-center gap-0.5 font-medium",
              positive ? "text-success" : "text-destructive"
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {Math.abs(delta)}%
          </span>
          <span className="text-muted-foreground">{deltaLabel}</span>
        </div>
      )}
    </Card>
  );
}
