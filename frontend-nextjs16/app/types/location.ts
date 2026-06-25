export type LocationStatus = "VACANT" | "OCCUPIED" | "UNDER_REPAIR" | "RENTED" | "BLOCKED";

export const LOCATION_STATUS_LABELS: Record<LocationStatus, string> = {
  VACANT: "خالی",
  OCCUPIED: "اشغال",
  UNDER_REPAIR: "در حال تعمیر",
  RENTED: "اجاره داده شده",
  BLOCKED: "مسدود",
};

export const LOCATION_STATUS_OPTIONS: LocationStatus[] = [
  "VACANT",
  "OCCUPIED",
  "UNDER_REPAIR",
  "RENTED",
  "BLOCKED",
];

export interface Location {
  id: string;
  locationCode: string;
  locationNumber: string;
  floorId: string;
  categoryId: string;
  rentAmount: number;
  areaInSquareMeters: number;
  electricityMeterNumber: string | null;
  waterMeterNumber: string | null;
  description: string | null;
  status: LocationStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  floor?: { id: string; name: string };
  category?: { id: string; name: string };
}
