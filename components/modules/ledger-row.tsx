import * as React from "react";
import { cn, currency } from "@/lib/utils";
import { Badge, badgeVariants } from "@/components/ui/badge";
import type { VariantProps } from "class-variance-authority";

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

/**
 * LedgerRow - for financial registers, transactions, and reminders.
 *
 * Layout: Monospaced left column (date/ID), center text description,
 * inline badge, and right-aligned numeric amount.
 *
 * Uses tighter vertical padding (py-2.5) than typical cards to
 * create the density expected in a ledger or tabular list.
 */
export function LedgerRow({
  date,
  id,
  description,
  badge,
  badgeVariant = "outline",
  amount,
  amountColor = "default",
  isLast = false,
}: {
  /** Usually a short date string (e.g. YYYY-MM-DD) */
  date: string;
  /** Optional transaction or invoice ID (rendered below date) */
  id?: string;
  description: string;
  /** Optional category or type badge */
  badge?: string;
  badgeVariant?: BadgeVariant;
  amount: number;
  amountColor?: "default" | "success" | "destructive";
  isLast?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 py-2.5",
        !isLast && "border-b border-border/40"
      )}
    >
      {/* Date / ID column */}
      <div className="w-24 shrink-0 font-figures text-xs text-muted-foreground sm:w-28">
        <p>{date}</p>
        {id && <p className="opacity-70">{id}</p>}
      </div>

      {/* Description & Badge */}
      <div className="flex flex-1 items-center gap-3 min-w-0">
        <p className="truncate text-sm font-medium">{description}</p>
        {badge && (
          <Badge variant={badgeVariant} className="hidden sm:inline-flex shrink-0">
            {badge}
          </Badge>
        )}
      </div>

      {/* Amount */}
      <div
        className={cn(
          "shrink-0 text-right font-figures text-sm font-semibold tabular-nums",
          amountColor === "success" && "text-success",
          amountColor === "destructive" && "text-destructive"
        )}
      >
        {amountColor === "success" && amount > 0 ? "+" : ""}
        {amountColor === "destructive" && amount > 0 ? "-" : ""}
        {currency(Math.abs(amount))}
      </div>
    </div>
  );
}
