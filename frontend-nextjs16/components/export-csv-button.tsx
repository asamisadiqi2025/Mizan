"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { useSearchParams } from "next/navigation";

interface Column {
  header: string;
  accessorKey: string;
}

interface ExportCsvButtonProps {
  filename?: string;
  columns: Column[];
  fetchUrl: string;
}

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object") {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

function escapeCsv(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export default function ExportCsvButton({
  filename = "export.csv",
  columns,
  fetchUrl,
}: ExportCsvButtonProps) {
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();

  async function handleExport() {
    setLoading(true);
    try {
      const search = searchParams.get("search") ?? "";
      const url = search ? `${fetchUrl}?search=${encodeURIComponent(search)}` : fetchUrl;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch export data");

      const data: Record<string, unknown>[] = await res.json();

      const headerRow = columns.map((c) => escapeCsv(c.header)).join(",");
      const dataRows = data.map((row) =>
        columns.map((c) => escapeCsv(String(getNestedValue(row, c.accessorKey) ?? ""))).join(",")
      );

      const bom = "\uFEFF";
      const csv = bom + [headerRow, ...dataRows].join("\r\n");

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (err) {
      console.error("CSV export failed:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={handleExport} disabled={loading}>
      <FileDown className="ms-1 h-4 w-4" />
      {loading ? "در حال خروجی..." : "خروجی CSV"}
    </Button>
  );
}
