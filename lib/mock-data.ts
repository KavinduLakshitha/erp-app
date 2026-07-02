// -----------------------------------------------------------------------
// Centralized mock data for the OrbitPoint ERP demo.
// In a real deployment, each of these would come from an API/DB call.
// -----------------------------------------------------------------------

export type CustomerType = "regular" | "corporate";

export interface Customer {
  id: string;
  name: string;
  type: CustomerType;
  email: string;
  phone: string;
  meritPoints: number;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
  joined: string;
  status: "active" | "inactive";
  lifetimeValue: number;
}

export const customers: Customer[] = [
  { id: "CUS-1001", name: "Amara Fernando", type: "regular", email: "amara.f@mail.com", phone: "+94 71 234 5678", meritPoints: 1240, tier: "Gold", joined: "2023-02-14", status: "active", lifetimeValue: 8200 },
  { id: "CUS-1002", name: "Nadeesha Perera", type: "regular", email: "nadeesha.p@mail.com", phone: "+94 77 345 1290", meritPoints: 320, tier: "Bronze", joined: "2024-06-01", status: "active", lifetimeValue: 1450 },
  { id: "CUS-1003", name: "Colombo Textiles Ltd.", type: "corporate", email: "accounts@colombotextiles.lk", phone: "+94 11 245 9981", meritPoints: 5600, tier: "Platinum", joined: "2021-11-09", status: "active", lifetimeValue: 92500 },
  { id: "CUS-1004", name: "Kavindu Silva", type: "regular", email: "kavindu.s@mail.com", phone: "+94 76 981 2245", meritPoints: 80, tier: "Bronze", joined: "2025-01-20", status: "inactive", lifetimeValue: 320 },
  { id: "CUS-1005", name: "Horizon Logistics (Pvt) Ltd", type: "corporate", email: "ops@horizonlog.lk", phone: "+94 11 500 2200", meritPoints: 3100, tier: "Gold", joined: "2022-08-03", status: "active", lifetimeValue: 41200 },
  { id: "CUS-1006", name: "Ishara Jayasuriya", type: "regular", email: "ishara.j@mail.com", phone: "+94 70 112 4432", meritPoints: 940, tier: "Silver", joined: "2023-09-27", status: "active", lifetimeValue: 5100 },
  { id: "CUS-1007", name: "Serendib Hotels Group", type: "corporate", email: "procurement@serendibhotels.lk", phone: "+94 11 788 3344", meritPoints: 7800, tier: "Platinum", joined: "2020-03-15", status: "active", lifetimeValue: 154300 },
];

export const feedback = [
  { id: "FB-01", customer: "Amara Fernando", rating: 5, comment: "Fast service, staff were excellent.", date: "2026-06-28" },
  { id: "FB-02", customer: "Colombo Textiles Ltd.", rating: 4, comment: "Great turnaround but billing was delayed.", date: "2026-06-24" },
  { id: "FB-03", customer: "Ishara Jayasuriya", rating: 3, comment: "Average experience, room for improvement.", date: "2026-06-20" },
];

// -------------------------- CRM -----------------------------------------

export interface CallRecord {
  id: string;
  customer: string;
  type: "Inbound" | "Outbound";
  purpose: string;
  outcome: "Interested" | "Follow-up" | "Closed" | "No answer";
  agent: string;
  date: string;
  duration: string;
  notes: string;
}

export const callRecords: CallRecord[] = [
  { id: "CALL-501", customer: "Amara Fernando", type: "Outbound", purpose: "Renewal reminder", outcome: "Interested", agent: "Sanduni R.", date: "2026-07-01", duration: "4m 12s", notes: "Wants a callback next week." },
  { id: "CALL-502", customer: "Horizon Logistics (Pvt) Ltd", type: "Inbound", purpose: "Invoice query", outcome: "Follow-up", agent: "Dinuka W.", date: "2026-06-30", duration: "9m 40s", notes: "Escalated to accounts team." },
  { id: "CALL-503", customer: "Kavindu Silva", type: "Outbound", purpose: "Win-back offer", outcome: "No answer", agent: "Sanduni R.", date: "2026-06-29", duration: "0m 0s", notes: "Retry tomorrow AM." },
  { id: "CALL-504", customer: "Serendib Hotels Group", type: "Inbound", purpose: "Contract negotiation", outcome: "Closed", agent: "Ruwan P.", date: "2026-06-27", duration: "22m 05s", notes: "Signed annual contract." },
];

