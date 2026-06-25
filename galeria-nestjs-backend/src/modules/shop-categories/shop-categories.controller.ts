import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';

import { CreateShopCategoryDto } from './dto/create-shop-category.dto.js';
import { UpdateShopCategoryDto } from './dto/update-shop-category.dto.js';
import { ShopCategoriesService } from './shop-categories.service.js';

@Controller('shop-categories')
export class ShopCategoriesController {
  constructor(private readonly shopCategoriesService: ShopCategoriesService) {}

  @Post()
  create(@Body() createShopCategoryDto: CreateShopCategoryDto) {
    return this.shopCategoriesService.create(createShopCategoryDto);
  }

  @Get()
  findAll(@Query() query: { skip?: number; limit?: number; search?: string }) {
    return this.shopCategoriesService.findAll(query);
  }

  @Get('export')
  findExport(@Query() query: { search?: string }) {
    return this.shopCategoriesService.findExport(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.shopCategoriesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateShopCategoryDto: UpdateShopCategoryDto) {
    return this.shopCategoriesService.update(id, updateShopCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.shopCategoriesService.remove(id);
  }
}
