"use client";

import { useState } from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { buildReportSnapshot } from "@/lib/report-snapshot";
import { downloadReportExcel, downloadReportPdf } from "@/lib/report-export";

export function ReportDownloadMenu() {
  const [exporting, setExporting] = useState<"pdf" | "excel" | null>(null);

  async function handleExport(format: "pdf" | "excel") {
    setExporting(format);
    try {
      const snapshot = buildReportSnapshot();
      if (format === "pdf") {
        downloadReportPdf(snapshot);
      } else {
        downloadReportExcel(snapshot);
      }
    } finally {
      setExporting(null);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={exporting !== null}>
          <Download className="h-4 w-4" />
          {exporting ? "Exporting…" : "Download Report"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Export format</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleExport("pdf")} disabled={exporting !== null}>
          <FileText className="h-4 w-4" />
          Download as PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport("excel")} disabled={exporting !== null}>
          <FileSpreadsheet className="h-4 w-4" />
          Download as Excel
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