export interface Reminder {
  id: string;
  title: string;
  customer: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "Closed";
  assignee: string;
}

export const reminders: Reminder[] = [
  { id: "REM-11", title: "Send Q3 proposal", customer: "Colombo Textiles Ltd.", dueDate: "2026-07-04", priority: "High", status: "Open", assignee: "Sanduni R." },
  { id: "REM-12", title: "Follow up on invoice #4521", customer: "Horizon Logistics (Pvt) Ltd", dueDate: "2026-07-03", priority: "Medium", status: "Open", assignee: "Dinuka W." },
  { id: "REM-13", title: "Birthday greeting call", customer: "Ishara Jayasuriya", dueDate: "2026-07-10", priority: "Low", status: "Open", assignee: "Ruwan P." },
  { id: "REM-14", title: "Confirm renewal terms", customer: "Serendib Hotels Group", dueDate: "2026-06-29", priority: "High", status: "Closed", assignee: "Ruwan P." },
];

// -------------------------- HR --------------------------------------------

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  status: "Active" | "On Leave" | "Terminated";
  joinDate: string;
  salary: number;
  performance: number; // 0-100
}

export const employees: Employee[] = [
  { id: "EMP-201", name: "Sanduni Ranasinghe", role: "CRM Lead", department: "Customer Relations", email: "sanduni.r@orbitpoint.com", status: "Active", joinDate: "2022-01-10", salary: 145000, performance: 92 },
  { id: "EMP-202", name: "Dinuka Wickramasinghe", role: "Support Agent", department: "Customer Relations", email: "dinuka.w@orbitpoint.com", status: "Active", joinDate: "2023-04-22", salary: 98000, performance: 81 },
  { id: "EMP-203", name: "Ruwan Perera", role: "Account Manager", department: "Sales", email: "ruwan.p@orbitpoint.com", status: "On Leave", joinDate: "2021-09-05", salary: 165000, performance: 88 },
  { id: "EMP-204", name: "Hasini Gunasekara", role: "Field Technician", department: "Operations", email: "hasini.g@orbitpoint.com", status: "Active", joinDate: "2024-02-18", salary: 87000, performance: 76 },
  { id: "EMP-205", name: "Chamod Bandara", role: "Warehouse Supervisor", department: "Inventory", email: "chamod.b@orbitpoint.com", status: "Active", joinDate: "2020-11-30", salary: 112000, performance: 84 },
  { id: "EMP-206", name: "Tharushi Silva", role: "Field Technician", department: "Operations", email: "tharushi.s@orbitpoint.com", status: "Terminated", joinDate: "2022-07-14", salary: 84000, performance: 55 },
];

export interface AttendanceRecord {
  id: string;
  employee: string;
  date: string;
  checkIn: string;
  checkOut: string;
  hours: number;
  status: "Present" | "Late" | "Absent" | "Half-day";
}

export const attendance: AttendanceRecord[] = [
  { id: "ATT-1", employee: "Sanduni Ranasinghe", date: "2026-07-01", checkIn: "08:58", checkOut: "17:32", hours: 8.6, status: "Present" },
  { id: "ATT-2", employee: "Dinuka Wickramasinghe", date: "2026-07-01", checkIn: "09:20", checkOut: "17:40", hours: 8.3, status: "Late" },
  { id: "ATT-3", employee: "Hasini Gunasekara", date: "2026-07-01", checkIn: "-", checkOut: "-", hours: 0, status: "Absent" },
  { id: "ATT-4", employee: "Chamod Bandara", date: "2026-07-01", checkIn: "08:55", checkOut: "13:00", hours: 4.1, status: "Half-day" },
  { id: "ATT-5", employee: "Ruwan Perera", date: "2026-07-01", checkIn: "09:01", checkOut: "17:29", hours: 8.5, status: "Present" },
];

export interface ServiceRecord {
  id: string;
  employee: string;
  event: "Promotion" | "Warning" | "Award" | "Transfer" | "Training";
  description: string;
  date: string;
}

