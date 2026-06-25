"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useDialog } from "@/components/providers/dialog-provider";
import { useCreateCrud, useUpdateCrud } from "@/lib/hooks/use-crud-mutations";
import { locationService } from "@/services/location.service";
import { LocationFormValues, locationSchema } from "@/app/schemas/location.schema";
import { Location, LOCATION_STATUS_LABELS, LOCATION_STATUS_OPTIONS } from "@/app/types/location";

import { FormCard } from "@/components/info-grid";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LocationFormProps {
  location?: Location;
}

interface Option {
  id: string;
  name: string;
}

export default function LocationForm({ location }: LocationFormProps) {
  const { closeDialog } = useDialog();
  const router = useRouter();
  const isEditing = !!location;

  const [floors, setFloors] = useState<Option[]>([]);
  const [categories, setCategories] = useState<Option[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/floors?limit=100")
      .then((r) => r.json())
      .then((res) => setFloors(res.data ?? res))
      .catch(() => {});

    fetch("http://localhost:3000/api/shop-categories?limit=100")
      .then((r) => r.json())
      .then((res) => setCategories(res.data ?? res))
      .catch(() => {});
  }, []);

  const createMutation = useCreateCrud<LocationFormValues>(
    (data) => locationService.create(data),
    ["locations"],
    { success: "دکان با موفقیت اضافه شد", error: "خطا در ثبت دکان" }
  );

  const updateMutation = useUpdateCrud<LocationFormValues>(
    ({ id, data }) => locationService.update(id, data),
    ["locations"],
    { success: "دکان با موفقیت ویرایش شد", error: "خطا در ویرایش دکان" }
  );

  const mutation = isEditing ? updateMutation : createMutation;

  const form = useForm<LocationFormValues>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      locationNumber: location?.locationNumber ?? "",
      floorId: location?.floorId ?? "",
      categoryId: location?.categoryId ?? "",
      rentAmount: location?.rentAmount ?? 0,
      areaInSquareMeters: location?.areaInSquareMeters ?? 0,
      status: location?.status ?? "VACANT",
      electricityMeterNumber: location?.electricityMeterNumber ?? "",
      waterMeterNumber: location?.waterMeterNumber ?? "",
      description: location?.description ?? "",
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const onSubmit = async (data: LocationFormValues) => {
    if (isEditing && location) {
      await updateMutation.mutateAsync({ id: location.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    closeDialog();
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <FormCard
        title={isEditing ? "ویرایش دکان" : "ایجاد دکان"}
        footer={
          <>
            <Button type="submit" className="min-w-24" disabled={mutation.isPending}>
              {mutation.isPending ? "در حال ذخیره..." : "ذخیره"}
            </Button>
            <Button type="button" variant="outline" className="min-w-24" onClick={closeDialog} disabled={mutation.isPending}>
              انصراف
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-4">
            <Label>شماره دکان *</Label>
            <Input {...register("locationNumber")} className="mt-2" />
            {errors.locationNumber && <p className="mt-1 text-sm text-destructive">{errors.locationNumber.message}</p>}
          </div>

          <div className="col-span-12 md:col-span-4">
            <Label>طبقه *</Label>
            <Select value={watch("floorId")} onValueChange={(v) => setValue("floorId", v)}>
              <SelectTrigger className="mt-2"><SelectValue placeholder="انتخاب طبقه" /></SelectTrigger>
              <SelectContent>
                {floors.map((f) => (
                  <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.floorId && <p className="mt-1 text-sm text-destructive">{errors.floorId.message}</p>}
          </div>

          <div className="col-span-12 md:col-span-4">
            <Label>کتگوری *</Label>
            <Select value={watch("categoryId")} onValueChange={(v) => setValue("categoryId", v)}>
              <SelectTrigger className="mt-2"><SelectValue placeholder="انتخاب کتگوری" /></SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.categoryId && <p className="mt-1 text-sm text-destructive">{errors.categoryId.message}</p>}
          </div>

          <div className="col-span-12 md:col-span-4">
            <Label>مبلغ کرایه *</Label>
            <Input type="number" {...register("rentAmount", { valueAsNumber: true })} className="mt-2" />
            {errors.rentAmount && <p className="mt-1 text-sm text-destructive">{errors.rentAmount.message}</p>}
          </div>

          <div className="col-span-12 md:col-span-4">
            <Label>مساحت (متر مربع) *</Label>
            <Input type="number" step="0.01" {...register("areaInSquareMeters", { valueAsNumber: true })} className="mt-2" />
            {errors.areaInSquareMeters && <p className="mt-1 text-sm text-destructive">{errors.areaInSquareMeters.message}</p>}
          </div>

          <div className="col-span-12 md:col-span-4">
            <Label>وضعیت *</Label>
            <Select value={watch("status")} onValueChange={(v) => setValue("status", v as any)}>
              <SelectTrigger className="mt-2"><SelectValue placeholder="انتخاب وضعیت" /></SelectTrigger>
              <SelectContent>
                {LOCATION_STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>{LOCATION_STATUS_LABELS[s]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.status && <p className="mt-1 text-sm text-destructive">{errors.status.message}</p>}
          </div>

          <div className="col-span-12 md:col-span-6">
            <Label>شماره کنتور برق</Label>
            <Input {...register("electricityMeterNumber")} className="mt-2" />
          </div>

          <div className="col-span-12 md:col-span-6">
            <Label>شماره کنتور آب</Label>
            <Input {...register("waterMeterNumber")} className="mt-2" />
          </div>

          <div className="col-span-12">
            <Label>توضیحات</Label>
            <Textarea rows={4} {...register("description")} className="mt-2 min-h-[120px] resize-none" />
          </div>
        </div>
      </FormCard>
    </form>
  );
}
