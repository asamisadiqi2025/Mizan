"use client";

import { Pencil, Trash2 } from "lucide-react";
import { ColumnDef, Row } from "@tanstack/react-table";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useDialog } from "@/components/providers/dialog-provider";
import { ConfirmDialog } from "@/components/confirm-dialog";

import { useDeleteCrud } from "@/lib/hooks/use-crud-mutations";
import { shopCategoryService } from "@/services/shop-category.service";


import { ShopCategory } from "../types/shop_category";
import ShopCategoryForm from "@/components/shared/forms/shop_category_form";

/* =========================
   ACTIONS CELL
========================= */
function CellActions({ row }: { row: Row<ShopCategory> }) {
  const { openDialog } = useDialog();
  const router = useRouter();

  const { mutateAsync, isPending } = useDeleteCrud(
    (id) => shopCategoryService.remove(id),
    ["shop-categories"],
    {
      success: "دسته‌بندی با موفقیت حذف شد",
      error: "خطا در حذف دسته‌بندی",
    }
  );

  const category = row.original;

  return (
    <div className="flex items-center gap-1">
      {/* EDIT */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() =>
          openDialog({
            title: "ویرایش دسته‌بندی",
            description: "اطلاعات دسته‌بندی را ویرایش کنید",
            content: (
              <ShopCategoryForm shopCategory={category} />
            ),
            className: "max-w-3xl p-0",
          })
        }
      >
        <Pencil className="h-4 w-4" />
      </Button>

      {/* DELETE */}
      <ConfirmDialog
        trigger={
          <Button
            variant="ghost"
            size="icon"
            disabled={isPending}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        }
        title={`حذف ${category.name}`}
        description="آیا از حذف این دسته‌بندی مطمئن هستید؟ این عملیات قابل بازگشت نیست."
        confirmLabel="حذف"
        variant="destructive"
        onConfirm={async () => {
          await mutateAsync(category.id);
          router.refresh();
        }}
      />
    </div>
  );
}

/* =========================
   COLUMNS
========================= */
export const columns: ColumnDef<ShopCategory>[] = [
  {
    accessorKey: "name",
    header: "نام کتگوری",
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