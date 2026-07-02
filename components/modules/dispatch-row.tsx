import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge, badgeVariants } from "@/components/ui/badge";
import type { VariantProps } from "class-variance-authority";

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

type Priority = "Urgent" | "High" | "Medium" | "Low";

/** Maps priority level to a Tailwind background color for the left lane */
const LANE_COLOR: Record<Priority, string> = {
  Urgent: "bg-destructive",
  High: "bg-warning",
  Medium: "bg-info",
  Low: "bg-muted-foreground/25",
};

/**
 * DispatchRow - for task and assignment lists.
 *
 * Layout: a colored priority lane (4px vertical strip, full row height) on the left,
 * title + metadata in the center, status badge on the right.
 *
 * The lane replaces the icon circle + badge pattern. Scanning the left edge
 * communicates priority before reading any text - which matches how field
 * dispatchers actually scan a work queue.
 */
export function DispatchRow({
  priority,
  title,
  meta,
  status,
  statusVariant = "secondary",
  onClick,
  className,
}: {
  priority: Priority;
  title: string;
  /** Secondary descriptor - customer, assignee, location, etc. */
  meta: string;
  status: string;
  statusVariant?: BadgeVariant;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-stretch border-b border-border/40 last:border-0",
        onClick && "cursor-pointer hover:bg-accent/40 transition-colors",
        className
      )}
      onClick={onClick}
    >
      {/* Priority lane - the primary visual signal, not the badge */}
      <div
        className={cn(
          "w-[3px] shrink-0 rounded-l",
          LANE_COLOR[priority] ?? "bg-muted-foreground/25"
        )}
      />

      {/* Content */}
      <div className="flex flex-1 items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium leading-tight">{title}</p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">{meta}</p>
        </div>
        <Badge variant={statusVariant} className="shrink-0">
          {status}
        </Badge>
      </div>
    </div>
  );
}
