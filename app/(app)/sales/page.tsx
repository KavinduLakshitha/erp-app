"use client";
import * as React from "react";
import { Plus, ArrowUpDown, Pencil, TrendingUp, TrendingDown, Scale, AlertCircle } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { StatCard } from "@/components/modules/stat-card";
import { journalEntries as initialJournals, paymentReminders as initialReminders, type JournalEntry, type PaymentReminder } from "@/lib/mock-data";
import { currency, cn } from "@/lib/utils";

type JSortKey = keyof Pick<JournalEntry, "date" | "amount" | "account">;

function reminderVariant(status: PaymentReminder["status"]) {
  if (status === "Paid") return "success" as const;
  if (status === "Overdue") return "destructive" as const;
  return "warning" as const;
}

export default function SalesPage() {
  const [journals, setJournals] = React.useState(initialJournals);
  const [reminders, setReminders] = React.useState(initialReminders);
  const [sortKey, setSortKey] = React.useState<JSortKey>("date");
  const [sortAsc, setSortAsc] = React.useState(false);
  const [categoryFilter, setCategoryFilter] = React.useState<string>("All");

  const [editingJournal, setEditingJournal] = React.useState<JournalEntry | null>(null);
  const [editingReminder, setEditingReminder] = React.useState<PaymentReminder | null>(null);

  // new journal form state
  const [form, setForm] = React.useState({ account: "", description: "", type: "Debit", category: "Expense", amount: "" });

  const filteredJournals = React.useMemo(() => {
    let list = journals;
    if (categoryFilter !== "All") list = list.filter((j) => j.category === categoryFilter);
    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortAsc ? cmp : -cmp;
    });
  }, [journals, sortKey, sortAsc, categoryFilter]);

  function toggleSort(key: JSortKey) {
    if (key === sortKey) setSortAsc((s) => !s);
    else {
      setSortKey(key);
      setSortAsc(false);
    }
  }

  function submitJournal() {
    if (!form.account || !form.amount) return;
    const entry: JournalEntry = {
      id: `JRN-${9000 + journals.length + 1}`,
      date: new Date().toISOString().slice(0, 10),
      account: form.account,
      description: form.description || "-",
      type: form.type as JournalEntry["type"],
      amount: Number(form.amount),
      category: form.category as JournalEntry["category"],
    };
    setJournals([entry, ...journals]);
    setForm({ account: "", description: "", type: "Debit", category: "Expense", amount: "" });
  }

  const totalRevenue = journals.filter((j) => j.category === "Revenue").reduce((s, j) => s + j.amount, 0);
  const totalExpense = journals.filter((j) => j.category === "Expense").reduce((s, j) => s + j.amount, 0);
  const netBalance = totalRevenue - totalExpense;
  const overdueTotal = reminders.filter((r) => r.status === "Overdue").reduce((s, r) => s + r.amount, 0);

  return (
    <PageShell title="Expense Tracker & Reminders" description="Journal entries, payment reminders, and financial reporting.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue Booked" value={currency(totalRevenue)} icon={TrendingUp} tone="success" delta={12.4} />
        <StatCard label="Total Expenses" value={currency(totalExpense)} icon={TrendingDown} tone="destructive" delta={4.1} />
        <StatCard label="Net Balance" value={currency(netBalance)} icon={Scale} tone="primary" delta={9.8} />
        <StatCard label="Overdue Reminders" value={currency(overdueTotal)} icon={AlertCircle} tone="warning" />
      </div>

      <Tabs defaultValue="create" className="mt-6">
        <TabsList>
          <TabsTrigger value="create">Create Journal</TabsTrigger>
          <TabsTrigger value="view">View Journals</TabsTrigger>
          <TabsTrigger value="reminders">Payment Reminders</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* ---------------- Create Journal ---------------- */}
        <TabsContent value="create">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <Card className="glass-panel xl:col-span-2">
              <CardHeader>
                <CardTitle>New Journal Entry</CardTitle>
                <CardDescription>Record a revenue, expense, asset, or liability transaction</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="account">Account *</Label>
                    <Input id="account" value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })} placeholder="e.g. Vehicle Maintenance" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="amount">Amount (LKR) *</Label>
                    <Input id="amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0.00" className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Entry Type</Label>
                    <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                      <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Debit">Debit</SelectItem>
                        <SelectItem value="Credit">Credit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Category</Label>
                    <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                      <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expense">Expense</SelectItem>
                        <SelectItem value="Asset">Asset</SelectItem>
                        <SelectItem value="Liability">Liability</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="desc">Description</Label>
                    <Textarea id="desc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Short note about this entry" className="mt-1.5" />
                  </div>
                </div>
              </CardContent>
              <div className="flex justify-end gap-2 px-5 pb-5">
                <Button variant="outline" onClick={() => setForm({ account: "", description: "", type: "Debit", category: "Expense", amount: "" })}>Clear</Button>
                <Button onClick={submitJournal}><Plus className="h-4 w-4" /> Post Journal Entry</Button>
              </div>
            </Card>

            <Card className="glass-panel">
              <CardHeader>
                <CardTitle>Just Posted</CardTitle>
                <CardDescription>Most recent entries this session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {journals.slice(0, 4).map((j) => (
                  <div key={j.id} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
                    <div>
                      <p className="font-medium">{j.account}</p>
                      <p className="text-xs text-muted-foreground">{j.date}</p>
                    </div>
                    <span className={cn("font-figures font-semibold", j.type === "Credit" ? "text-success" : "text-destructive")}>
                      {j.type === "Credit" ? "+" : "-"}{currency(j.amount)}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ---------------- View Journals ---------------- */}
        <TabsContent value="view">
          <Card className="glass-panel">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Journal Ledger</CardTitle>
                <CardDescription>{filteredJournals.length} entries</CardDescription>
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-48"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All categories</SelectItem>
                  <SelectItem value="Revenue">Revenue</SelectItem>
                  <SelectItem value="Expense">Expense</SelectItem>
                  <SelectItem value="Asset">Asset</SelectItem>
                  <SelectItem value="Liability">Liability</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead><button className="flex items-center gap-1" onClick={() => toggleSort("date")}>Date <ArrowUpDown className="h-3 w-3" /></button></TableHead>
                    <TableHead><button className="flex items-center gap-1" onClick={() => toggleSort("account")}>Account <ArrowUpDown className="h-3 w-3" /></button></TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead><button className="flex items-center gap-1" onClick={() => toggleSort("amount")}>Amount <ArrowUpDown className="h-3 w-3" /></button></TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredJournals.map((j) => (
                    <TableRow key={j.id}>
                      <TableCell className="font-figures text-muted-foreground">{j.date}</TableCell>
                      <TableCell>
                        <p className="font-medium">{j.account}</p>
                        <p className="text-xs text-muted-foreground">{j.description}</p>
                      </TableCell>
                      <TableCell><Badge variant="outline">{j.category}</Badge></TableCell>
                      <TableCell>{j.type}</TableCell>
                      <TableCell className={cn("font-figures font-semibold", j.type === "Credit" ? "text-success" : "text-destructive")}>
                        {j.type === "Credit" ? "+" : "-"}{currency(j.amount)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => setEditingJournal(j)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Edit Journal Dialog */}
          <Dialog open={!!editingJournal} onOpenChange={(o) => !o && setEditingJournal(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Journal Entry</DialogTitle>
                <DialogDescription>{editingJournal?.id}</DialogDescription>
              </DialogHeader>
              {editingJournal && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <Label>Account</Label>
                    <Input defaultValue={editingJournal.account} className="mt-1.5" />
                  </div>
                  <div className="col-span-2">
                    <Label>Description</Label>
                    <Textarea defaultValue={editingJournal.description} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Amount</Label>
                    <Input type="number" defaultValue={editingJournal.amount} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Category</Label>
                    <Select defaultValue={editingJournal.category}>
                      <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expense">Expense</SelectItem>
                        <SelectItem value="Asset">Asset</SelectItem>
                        <SelectItem value="Liability">Liability</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditingJournal(null)}>Cancel</Button>
                <Button onClick={() => setEditingJournal(null)}>Save Changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* ---------------- Payment Reminders ---------------- */}
        <TabsContent value="reminders">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Payment Reminders</CardTitle>
              <CardDescription>Track upcoming, overdue, and paid customer invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reminders.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.customer}</TableCell>
                      <TableCell className="text-muted-foreground">{r.invoiceId}</TableCell>
                      <TableCell className="font-figures">{currency(r.amount)}</TableCell>
                      <TableCell className="font-figures">{r.dueDate}</TableCell>
                      <TableCell><Badge variant={reminderVariant(r.status)}>{r.status}</Badge></TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => setEditingReminder(r)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Edit Payment Reminder Dialog */}
          <Dialog open={!!editingReminder} onOpenChange={(o) => !o && setEditingReminder(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Payment Reminder</DialogTitle>
                <DialogDescription>{editingReminder?.invoiceId} - {editingReminder?.customer}</DialogDescription>
              </DialogHeader>
              {editingReminder && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <Label>Amount</Label>
                    <Input type="number" defaultValue={editingReminder.amount} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Due Date</Label>
                    <Input type="date" defaultValue={editingReminder.dueDate} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Status</Label>
                    <Select defaultValue={editingReminder.status}>
                      <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Upcoming">Upcoming</SelectItem>
                        <SelectItem value="Overdue">Overdue</SelectItem>
                        <SelectItem value="Paid">Paid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditingReminder(null)}>Cancel</Button>
                <Button onClick={() => setEditingReminder(null)}>Save Reminder</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* ---------------- Reports ---------------- */}
        <TabsContent value="reports">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle>By Category</CardTitle>
                <CardDescription>Journal totals grouped by category</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Revenue", "Expense", "Asset", "Liability"].map((cat) => {
                  const total = journals.filter((j) => j.category === cat).reduce((s, j) => s + j.amount, 0);
                  const max = Math.max(...["Revenue", "Expense", "Asset", "Liability"].map((c) => journals.filter((j) => j.category === c).reduce((s, j) => s + j.amount, 0)), 1);
                  return (
                    <div key={cat}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span>{cat}</span>
                        <span className="font-figures font-medium">{currency(total)}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${(total / max) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle>Reminder Summary</CardTitle>
                <CardDescription>Outstanding vs settled balances</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Upcoming", "Overdue", "Paid"].map((status) => {
                  const total = reminders.filter((r) => r.status === status).reduce((s, r) => s + r.amount, 0);
                  const count = reminders.filter((r) => r.status === status).length;
                  return (
                    <div key={status} className="flex items-center justify-between rounded-lg border border-border p-3">
                      <div className="flex items-center gap-2">
                        <Badge variant={reminderVariant(status as PaymentReminder["status"])}>{status}</Badge>
                        <span className="text-sm text-muted-foreground">{count} invoice{count !== 1 ? "s" : ""}</span>
                      </div>
                      <span className="font-figures font-semibold">{currency(total)}</span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
