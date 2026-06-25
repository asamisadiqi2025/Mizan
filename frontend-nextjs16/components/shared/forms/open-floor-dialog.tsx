"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/components/providers/dialog-provider";
import FloorForm from "./floor-form";
// import FloorForm from "@/components/floor-form";

export default function OpenFloorDialog() {
  const { openDialog } = useDialog();

  return (
    <Button
      size="sm"
      onClick={() =>
        openDialog({
          title: "ایجاد طبقه",
          description: "اطلاعات طبقه جدید را وارد کنید",
          content: <FloorForm />,
          className: "max-w-3xl p-0",
        })
      }
    >
      <Plus className="ms-1 h-4 w-4" />
      طبقه جدید
    </Button>
  );
}