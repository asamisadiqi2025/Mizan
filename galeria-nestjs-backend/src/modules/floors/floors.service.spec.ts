import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFloorDto } from './dto/create-floor.dto';
import { UpdateFloorDto } from './dto/update-floor.dto';

@Injectable()
export class FloorsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(dto: CreateFloorDto) {
    return this.prisma.floor.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.floor.findMany({
      orderBy: {
        displayOrder: 'asc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.floor.findUnique({
      where: {
        id,
      },
    });
  }

  async update(
    id: string,
    dto: UpdateFloorDto,
  ) {
    return this.prisma.floor.update({
      where: {
        id,
      },
      data: dto,
    });
  }

  async remove(id: string) {
    return this.prisma.floor.delete({
      where: {
        id,
      },
    });
  }
}