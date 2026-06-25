


import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module.js';

import { LocationsModule } from './modules/locations/locations.module.js';
import { TenantsModule } from './modules/tenants/tenants.module.js';
import { FloorsModule } from './modules/floors/floors.module.js';
import { ShopCategoriesModule } from './modules/shop-categories/shop-categories.module.js';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    PrismaModule,
    FloorsModule,
    LocationsModule,
    TenantsModule,
    ShopCategoriesModule,
  ],
})
export class AppModule {}