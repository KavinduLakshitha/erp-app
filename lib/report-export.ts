import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import type { ReportSnapshot } from "@/lib/report-snapshot";
import { currency } from "@/lib/utils";

type PdfWithAutoTable = jsPDF & { lastAutoTable: { finalY: number } };

function reportFilename(ext: "pdf" | "xlsx") {
  const date = new Date().toISOString().slice(0, 10);
  return `business-report-${date}.${ext}`;
}

function sectionTable(doc: jsPDF, startY: number, title: string, head: string[], body: (string | number)[][]) {
  doc.setFontSize(12);
  doc.text(title, 14, startY);
  autoTable(doc, {
    startY: startY + 4,
    head: [head],
    body,
    theme: "striped",
    styles: { fontSize: 9 },
    headStyles: { fillColor: [217, 124, 6] as [number, number, number] },
  });
  return (doc as PdfWithAutoTable).lastAutoTable.finalY + 12;
}

export function downloadReportPdf(snapshot: ReportSnapshot) {
  const doc = new jsPDF();
  const generated = snapshot.generatedAt.toLocaleString();

  doc.setFontSize(18);
  doc.text("Business Reports Dashboard", 14, 20);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated: ${generated}`, 14, 28);
  doc.setTextColor(0);

  let y = sectionTable(
    doc,
    36,
    "Financial Summary",
    ["Metric", "Value"],
    snapshot.financial.map((row) => [row.label, row.formatted])
  );

  y = sectionTable(
    doc,
    y,
    "Balance Sheet",
    ["Metric", "Value"],
    snapshot.balanceSheet.map((row) => [row.label, row.formatted])
  );

  y = sectionTable(
    doc,
    y,
    "Staff Status",
    ["Status", "Count"],
    snapshot.staff.map((row) => [row.label, row.value])
  );

  if (y > 240) {
    doc.addPage();
    y = 20;
  }

  y = sectionTable(
    doc,
    y,
    "Top Selling Items",
    ["Rank", "Item", "Units Sold", "Revenue"],
    snapshot.topSellingItems.map((row) => [row.rank, row.name, row.unitsSold, currency(row.revenue)])
  );

  if (y > 240) {
    doc.addPage();
    y = 20;
  }

  sectionTable(
    doc,
    y,
    "Monthly Revenue",
    ["Month", "Revenue"],
    snapshot.monthlyRevenue.map((row) => [row.month, currency(row.revenue)])
  );

  doc.save(reportFilename("pdf"));
}

export function downloadReportExcel(snapshot: ReportSnapshot) {
  const wb = XLSX.utils.book_new();
  const generated = snapshot.generatedAt.toLocaleString();

  const summarySheet = XLSX.utils.aoa_to_sheet([
    ["Business Reports Dashboard"],
    ["Generated", generated],
    [],
    ["Financial Summary"],
    ["Metric", "Value (LKR)"],
    ...snapshot.financial.map((row) => [row.label, row.value]),
    [],
    ["Balance Sheet"],
    ["Metric", "Value"],
    ...snapshot.balanceSheet.map((row) => [row.label, row.value]),
  ]);
  XLSX.utils.book_append_sheet(wb, summarySheet, "Summary");

  const staffSheet = XLSX.utils.json_to_sheet(
    snapshot.staff.map((row) => ({ Status: row.label, Count: row.value }))
  );
  XLSX.utils.book_append_sheet(wb, staffSheet, "Staff");

  const itemsSheet = XLSX.utils.json_to_sheet(
    snapshot.topSellingItems.map((row) => ({
      Rank: row.rank,
      Item: row.name,
      "Units Sold": row.unitsSold,
      "Revenue (LKR)": row.revenue,
    }))
  );
  XLSX.utils.book_append_sheet(wb, itemsSheet, "Top Items");

  const revenueSheet = XLSX.utils.json_to_sheet(
    snapshot.monthlyRevenue.map((row) => ({
      Month: row.month,
      "Revenue (LKR)": row.revenue,
    }))
  );
  XLSX.utils.book_append_sheet(wb, revenueSheet, "Monthly Revenue");

  XLSX.writeFile(wb, reportFilename("xlsx"));
}
