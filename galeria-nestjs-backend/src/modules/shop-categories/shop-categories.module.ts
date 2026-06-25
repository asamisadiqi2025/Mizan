import { Module } from '@nestjs/common';
import { ShopCategoriesService } from './shop-categories.service.js';
import { ShopCategoriesController } from './shop-categories.controller.js';
import { PrismaModule } from '../../prisma/prisma.module.js';
@Module({
  imports: [PrismaModule],
  controllers: [ShopCategoriesController],
  providers: [ShopCategoriesService],

})
export class ShopCategoriesModule {}
