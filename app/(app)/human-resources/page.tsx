"use client";
import * as React from "react";
import { Search, Plus, MoreHorizontal, ArrowUpDown, CheckCircle2, TrendingUp, Wallet, Award } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import {
  employees,
  attendance,
  serviceRecords,
  customerAssignmentLinks,
  type Employee,
} from "@/lib/mock-data";
import { cn, currency, initials } from "@/lib/utils";

type SortKey = keyof Pick<Employee, "name" | "department" | "salary" | "performance">;

function statusVariant(status: Employee["status"]) {
  if (status === "Active") return "success" as const;
  if (status === "On Leave") return "warning" as const;
  return "destructive" as const;
}

export default function HumanResourcesPage() {
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<SortKey>("name");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [markOpen, setMarkOpen] = React.useState(false);

  const filtered = React.useMemo(() => {
    const list = employees.filter(
      (e) =>
        e.name.toLowerCase().includes(query.toLowerCase()) ||
        e.department.toLowerCase().includes(query.toLowerCase()) ||
        e.role.toLowerCase().includes(query.toLowerCase())
    );
    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortAsc ? cmp : -cmp;
    });
  }, [query, sortKey, sortAsc]);

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortAsc((s) => !s);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  }

  const activeCount = employees.filter((e) => e.status === "Active").length;
  const avgPerformance = Math.round(employees.reduce((s, e) => s + e.performance, 0) / employees.length);
  const totalPayroll = employees.reduce((s, e) => s + e.salary, 0);

  return (
    <PageShell
      title="Human Resources Management"
      description="Staff directory, attendance, performance, payroll, and customer assignment history."
      actions={
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4" /> Add Employee
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Employee</DialogTitle>
              <DialogDescription>Create a staff record. Fields marked with an asterisk are required.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <Label htmlFor="emp-name">Full name *</Label>
                <Input id="emp-name" placeholder="e.g. Nimali Perera" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="emp-role">Role *</Label>
                <Input id="emp-role" placeholder="Field Technician" className="mt-1.5" />
              </div>
              <div>
                <Label>Department *</Label>
                <Select defaultValue="Operations">
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Customer Relations">Customer Relations</SelectItem>
                    <SelectItem value="Inventory">Inventory</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label htmlFor="emp-email">Email *</Label>
                <Input id="emp-email" type="email" placeholder="name@orbitpoint.com" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="emp-salary">Monthly salary (LKR)</Label>
                <Input id="emp-salary" type="number" placeholder="95000" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="emp-join">Join date</Label>
                <Input id="emp-join" type="date" className="mt-1.5" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Save Employee</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      {/* Quick metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="glass-panel p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/12 text-success"><CheckCircle2 className="h-5 w-5" /></div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Active Staff</p>
              <p className="font-figures text-xl font-semibold">{activeCount} / {employees.length}</p>
            </div>
          </div>
        </Card>
        <Card className="glass-panel p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/12 text-info"><TrendingUp className="h-5 w-5" /></div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Avg. Performance</p>
              <p className="font-figures text-xl font-semibold">{avgPerformance}%</p>
            </div>
          </div>
        </Card>
        <Card className="glass-panel p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/12 text-primary"><Wallet className="h-5 w-5" /></div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Monthly Payroll</p>
              <p className="font-figures text-xl font-semibold">{currency(totalPayroll)}</p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="employee-data" className="mt-6">
        <TabsList>
          <TabsTrigger value="employee-data">Employee Data</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="salary">Salary</TabsTrigger>
          <TabsTrigger value="service-records">Service Records</TabsTrigger>
          <TabsTrigger value="assignments">Customer Assignments</TabsTrigger>
        </TabsList>

        {/* ---------------- Employee Data ---------------- */}
        <TabsContent value="employee-data">
          <Card className="glass-panel">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Staff Directory</CardTitle>
                <CardDescription>{filtered.length} of {employees.length} employees</CardDescription>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, role, department…" className="pl-8" />
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <button className="flex items-center gap-1" onClick={() => toggleSort("name")}>
                        Employee <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button className="flex items-center gap-1" onClick={() => toggleSort("department")}>
                        Department <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>
                      <button className="flex items-center gap-1" onClick={() => toggleSort("salary")}>
                        Salary <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar>
                            <AvatarFallback className="bg-primary/15 text-primary">{initials(e.name)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium leading-tight">{e.name}</p>
                            <p className="text-xs text-muted-foreground">{e.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{e.department}</TableCell>
                      <TableCell className="text-muted-foreground">{e.role}</TableCell>
                      <TableCell><Badge variant={statusVariant(e.status)}>{e.status}</Badge></TableCell>
                      <TableCell className="font-figures">{currency(e.salary)}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Attendance ---------------- */}
        <TabsContent value="attendance">
          <Card className="glass-panel">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Staff Attendance - Today</CardTitle>
                <CardDescription>2026-07-01 check-in / check-out log</CardDescription>
              </div>
              <Dialog open={markOpen} onOpenChange={setMarkOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline"><Plus className="h-4 w-4" /> Mark Assignment Attendance</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Mark Assignment Attendance</DialogTitle>
                    <DialogDescription>Log an employee's check-in for a field assignment.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3">
                    <div>
                      <Label>Employee *</Label>
                      <Select>
                        <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select employee" /></SelectTrigger>
                        <SelectContent>
                          {employees.map((e) => (
                            <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="chk-in">Check-in time</Label>
                        <Input id="chk-in" type="time" className="mt-1.5" />
                      </div>
                      <div>
                        <Label htmlFor="chk-out">Check-out time</Label>
                        <Input id="chk-out" type="time" className="mt-1.5" />
                      </div>
                    </div>
                    <div>
                      <Label>Status</Label>
                      <Select defaultValue="Present">
                        <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Present">Present</SelectItem>
                          <SelectItem value="Late">Late</SelectItem>
                          <SelectItem value="Absent">Absent</SelectItem>
                          <SelectItem value="Half-day">Half-day</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setMarkOpen(false)}>Cancel</Button>
                    <Button onClick={() => setMarkOpen(false)}>Save Attendance</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Check-in</TableHead>
                    <TableHead>Check-out</TableHead>
                    <TableHead>Hours</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendance.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="font-medium">{a.employee}</TableCell>
                      <TableCell className="font-figures">{a.checkIn}</TableCell>
                      <TableCell className="font-figures">{a.checkOut}</TableCell>
                      <TableCell className="font-figures">{a.hours.toFixed(1)}h</TableCell>
                      <TableCell>
                        <Badge variant={a.status === "Present" ? "success" : a.status === "Absent" ? "destructive" : "warning"}>
                          {a.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Performance ---------------- */}
        <TabsContent value="performance">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Performance Scorecards</CardTitle>
              <CardDescription>Composite score from assignment quality, punctuality, and customer feedback</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {employees.map((e) => (
                <div key={e.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Avatar className="h-8 w-8"><AvatarFallback className="bg-primary/15 text-primary text-xs">{initials(e.name)}</AvatarFallback></Avatar>
                      <div>
                        <p className="text-sm font-medium leading-tight">{e.name}</p>
                        <p className="text-xs text-muted-foreground">{e.role}</p>
                      </div>
                    </div>
                    <span className={cn("font-figures text-sm font-semibold", e.performance >= 85 ? "text-success" : e.performance >= 70 ? "text-warning" : "text-destructive")}>
                      {e.performance}%
                    </span>
                  </div>
                  <Progress value={e.performance} className="mt-3" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Salary ---------------- */}
        <TabsContent value="salary">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Salary Overview</CardTitle>
              <CardDescription>Monthly compensation by employee</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Base Salary</TableHead>
                    <TableHead>Performance Bonus</TableHead>
                    <TableHead className="text-right">Total Payable</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((e) => {
                    const bonus = e.performance >= 85 ? e.salary * 0.1 : 0;
                    return (
                      <TableRow key={e.id}>
                        <TableCell className="font-medium">{e.name}</TableCell>
                        <TableCell className="text-muted-foreground">{e.department}</TableCell>
                        <TableCell className="font-figures">{currency(e.salary)}</TableCell>
                        <TableCell className="font-figures text-success">{bonus ? `+${currency(bonus)}` : "-"}</TableCell>
                        <TableCell className="text-right font-figures font-semibold">{currency(e.salary + bonus)}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Service Records ---------------- */}
        <TabsContent value="service-records">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Service Records</CardTitle>
              <CardDescription>Promotions, awards, warnings, and training history</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {serviceRecords.map((r) => (
                <div key={r.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    r.event === "Award" && "bg-success/12 text-success",
                    r.event === "Warning" && "bg-destructive/12 text-destructive",
                    r.event === "Promotion" && "bg-primary/12 text-primary",
                    (r.event === "Training" || r.event === "Transfer") && "bg-info/12 text-info"
                  )}>
                    <Award className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium">{r.employee}</p>
                      <Badge variant="outline">{r.event}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.description}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{r.date}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------------- Customer Assignments ---------------- */}
        <TabsContent value="assignments">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle>Customer Assignment History</CardTitle>
              <CardDescription>Which staff members are linked to which customer accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Since</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerAssignmentLinks.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">{c.employee}</TableCell>
                      <TableCell>{c.customer}</TableCell>
                      <TableCell className="text-muted-foreground">{c.role}</TableCell>
                      <TableCell className="font-figures">{c.since}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
