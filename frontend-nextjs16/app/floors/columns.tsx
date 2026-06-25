"use client";

import { Pencil, Trash2 } from "lucide-react";
import { ColumnDef, Row } from "@tanstack/react-table";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useDialog } from "@/components/providers/dialog-provider";
import { ConfirmDialog } from "@/components/confirm-dialog";
// import FloorForm from "@/components/floor-form";
import { useDeleteCrud } from "@/lib/hooks/use-crud-mutations";
import { floorService } from "@/services/floor.service";
import { Floor } from "../types/floor";
import FloorForm from "@/components/shared/forms/floor-form";

function CellActions({ row }: { row: Row<Floor> }) {
  const { openDialog } = useDialog();
  const router = useRouter();
  const { mutateAsync, isPending } = useDeleteCrud(
    (id) => floorService.remove(id),
    ["floors"],
    { success: "با موفقیت حذف شد", error: "خطا در حذف طبقه" }
  );
  const floor = row.original;

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        onClick={() =>
          openDialog({
            title: "ویرایش طبقه",
            description: "اطلاعات طبقه را ویرایش کنید",
            content: <FloorForm floor={floor} />,
            className: "max-w-3xl p-0",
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
        title={`حذف ${floor.name}`}
        description="آیا از حذف این طبقه مطمئن هستید؟ این اقدام قابل بازگشت نیست."
        confirmLabel="حذف"
        variant="destructive"
        onConfirm={async () => {
          await mutateAsync(floor.id);
          router.refresh();
        }}
      />
    </div>
  );
}

export const columns: ColumnDef<Floor>[] = [
  {
    accessorKey: "name",
    header: "نام طبقه",
  },
  {
    accessorKey: "floorPosition",
    header: "موقعیت",
  },
  {
    accessorKey: "displayOrder",
    header: "ترتیب نمایش",
  },
  {
    accessorKey: "description",
    header: "توضیحات",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {row.original.description ?? "—"}
      </span>
    ),
  },
  {
    id: "actions",
    header: "عملیات",
    cell: ({ row }) => <CellActions row={row} />,
  },
];
