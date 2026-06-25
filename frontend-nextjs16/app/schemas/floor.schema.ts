import { z } from "zod";

export const floorSchema = z.object({
  name: z.string().min(2, "نام حداقل ۲ حرف باشد"),
  floorPosition: z.string().min(1, "موقعیت الزامی است"),
  displayOrder: z.number().min(0),
  description: z.string().optional(),
});

export type FloorFormValues = z.infer<typeof floorSchema>;