"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/components/providers/dialog-provider";
import ShopCategoryForm from "./shop_category_form";

export default function OpenShopCategoryDialog() {
  const { openDialog } = useDialog();

  return (
    <Button
      size="sm"
      onClick={() =>
        openDialog({
          title: "ایجاد کتگوری جدید",
          description: "اطلاعات کتگوری جدید را وارد کنید",
          content: <ShopCategoryForm />,
          className: "max-w-3xl p-0",
        })
      }
    >
      <Plus className="ms-1 h-4 w-4" />
      کتگوری جدید
    </Button>
  );
}