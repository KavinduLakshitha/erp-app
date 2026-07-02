"use client";
import * as React from "react";
import { Search, Star, Gift, Users2, TrendingUp } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { customers, feedback } from "@/lib/mock-data";
import { currency, initials } from "@/lib/utils";
import { LedgerRow } from "@/components/modules/ledger-row";

function tierVariant(tier: string) {
  if (tier === "Platinum") return "info" as const;
  if (tier === "Gold") return "warning" as const;
  if (tier === "Silver") return "secondary" as const;
  return "outline" as const;
}

export default function CustomerPage() {
  const [query, setQuery] = React.useState("");
  const regular = customers.filter((c) => c.type === "regular" && c.name.toLowerCase().includes(query.toLowerCase()));
  const corporate = customers.filter((c) => c.type === "corporate" && c.name.toLowerCase().includes(query.toLowerCase()));

  function CustomerTable({ list }: { list: typeof customers }) {
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Tier</TableHead>
            <TableHead>Merit Points</TableHead>
            <TableHead>Lifetime Value</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {list.map((c) => (
            <TableRow key={c.id}>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <Avatar><AvatarFallback className="bg-primary/15 text-primary">{initials(c.name)}</AvatarFallback></Avatar>
                  <div>
                    <p className="font-medium leading-tight">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.id}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground">{c.email}</TableCell>
              <TableCell><Badge variant={tierVariant(c.tier)}>{c.tier}</Badge></TableCell>
              <TableCell className="font-figures">{c.meritPoints.toLocaleString()}</TableCell>
              <TableCell className="font-figures">{currency(c.lifetimeValue)}</TableCell>
              <TableCell>
                <Badge variant={c.status === "active" ? "success" : "outline"}>{c.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  return (
    <PageShell title="Customer Management" description="Regular and corporate accounts, merit program, and feedback." eyebrow="MODULE / CUSTOMERS">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px] pt-2">
        <Card>
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Accounts</CardTitle>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search customers…" className="pl-8" />
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="regular">
              <TabsList>
                <TabsTrigger value="regular">Regular Customers ({regular.length})</TabsTrigger>
                <TabsTrigger value="corporate">Corporate Customers ({corporate.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="regular"><CustomerTable list={regular} /></TabsContent>
              <TabsContent value="corporate"><CustomerTable list={corporate} /></TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Gift className="h-4 w-4 text-primary" /> Merit System Configuration</CardTitle>
              <CardDescription>Points-to-tier thresholds</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[{ tier: "Bronze", min: 0 }, { tier: "Silver", min: 500 }, { tier: "Gold", min: 1000 }, { tier: "Platinum", min: 3000 }].map((t) => (
                <div key={t.tier} className="flex items-center justify-between text-sm">
                  <Badge variant={tierVariant(t.tier)}>{t.tier}</Badge>
                  <span className="font-figures text-muted-foreground">{t.min.toLocaleString()}+ pts</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> Customer Feedback</CardTitle>
              <CardDescription>Latest ratings</CardDescription>
            </CardHeader>
            <CardContent className="px-4 pb-2">
              {feedback.map((f, i, arr) => (
                <LedgerRow
                  key={f.id}
                  date={f.date || ""}
                  description={`${f.customer}: "${f.comment}"`}
                  amount={f.rating}
                  amountColor="default"
                  badge={`${f.rating} Stars`}
                  badgeVariant="secondary"
                  isLast={i === arr.length - 1}
                />
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Users2 className="h-4 w-4 text-primary" /> Customer Overview</CardTitle>
              <CardDescription>Account health snapshot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Active accounts</span>
                  <span className="font-figures">{customers.filter((c) => c.status === "active").length}/{customers.length}</span>
                </div>
                <Progress value={(customers.filter((c) => c.status === "active").length / customers.length) * 100} />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/12 text-info"><TrendingUp className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Avg. Lifetime Value</p>
                  <p className="font-figures text-xl font-semibold">{currency(Math.round(customers.reduce((s, c) => s + c.lifetimeValue, 0) / customers.length))}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
