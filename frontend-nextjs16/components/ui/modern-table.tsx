"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type Column<T> = {
  key: keyof T | string;
  header: string;
  render?: (row: T, index: number) => React.ReactNode;
  className?: string;
};

interface ModernTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  emptyText?: string;
}

export function ModernTable<T>({
  data,
  columns,
  loading,
  emptyText = "داده‌ای یافت نشد",
}: ModernTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border bg-white dark:bg-zinc-900">
      <table className="w-full min-w-[700px] border-collapse">
        {/* HEADER */}
        <thead className="sticky top-0 z-10 bg-zinc-100 dark:bg-zinc-800">
          <tr>
            {columns.map((col, i) => (
              <th
                key={i}
                className={cn(
                  "text-right text-sm font-semibold p-3 border-b",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="p-6 text-center">
                در حال بارگذاری...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="p-6 text-center text-gray-500">
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b hover:bg-zinc-50 dark:hover:bg-zinc-800 transition"
              >
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="p-3 text-sm">
                    {col.render
                      ? col.render(row, rowIndex)
                      : // @ts-ignore
                        row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}