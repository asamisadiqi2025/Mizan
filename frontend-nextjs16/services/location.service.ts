import { createCrudService } from "@/lib/crud-service";
import { Location } from "@/app/types/location";

export const locationService = createCrudService<Location>("locations");
