"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/components/providers/dialog-provider";
import LocationForm from "./location_form";

export default function OpenLocationDialog() {
  const { openDialog } = useDialog();

  return (
    <Button
      size="sm"
      onClick={() =>
        openDialog({
          title: "ایجاد دکان جدید",
          description: "اطلاعات دکان جدید را وارد کنید",
          content: <LocationForm />,
          className: "max-w-4xl p-0",
        })
      }
    >
      <Plus className="ms-1 h-4 w-4" />
      دکان جدید
    </Button>
  );
}
