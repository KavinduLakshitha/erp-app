import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge, badgeVariants } from "@/components/ui/badge";
import type { VariantProps } from "class-variance-authority";

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

/**
 * TimelineRow - for chronological activity (call records, CRM interactions).
 *
 * Layout: vertical time stem (dot + connecting line) on the left,
 * content block (name + label) in the center, outcome badge + timestamp on the right.
 *
 * The connecting line between dots makes the temporal relationship explicit -
 * something the generic "rounded-lg border p-3" card pattern cannot do.
 */
export function TimelineRow({
  time,
  name,
  label,
  outcome,
  outcomeVariant = "secondary",
  isLast = false,
}: {
  /** Display time or date string */
  time: string;
  /** Primary label - customer name, entity name */
  name: string;
  /** Secondary descriptor - purpose, notes excerpt */
  label: string;
  /** Outcome or status text */
  outcome: string;
  outcomeVariant?: BadgeVariant;
  /** Set true on the last item to suppress the connecting line */
  isLast?: boolean;
}) {
  return (
    <div className="flex gap-3">
      {/* Time stem */}
      <div className="flex flex-col items-center pt-1">
        <div className="h-2 w-2 shrink-0 rounded-full bg-info ring-2 ring-info/20" />
        {!isLast && <div className="mt-1 w-px flex-1 bg-border/50" />}
      </div>

      {/* Content */}
      <div className={cn("flex w-full items-start justify-between", isLast ? "pb-0" : "pb-4")}>
        <div className="min-w-0">
          <p className="text-sm font-medium leading-tight">{name}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
        </div>
        <div className="ml-3 flex shrink-0 flex-col items-end gap-1.5">
          <Badge variant={outcomeVariant}>{outcome}</Badge>
          <span className="font-figures text-[10px] text-muted-foreground">{time}</span>
        </div>
      </div>
    </div>
  );
}
