import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

import { CreateShopCategoryDto } from './dto/create-shop-category.dto.js';
import { UpdateShopCategoryDto } from './dto/update-shop-category.dto.js';

@Injectable()
export class ShopCategoriesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

async create(dto: CreateShopCategoryDto) {
  try {
    return await this.prisma.shopCategory.create({
      data: {
        name: dto.name,
        description: dto.description,
      },
    });
  }catch (error: any) {
  if (error?.code === 'P2002') {
    throw new BadRequestException(
      `Shop category "${dto.name}" already exists`,
    );
  }

  throw error;
}
}

  async findAll(query: { skip?: number; limit?: number; search?: string }) {
    const skip = Number(query.skip ?? 0);
    const limit = Number(query.limit ?? 20);
    const search = query.search ?? "";

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { description: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {};

    const [data, total] = await this.prisma.$transaction([
      this.prisma.shopCategory.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      this.prisma.shopCategory.count({ where }),
    ]);

    return { data, total, skip, limit };
  }

  async findExport(query: { search?: string }) {
    const search = query.search ?? "";

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { description: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {};

    return this.prisma.shopCategory.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const shopCategory =
      await this.prisma.shopCategory.findUnique({
        where: {
          id,
        },
      });

    if (!shopCategory) {
      throw new NotFoundException(
        `Shop category with id ${id} not found`,
      );
    }

    return shopCategory;
  }

async update(
  id: string,
  dto: UpdateShopCategoryDto,
) {
  await this.findOne(id);

  try {
    return await this.prisma.shopCategory.update({
      where: { id },
      data: {
        name: dto.name,
        description: dto.description,
      },
    });
  } catch (error: any) {
    if (error?.code === 'P2002') {
      throw new BadRequestException(
        `Shop category "${dto.name}" already exists`,
      );
    }

    throw error;
  }
}

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.shopCategory.delete({
      where: {
        id,
      },
    });
  }
}
