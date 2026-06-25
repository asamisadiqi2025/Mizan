import { ShopCategory } from "@/app/types/shop_category";
import { createCrudService } from "@/lib/crud-service";


export const shopCategoryService = createCrudService<ShopCategory>("shop-categories");
