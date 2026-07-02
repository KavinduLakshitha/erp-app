"use client";
import * as React from "react";
import { Phone, PhoneIncoming, PhoneOutgoing, Pencil, CheckCircle2, Bell, ArrowUpDown } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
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
} from "@/components/ui/dialog";
import { callRecords as initialCalls, reminders as initialReminders, customers, type CallRecord, type Reminder } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function outcomeVariant(outcome: CallRecord["outcome"]) {
  if (outcome === "Closed") return "success" as const;
  if (outcome === "No answer") return "destructive" as const;
  if (outcome === "Interested") return "info" as const;
  return "warning" as const;
}

function priorityVariant(p: Reminder["priority"]) {
  if (p === "High") return "destructive" as const;
  if (p === "Medium") return "warning" as const;
  return "secondary" as const;
}

export default function CustomerRelationshipsPage() {
  const [calls, setCalls] = React.useState(initialCalls);
  const [reminders, setReminders] = React.useState(initialReminders);
  const [sortAsc, setSortAsc] = React.useState(false);

  const [editingCall, setEditingCall] = React.useState<CallRecord | null>(null);
  const [closingReminder, setClosingReminder] = React.useState<Reminder | null>(null);

  const [logForm, setLogForm] = React.useState({ customer: "", type: "Outbound", purpose: "", notes: "" });

  const sortedCalls = React.useMemo(
    () => [...calls].sort((a, b) => (sortAsc ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))),
    [calls, sortAsc]
  );

  function logCall() {
    if (!logForm.customer || !logForm.purpose) return;
    const record: CallRecord = {
      id: `CALL-${500 + calls.length + 1}`,
      customer: logForm.customer,
      type: logForm.type as CallRecord["type"],
      purpose: logForm.purpose,
      outcome: "Follow-up",
      agent: "Ravindu Silva",
      date: new Date().toISOString().slice(0, 10),
      duration: "-",
      notes: logForm.notes,
    };
    setCalls([record, ...calls]);
    setLogForm({ customer: "", type: "Outbound", purpose: "", notes: "" });
  }

  function confirmCloseReminder() {
    if (!closingReminder) return;
    setReminders(reminders.map((r) => (r.id === closingReminder.id ? { ...r, status: "Closed" } : r)));
    setClosingReminder(null);
  }

  const openReminders = reminders.filter((r) => r.status === "Open");

  return (
    <PageShell title="Customer Relationship Management" description="Call logging, follow-up reminders, and relationship health at a glance.">
      <Tabs defaultValue="calls">
        <TabsList>
          <TabsTrigger value="calls">Call Records</TabsTrigger>
          <TabsTrigger value="reminders">Reminders</TabsTrigger>
        </TabsList>

        {/* ---------------- Call Records ---------------- */}
        <TabsContent value="calls">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <Card className="glass-panel xl:col-span-1">
              <CardHeader>
                <CardTitle>Log New Call</CardTitle>
                <CardDescription>Record the outcome of a customer call</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label>Customer *</Label>
                  <Select value={logForm.customer} onValueChange={(v) => setLogForm({ ...logForm, customer: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select customer" /></SelectTrigger>
                    <SelectContent>
                      {customers.map((c) => (
                        <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Call type</Label>
                  <Select value={logForm.type} onValueChange={(v) => setLogForm({ ...logForm, type: v })}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Outbound">Outbound</SelectItem>
                      <SelectItem value="Inbound">Inbound</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="purpose">Purpose *</Label>
                  <Input id="purpose" value={logForm.purpose} onChange={(e) => setLogForm({ ...logForm, purpose: e.target.value })} placeholder="e.g. Renewal reminder" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea id="notes" value={logForm.notes} onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })} placeholder="Call summary…" className="mt-1.5" />
                </div>
                <Button className="w-full" onClick={logCall}>
                  <Phone className="h-4 w-4" /> Log Call
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-panel xl:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Calls</CardTitle>
                  <CardDescription>{calls.length} logged interactions</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => setSortAsc((s) => !s)}>
                  <ArrowUpDown className="h-3.5 w-3.5" /> {sortAsc ? "Oldest first" : "Newest first"}
                </Button>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {sortedCalls.map((c) => (
                  <div key={c.id} className="flex items-start justify-between gap-3 rounded-lg border border-border p-3">
                    <div className="flex items-start gap-3">
                      <div className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full", c.type === "Inbound" ? "bg-info/12 text-info" : "bg-primary/12 text-primary")}>
                        {c.type === "Inbound" ? <PhoneIncoming className="h-4 w-4" /> : <PhoneOutgoing className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{c.customer}</p>
                        <p className="text-xs text-muted-foreground">{c.purpose} · {c.agent} · {c.date}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge variant={outcomeVariant(c.outcome)}>{c.outcome}</Badge>
                      <Button variant="ghost" size="icon" onClick={() => setEditingCall(c)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Edit Call Record Dialog */}
          <Dialog open={!!editingCall} onOpenChange={(o) => !o && setEditingCall(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Call Record</DialogTitle>
                <DialogDescription>{editingCall?.id} - {editingCall?.customer}</DialogDescription>
              </DialogHeader>
              {editingCall && (
                <div className="space-y-3">
                  <div>
                    <Label>Purpose</Label>
                    <Input defaultValue={editingCall.purpose} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Outcome</Label>
                    <Select defaultValue={editingCall.outcome}>
                      <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Interested">Interested</SelectItem>
                        <SelectItem value="Follow-up">Follow-up</SelectItem>
                        <SelectItem value="Closed">Closed</SelectItem>
                        <SelectItem value="No answer">No answer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Notes</Label>
                    <Textarea defaultValue={editingCall.notes} className="mt-1.5" />
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditingCall(null)}>Cancel</Button>
                <Button onClick={() => setEditingCall(null)}>Save Changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* ---------------- Reminders ---------------- */}
        <TabsContent value="reminders">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Follow-up Reminders</CardTitle>
              <CardDescription>{openReminders.length} open · {reminders.length - openReminders.length} closed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {reminders.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
                  <div className="flex items-center gap-3">
                    <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full", r.status === "Closed" ? "bg-success/12 text-success" : "bg-warning/12 text-warning")}>
                      <Bell className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{r.title}</p>
                      <p className="text-xs text-muted-foreground">{r.customer} · due {r.dueDate} · {r.assignee}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={priorityVariant(r.priority)}>{r.priority}</Badge>
                    {r.status === "Open" ? (
                      <Button variant="outline" size="sm" onClick={() => setClosingReminder(r)}>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Close
                      </Button>
                    ) : (
                      <Badge variant="success">Closed</Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Close Reminder Dialog */}
          <Dialog open={!!closingReminder} onOpenChange={(o) => !o && setClosingReminder(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Close Reminder</DialogTitle>
                <DialogDescription>
                  Mark "{closingReminder?.title}" for {closingReminder?.customer} as complete.
                </DialogDescription>
              </DialogHeader>
              <div>
                <Label htmlFor="resolution">Resolution note</Label>
                <Textarea id="resolution" placeholder="What was the outcome?" className="mt-1.5" />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setClosingReminder(null)}>Cancel</Button>
                <Button onClick={confirmCloseReminder}>
                  <CheckCircle2 className="h-4 w-4" /> Mark as Closed
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
