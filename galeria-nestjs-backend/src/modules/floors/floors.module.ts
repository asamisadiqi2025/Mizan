import { Module } from '@nestjs/common';

import { FloorsController } from './floors.controller.js';
import { FloorsService } from './floors.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [FloorsController],
  providers: [FloorsService],
})
export class FloorsModule {}