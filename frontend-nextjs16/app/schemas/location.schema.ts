import { z } from "zod";
import { LOCATION_STATUS_OPTIONS } from "@/app/types/location";

export const locationSchema = z.object({
  locationNumber: z.string().min(1, "شماره دکان الزامی است"),
  floorId: z.string().min(1, "طبقه الزامی است"),
  categoryId: z.string().min(1, "کتگوری الزامی است"),
  rentAmount: z.number({ invalid_type_error: "مبلغ کرایه را وارد کنید" }).min(0, "مبلغ کرایه باید مثبت باشد"),
  areaInSquareMeters: z.number({ invalid_type_error: "مساحت را وارد کنید" }).min(0, "مساحت باید مثبت باشد"),
  status: z.enum(LOCATION_STATUS_OPTIONS, { required_error: "وضعیت الزامی است" }),
  electricityMeterNumber: z.string().optional(),
  waterMeterNumber: z.string().optional(),
  description: z.string().optional(),
});

export type LocationFormValues = z.infer<typeof locationSchema>;
