import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsInt,
  Min,
  ValidateNested,
  ArrayNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ItemOrdenDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  productoId!: number;

  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  cantidad!: number;
}

export class CrearOrdenDto {
  @ApiProperty({ type: [ItemOrdenDto] })
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => ItemOrdenDto)
  items!: ItemOrdenDto[];
}