export const serviceRecords: ServiceRecord[] = [
  { id: "SVC-1", employee: "Sanduni Ranasinghe", event: "Promotion", description: "Promoted to CRM Lead", date: "2025-03-01" },
  { id: "SVC-2", employee: "Ruwan Perera", event: "Award", description: "Top Account Manager Q1", date: "2026-04-10" },
  { id: "SVC-3", employee: "Tharushi Silva", event: "Warning", description: "Repeated attendance issues", date: "2026-01-22" },
  { id: "SVC-4", employee: "Hasini Gunasekara", event: "Training", description: "Completed HVAC certification", date: "2026-05-15" },
];

export interface CustomerAssignmentLink {
  id: string;
  employee: string;
  customer: string;
  role: string;
  since: string;
}

export const customerAssignmentLinks: CustomerAssignmentLink[] = [
  { id: "CAL-1", employee: "Ruwan Perera", customer: "Serendib Hotels Group", role: "Account Manager", since: "2022-09-01" },
  { id: "CAL-2", employee: "Sanduni Ranasinghe", customer: "Colombo Textiles Ltd.", role: "Relationship Lead", since: "2023-02-14" },
  { id: "CAL-3", employee: "Dinuka Wickramasinghe", customer: "Horizon Logistics (Pvt) Ltd", role: "Support Contact", since: "2024-06-01" },
];

// -------------------------- Assignments -----------------------------------

export interface Assignment {
  id: string;
  title: string;
  customer: string;
  assignee: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled";
  dueDate: string;
  location: string;
}

export const assignments: Assignment[] = [
  { id: "ASG-3001", title: "Quarterly HVAC Maintenance", customer: "Serendib Hotels Group", assignee: "Hasini Gunasekara", priority: "High", status: "In Progress", dueDate: "2026-07-05", location: "Colombo 03" },
  { id: "ASG-3002", title: "Inventory Reconciliation", customer: "Colombo Textiles Ltd.", assignee: "Chamod Bandara", priority: "Medium", status: "Scheduled", dueDate: "2026-07-08", location: "Katunayake" },
  { id: "ASG-3003", title: "Fleet Inspection", customer: "Horizon Logistics (Pvt) Ltd", assignee: "Tharushi Silva", priority: "Urgent", status: "Scheduled", dueDate: "2026-07-03", location: "Peliyagoda" },
  { id: "ASG-3004", title: "Onboarding Site Survey", customer: "Amara Fernando", assignee: "Hasini Gunasekara", priority: "Low", status: "Completed", dueDate: "2026-06-27", location: "Nugegoda" },
  { id: "ASG-3005", title: "Contract Renewal Visit", customer: "Serendib Hotels Group", assignee: "Ruwan Perera", priority: "High", status: "Cancelled", dueDate: "2026-06-25", location: "Galle Face" },
];

// -------------------------- Sales & Expenses --------------------------------

export interface JournalEntry {
  id: string;
  date: string;
  account: string;
  description: string;
  type: "Debit" | "Credit";
  amount: number;
  category: "Revenue" | "Expense" | "Asset" | "Liability";
}

export const journalEntries: JournalEntry[] = [
  { id: "JRN-9001", date: "2026-06-30", account: "Sales Revenue", description: "Corporate service contract - Serendib Hotels", type: "Credit", amount: 18500, category: "Revenue" },
  { id: "JRN-9002", date: "2026-06-29", account: "Office Supplies", description: "Quarterly stationery order", type: "Debit", amount: 640, category: "Expense" },
  { id: "JRN-9003", date: "2026-06-28", account: "Vehicle Maintenance", description: "Fleet service - 3 vans", type: "Debit", amount: 1250, category: "Expense" },
  { id: "JRN-9004", date: "2026-06-27", account: "Sales Revenue", description: "Regular customer batch invoicing", type: "Credit", amount: 6200, category: "Revenue" },
  { id: "JRN-9005", date: "2026-06-26", account: "Equipment", description: "New diagnostic tool purchase", type: "Debit", amount: 3200, category: "Asset" },
];

export interface PaymentReminder {
  id: string;
  customer: string;
  invoiceId: string;
  amount: number;
  dueDate: string;
  status: "Upcoming" | "Overdue" | "Paid";
}

