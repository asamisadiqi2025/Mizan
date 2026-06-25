import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateLocationDto } from './dto/create-location.dto.js';
import { UpdateLocationDto } from './dto/update-location.dto.js';

@Injectable()
export class LocationsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(dto: CreateLocationDto) {
    return await this.prisma.$transaction(async (tx) => {
      const floor = await tx.floor.findUnique({
        where: { id: dto.floorId },
      });
      if (!floor) {
        throw new BadRequestException(
          `Floor with id ${dto.floorId} not found`,
        );
      }

      const category = await tx.shopCategory.findUnique({
        where: { id: dto.categoryId },
      });
      if (!category) {
        throw new BadRequestException(
          `Category with id ${dto.categoryId} not found`,
        );
      }

      const lastLocation = await tx.location.findFirst({
        orderBy: { createdAt: 'desc' },
        select: { locationCode: true },
      });

      let nextNumber = 1;
      if (lastLocation?.locationCode?.startsWith('SH-')) {
        const num = parseInt(lastLocation.locationCode.replace('SH-', ''));
        if (!isNaN(num)) nextNumber = num + 1;
      }

      const locationCode = `SH-${String(nextNumber).padStart(4, '0')}`;

      return tx.location.create({
        data: {
          ...dto,
          locationCode,
        },
      });
    });
  }

  async findAll(query: { skip?: number; limit?: number; search?: string }) {
    const skip = Number(query.skip ?? 0);
    const limit = Number(query.limit ?? 20);
    const search = query.search ?? "";

    const where: any = { deletedAt: null };

    if (search) {
      where.OR = [
        { locationCode: { contains: search, mode: "insensitive" as const } },
        { locationNumber: { contains: search, mode: "insensitive" as const } },
      ];
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.location.findMany({
        where,
        skip,
        take: limit,
        include: {
          floor: { select: { id: true, name: true } },
          category: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.location.count({ where }),
    ]);

    return { data, total, skip, limit };
  }

  async findExport(query: { search?: string }) {
    const search = query.search ?? "";

    const where: any = { deletedAt: null };

    if (search) {
      where.OR = [
        { locationCode: { contains: search, mode: "insensitive" as const } },
        { locationNumber: { contains: search, mode: "insensitive" as const } },
      ];
    }

    return this.prisma.location.findMany({
      where,
      include: {
        floor: { select: { id: true, name: true } },
        category: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const location = await this.prisma.location.findUnique({
      where: { id },
      include: {
        floor: { select: { id: true, name: true } },
        category: { select: { id: true, name: true } },
      },
    });
    if (!location) {
      throw new NotFoundException(`Location with id ${id} not found`);
    }
    return location;
  }

  async update(id: string, dto: UpdateLocationDto) {
    await this.findOne(id);
    return this.prisma.location.update({
      where: { id },
      data: { ...dto },
      include: {
        floor: { select: { id: true, name: true } },
        category: { select: { id: true, name: true } },
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.location.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
