"use client";
import * as React from "react";
import { Plus, AlertTriangle, ArrowDownToLine, ArrowUpFromLine, Settings2 } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { inventoryItems, inventoryTransactions } from "@/lib/mock-data";
import { currency, cn } from "@/lib/utils";

export default function InventoryPage() {
  const [asOfDate, setAsOfDate] = React.useState("2026-07-02");
  const lowStock = inventoryItems.filter((i) => i.quantity <= i.reorderLevel);

  return (
    <PageShell
      title="Inventory Overview"
      description="Stock levels, reorder thresholds, and transaction history."
      actions={
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline"><Settings2 className="h-4 w-4" /> Record Transaction</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record Inventory Transaction</DialogTitle>
                <DialogDescription>Log stock movement in or out of the warehouse.</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <Label>Item *</Label>
                  <Select>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select item" /></SelectTrigger>
                    <SelectContent>
                      {inventoryItems.map((i) => <SelectItem key={i.id} value={i.name}>{i.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Type</Label>
                  <Select defaultValue="Inbound">
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Inbound">Inbound</SelectItem>
                      <SelectItem value="Outbound">Outbound</SelectItem>
                      <SelectItem value="Adjustment">Adjustment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Quantity *</Label>
                  <Input type="number" placeholder="0" className="mt-1.5" />
                </div>
                <div className="col-span-2">
                  <Label>Reference</Label>
                  <Input placeholder="PO / Assignment ID" className="mt-1.5" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Save Transaction</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4" /> Add Inventory Item</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Inventory Item</DialogTitle>
                <DialogDescription>Register a new SKU in the warehouse system.</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <Label>Item name *</Label>
                  <Input placeholder="e.g. Pressure Gauge" className="mt-1.5" />
                </div>
                <div>
                  <Label>SKU *</Label>
                  <Input placeholder="SKU-0000" className="mt-1.5" />
                </div>
                <div>
                  <Label>Category</Label>
                  <Input placeholder="Tools" className="mt-1.5" />
                </div>
                <div>
                  <Label>Quantity</Label>
                  <Input type="number" placeholder="0" className="mt-1.5" />
                </div>
                <div>
                  <Label>Reorder level</Label>
                  <Input type="number" placeholder="10" className="mt-1.5" />
                </div>
                <div>
                  <Label>Unit cost (LKR)</Label>
                  <Input type="number" placeholder="0.00" className="mt-1.5" />
                </div>
                <div>
                  <Label>Location</Label>
                  <Input placeholder="Warehouse A" className="mt-1.5" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Save Item</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      }
    >
      {lowStock.length > 0 && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm">
          <AlertTriangle className="h-4 w-4 shrink-0 text-warning" />
          <span>{lowStock.length} item{lowStock.length !== 1 ? "s" : ""} at or below reorder level: {lowStock.map((i) => i.name).join(", ")}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="glass-panel xl:col-span-2">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Inventory Items</CardTitle>
              <CardDescription>Stock as of selected date</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="as-of" className="text-xs text-muted-foreground">As of date</Label>
              <Input id="as-of" type="date" value={asOfDate} onChange={(e) => setAsOfDate(e.target.value)} className="w-40" />
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Unit Cost</TableHead>
                  <TableHead>Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventoryItems.map((i) => (
                  <TableRow key={i.id}>
                    <TableCell>
                      <p className="font-medium">{i.name}</p>
                      <p className="text-xs text-muted-foreground">{i.sku}</p>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{i.category}</TableCell>
                    <TableCell>
                      <span className={cn("font-figures font-medium", i.quantity <= i.reorderLevel && "text-warning")}>{i.quantity}</span>
                    </TableCell>
                    <TableCell className="font-figures">{currency(i.unitCost)}</TableCell>
                    <TableCell className="text-muted-foreground">{i.location}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Inbound / outbound stock movement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {inventoryTransactions.map((t) => (
              <div key={t.id} className="flex items-start justify-between rounded-lg border border-border p-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <div className={cn(
                    "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                    t.type === "Inbound" && "bg-success/12 text-success",
                    t.type === "Outbound" && "bg-info/12 text-info",
                    t.type === "Adjustment" && "bg-warning/12 text-warning"
                  )}>
                    {t.type === "Inbound" ? <ArrowDownToLine className="h-3.5 w-3.5" /> : t.type === "Outbound" ? <ArrowUpFromLine className="h-3.5 w-3.5" /> : <Settings2 className="h-3.5 w-3.5" />}
                  </div>
                  <div>
                    <p className="font-medium leading-tight">{t.item}</p>
                    <p className="text-xs text-muted-foreground">{t.reference} · {t.date}</p>
                  </div>
                </div>
                <span className={cn("font-figures font-semibold", t.quantity < 0 ? "text-destructive" : "text-foreground")}>
                  {t.quantity > 0 ? "+" : ""}{t.quantity}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
