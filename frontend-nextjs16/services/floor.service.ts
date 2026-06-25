import { createCrudService } from "@/lib/crud-service";
import { Floor } from "@/app/types/floor";

export const floorService = createCrudService<Floor>("floors");
