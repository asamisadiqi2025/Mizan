import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { LocationStatus } from '../../../generated/prisma/enums.js';

export class CreateLocationDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  locationCode?: string;

  @ApiProperty()
  @IsString()
  locationNumber!: string;

  @ApiProperty()
  @IsString()
  floorId!: string;

  @ApiProperty()
  @IsString()
  categoryId!: string;

  @ApiProperty()
  @IsNumber()
  rentAmount!: number;

  @ApiProperty()
  @IsNumber()
  areaInSquareMeters!: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  electricityMeterNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  waterMeterNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: LocationStatus })
  @IsEnum(LocationStatus)
  status!: LocationStatus;
}
