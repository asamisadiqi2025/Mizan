import { PartialType } from '@nestjs/swagger';
import { CreateShopCategoryDto } from './create-shop-category.dto.js';

export class UpdateShopCategoryDto extends PartialType(CreateShopCategoryDto) {}
