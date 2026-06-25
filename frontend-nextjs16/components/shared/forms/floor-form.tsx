"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";


import { useDialog } from "@/components/providers/dialog-provider";
import { useCreateCrud, useUpdateCrud } from "@/lib/hooks/use-crud-mutations";
import { floorService } from "@/services/floor.service";
import { FloorFormValues, floorSchema } from "@/app/schemas/floor.schema";
import { Floor } from "@/app/types/floor";
import { FormCard } from "@/components/info-grid";
import { Button } from "@/components/ui/button";
// import { Label } from "radix-ui";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface FloorFormProps {
  floor?: Floor;
}

export default function FloorForm({ floor }: FloorFormProps) {
  const { closeDialog } = useDialog();
  const router = useRouter();
  const isEditing = !!floor;

  const createMutation = useCreateCrud<FloorFormValues>(
    (data) => floorService.create(data),
    ["floors"],
    { success: "با موفقیت اضافه شد", error: "خطا در ثبت طبقه" }
  );

  const updateMutation = useUpdateCrud<FloorFormValues>(
    ({ id, data }) => floorService.update(id, data),
    ["floors"],
    { success: "با موفقیت ویرایش شد", error: "خطا در ویرایش طبقه" }
  );

  const mutation = isEditing ? updateMutation : createMutation;

  const form = useForm<FloorFormValues>({
    resolver: zodResolver(floorSchema),
    defaultValues: {
      name: floor?.name ?? "",
      floorPosition: floor?.floorPosition ?? "",
      displayOrder: floor?.displayOrder ?? 0,
      description: floor?.description ?? "",
    },
  });

  const {
    formState: { errors },
  } = form;

  const onSubmit = async (data: FloorFormValues) => {
    if (isEditing && floor) {
      await updateMutation.mutateAsync({ id: floor.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    closeDialog();
    router.refresh();
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
      <FormCard
        title="مشخصات طبقه"
        footer={
          <>
            <Button type="submit" className="min-w-24" disabled={mutation.isPending}>
              {mutation.isPending ? "در حال ذخیره..." : "ذخیره"}
            </Button>

            <Button
              type="button"
              variant="outline"
              className="min-w-24"
              onClick={closeDialog}
              disabled={mutation.isPending}
            >
              انصراف
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-8">
            <Label>نام طبقه *</Label>
            <Input {...form.register("name")} className="mt-2" />
            {errors.name && (
              <p className="mt-1 text-sm text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="col-span-12 md:col-span-4">
            <Label>موقعیت *</Label>
            <Input {...form.register("floorPosition")} className="mt-2" />
            {errors.floorPosition && (
              <p className="mt-1 text-sm text-destructive">
                {errors.floorPosition.message}
              </p>
            )}
          </div>

          <div className="col-span-12 md:col-span-4">
            <Label>ترتیب نمایش</Label>
            <Input
              type="number"
              {...form.register("displayOrder", { valueAsNumber: true })}
              className="mt-2"
            />
            {errors.displayOrder && (
              <p className="mt-1 text-sm text-destructive">
                {errors.displayOrder.message}
              </p>
            )}
          </div>

          <div className="col-span-12">
            <Label>توضیحات</Label>
            <Textarea
              rows={6}
              {...form.register("description")}
              className="mt-2 min-h-[150px] resize-none"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>
        </div>
      </FormCard>
    </form>
  );
}
