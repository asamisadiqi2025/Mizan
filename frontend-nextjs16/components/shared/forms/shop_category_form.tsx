"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useDialog } from "@/components/providers/dialog-provider";

import {
  useCreateCrud,
  useUpdateCrud,
} from "@/lib/hooks/use-crud-mutations";

import {
  ShopCategoryFormValues,
  shopCategorySchema,
} from "@/app/schemas/shop_category.schema";

import { ShopCategory } from "@/app/types/shop_category";

import { shopCategoryService } from "@/services/shop-category.service";

import { FormCard } from "../../info-grid";
import { Button } from "../../ui/button";
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";

interface ShopCategoryFormProps {
  shopCategory?: ShopCategory;
}

export default function ShopCategoryForm({
  shopCategory,
}: ShopCategoryFormProps) {
  const { closeDialog } = useDialog();
  const router = useRouter();

  const isEditing = !!shopCategory;

  const createMutation =
    useCreateCrud<ShopCategoryFormValues>(
      (data) => shopCategoryService.create(data),
      ["shop-categories"],
      {
        success: "دسته‌بندی با موفقیت ایجاد شد",
        error: "خطا در ایجاد دسته‌بندی",
      }
    );

  const updateMutation =
    useUpdateCrud<ShopCategoryFormValues>(
      ({ id, data }) =>
        shopCategoryService.update(id, data),
      ["shop-categories"],
      {
        success: "دسته‌بندی با موفقیت ویرایش شد",
        error: "خطا در ویرایش دسته‌بندی",
      }
    );

  const mutation = isEditing
    ? updateMutation
    : createMutation;

  const form = useForm<ShopCategoryFormValues>({
    resolver: zodResolver(shopCategorySchema),
    defaultValues: {
      name: shopCategory?.name ?? "",
      description:
        shopCategory?.description ?? "",
    },
  });

  useEffect(() => {
    if (shopCategory) {
      form.reset({
        name: shopCategory.name,
        description:
          shopCategory.description ?? "",
      });
    }
  }, [shopCategory, form]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = form;

  const onSubmit = async (
    data: ShopCategoryFormValues
  ) => {
    try {
      const payload = {
        ...data,
        description:
          data.description?.trim() || undefined,
      };

      if (isEditing && shopCategory) {
        await updateMutation.mutateAsync({
          id: shopCategory.id,
          data: payload,
        });
      } else {
        await createMutation.mutateAsync(payload);
        reset();
      }

      closeDialog();
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full"
    >
      <FormCard
        title={
          isEditing
            ? "ویرایش دسته‌بندی"
            : "ایجاد دسته‌بندی"
        }
        footer={
          <>
            <Button
              type="submit"
              className="min-w-24"
              disabled={mutation.isPending}
            >
              {mutation.isPending
                ? "در حال ذخیره..."
                : isEditing
                ? "ویرایش"
                : "ایجاد"}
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
          {/* نام دسته‌بندی */}
          <div className="col-span-12">
            <Label htmlFor="name">
              نام دسته‌بندی *
            </Label>

            <Input
              id="name"
              {...register("name")}
              className="mt-2"
            />

            {errors.name && (
              <p className="mt-1 text-sm text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* توضیحات */}
          <div className="col-span-12">
            <Label htmlFor="description">
              توضیحات
            </Label>

            <Textarea
              id="description"
              rows={6}
              {...register("description")}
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