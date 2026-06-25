import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, Query } from '@nestjs/common';
import { FloorsService } from './floors.service.js';
import { CreateFloorDto } from './dto/create-floor.dto.js';
import { UpdateFloorDto } from './dto/update-floor.dto.js';

@Controller('floors')
export class FloorsController {
  constructor(private readonly floorsService: FloorsService) {}

  @Post()
  create(@Body() createFloorDto: CreateFloorDto) {
    return this.floorsService.create(createFloorDto);
  }

  @Get()
findAll(@Query() query: { skip?: number; limit?: number; search?: string }) {
  return this.floorsService.findAll(query);
}

  @Get('export')
findExport(@Query() query: { search?: string }) {
  return this.floorsService.findExport(query);
}

  @Get(':id')
findOne(
  @Param('id', ParseUUIDPipe)
  id: string,
) {
  return this.floorsService.findOne(id);
}

  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateFloorDto: UpdateFloorDto,
  ) {
    return this.floorsService.update(id, updateFloorDto);
  }

  @Delete(':id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.floorsService.remove(id);
  }
}
