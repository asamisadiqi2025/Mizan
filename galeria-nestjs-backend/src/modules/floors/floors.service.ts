import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFloorDto } from './dto/create-floor.dto.js';
import { UpdateFloorDto } from './dto/update-floor.dto.js';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class FloorsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

async create(dto: CreateFloorDto) {
  return this.prisma.floor.create({
    data: {
      name: dto.name,
      displayOrder: dto.displayOrder,
      description: dto.description,
      floorPosition: dto.floorPosition,
    },
  });
}


  async findAll(query: { skip?: number; limit?: number; search?: string }) {
  const skip = Number(query.skip ?? 0);
  const limit = Number(query.limit ?? 20);
  const search = query.search ?? "";

  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" as const } },
          { floorPosition: { contains: search, mode: "insensitive" as const } },
          { description: { contains: search, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [data, total] = await this.prisma.$transaction([
    this.prisma.floor.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),

    this.prisma.floor.count({ where }),
  ]);

  return {
    data,
    total,
    skip,
    limit,
  };
}

  async findExport(query: { search?: string }) {
  const search = query.search ?? "";

  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" as const } },
          { floorPosition: { contains: search, mode: "insensitive" as const } },
          { description: { contains: search, mode: "insensitive" as const } },
        ],
      }
    : {};

  return this.prisma.floor.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

  async findOne(id: string) {
    return this.prisma.floor.findUnique({
      where: {
        id,
      },
    });
  }

// async update(id: string, dto: UpdateFloorDto) {
//   try {
//     return await this.prisma.floor.update({
//       where: { id },
//       data: dto,
//     });
//   } catch (e) {
//     throw new Error('Floor not found or update failed');
//   }
// }



async update(id: string, dto: UpdateFloorDto) {
  try {
    return await this.prisma.floor.update({
      where: { id },
      data: dto,
    });
  } catch (e) {
    throw new NotFoundException('طبقه یافت نشد');
  }
}

 async remove(id: string) {
  try {
    return await this.prisma.floor.delete({
      where: { id },
    });
  } catch {
    throw new NotFoundException('طبقه یافت نشد');
  }
}
}