export const paymentReminders: PaymentReminder[] = [
  { id: "PR-1", customer: "Colombo Textiles Ltd.", invoiceId: "INV-4521", amount: 12400, dueDate: "2026-07-06", status: "Upcoming" },
  { id: "PR-2", customer: "Horizon Logistics (Pvt) Ltd", invoiceId: "INV-4498", amount: 5600, dueDate: "2026-06-28", status: "Overdue" },
  { id: "PR-3", customer: "Serendib Hotels Group", invoiceId: "INV-4560", amount: 18500, dueDate: "2026-07-12", status: "Upcoming" },
  { id: "PR-4", customer: "Amara Fernando", invoiceId: "INV-4471", amount: 640, dueDate: "2026-06-20", status: "Paid" },
];

// -------------------------- Inventory ---------------------------------------

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  reorderLevel: number;
  unitCost: number;
  location: string;
}

export const inventoryItems: InventoryItem[] = [
  { id: "INV-01", name: "HVAC Filter Cartridge", sku: "HVAC-FC-220", category: "HVAC Parts", quantity: 148, reorderLevel: 50, unitCost: 12.5, location: "Warehouse A" },
  { id: "INV-02", name: "Diagnostic Scanner", sku: "TOOL-DS-004", category: "Tools", quantity: 6, reorderLevel: 4, unitCost: 480, location: "Warehouse B" },
  { id: "INV-03", name: "Copper Piping (10m)", sku: "PIPE-CU-010", category: "Materials", quantity: 22, reorderLevel: 30, unitCost: 64, location: "Warehouse A" },
  { id: "INV-04", name: "Safety Harness", sku: "SAFE-HN-011", category: "Safety Equipment", quantity: 40, reorderLevel: 15, unitCost: 38, location: "Warehouse C" },
  { id: "INV-05", name: "Industrial Lubricant (5L)", sku: "LUBE-IL-005", category: "Consumables", quantity: 9, reorderLevel: 12, unitCost: 22, location: "Warehouse A" },
];

export interface InventoryTransaction {
  id: string;
  item: string;
  type: "Inbound" | "Outbound" | "Adjustment";
  quantity: number;
  date: string;
  reference: string;
  handledBy: string;
}

export const inventoryTransactions: InventoryTransaction[] = [
  { id: "TXN-701", item: "HVAC Filter Cartridge", type: "Outbound", quantity: 12, date: "2026-07-01", reference: "ASG-3001", handledBy: "Hasini Gunasekara" },
  { id: "TXN-702", item: "Copper Piping (10m)", type: "Inbound", quantity: 40, date: "2026-06-29", reference: "PO-2291", handledBy: "Chamod Bandara" },
  { id: "TXN-703", item: "Industrial Lubricant (5L)", type: "Outbound", quantity: 5, date: "2026-06-28", reference: "ASG-3002", handledBy: "Chamod Bandara" },
  { id: "TXN-704", item: "Diagnostic Scanner", type: "Adjustment", quantity: -1, date: "2026-06-27", reference: "AUDIT-06", handledBy: "Chamod Bandara" },
];

// -------------------------- Reports -----------------------------------------

export const reportMetrics = {
  totalInvoiced: 186400,
  totalPaid: 152300,
  delayedPayments: 5600,
  staff: { active: 5, assigned: 4, available: 1 },
  assets: 248000,
  liabilities: 96500,
  revenueThisMonth: 42300,
  revenueLastMonth: 36800,
};

export const topSellingItems = [
  { name: "HVAC Filter Cartridge", unitsSold: 412, revenue: 5150 },
  { name: "Diagnostic Service Package", unitsSold: 88, revenue: 26400 },
  { name: "Copper Piping (10m)", unitsSold: 130, revenue: 8320 },
  { name: "Annual Maintenance Contract", unitsSold: 24, revenue: 57600 },
];

export const monthlyRevenue = [
  { month: "Feb", revenue: 28100 },
  { month: "Mar", revenue: 31200 },
  { month: "Apr", revenue: 29800 },
  { month: "May", revenue: 35400 },
  { month: "Jun", revenue: 36800 },
  { month: "Jul", revenue: 42300 },
];
