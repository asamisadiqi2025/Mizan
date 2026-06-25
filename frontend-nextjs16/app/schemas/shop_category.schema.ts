import { z } from "zod";

export const shopCategorySchema = z.object({
  name: z
    .string()
    .min(2, "نام دسته‌بندی حداقل ۲ کاراکتر باشد")
    .max(100),

  description: z
    .string()
    .max(500)
    .optional(),
});

export type ShopCategoryFormValues = z.infer<typeof shopCategorySchema>;