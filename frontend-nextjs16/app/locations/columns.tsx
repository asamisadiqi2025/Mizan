"use client";

import { Pencil, Trash2 } from "lucide-react";
import { ColumnDef, Row } from "@tanstack/react-table";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useDialog } from "@/components/providers/dialog-provider";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { StatusBadge } from "@/components/status-badge";
import { useDeleteCrud } from "@/lib/hooks/use-crud-mutations";
import { locationService } from "@/services/location.service";
import { Location } from "@/app/types/location";
import { formatNumber, formatCurrency } from "@/lib/persian";
import LocationForm from "@/components/shared/forms/location_form";

function CellActions({ row }: { row: Row<Location> }) {
  const { openDialog } = useDialog();
  const router = useRouter();
  const { mutateAsync, isPending } = useDeleteCrud(
    (id) => locationService.remove(id),
    ["locations"],
    { success: "دکان با موفقیت حذف شد", error: "خطا در حذف دکان" }
  );
  const location = row.original;

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        onClick={() =>
          openDialog({
            title: "ویرایش دکان",
            description: "اطلاعات دکان را ویرایش کنید",
            content: <LocationForm location={location} />,
            className: "max-w-4xl p-0",
          })
        }
      >
        <Pencil className="h-4 w-4" />
      </Button>

      <ConfirmDialog
        trigger={
          <Button variant="ghost" size="icon" disabled={isPending}>
            <Trash2 className="h-4 w-4" />
          </Button>
        }
        title={`حذف ${location.locationCode}`}
        description="آیا از حذف این دکان مطمئن هستید؟ این عملیات قابل بازگشت نیست."
        confirmLabel="حذف"
        variant="destructive"
        onConfirm={async () => {
          await mutateAsync(location.id);
          router.refresh();
        }}
      />
    </div>
  );
}

export const columns: ColumnDef<Location>[] = [
  {
    accessorKey: "locationCode",
    header: "کد دکان",
  },
  {
    accessorKey: "locationNumber",
    header: "شماره دکان",
  },
  {
    accessorKey: "floor",
    header: "طبقه",
    cell: ({ row }) => row.original.floor?.name ?? "—",
  },
  {
    accessorKey: "category",
    header: "کتگوری",
    cell: ({ row }) => row.original.category?.name ?? "—",
  },
  {
    accessorKey: "rentAmount",
    header: "کرایه",
    cell: ({ row }) => formatCurrency(row.original.rentAmount),
  },
  {
    accessorKey: "areaInSquareMeters",
    header: "مساحت",
    cell: ({ row }) => `${formatNumber(row.original.areaInSquareMeters)} m²`,
  },
  {
    accessorKey: "status",
    header: "وضعیت",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    id: "actions",
    header: "عملیات",
    cell: ({ row }) => <CellActions row={row} />,
  },
];
