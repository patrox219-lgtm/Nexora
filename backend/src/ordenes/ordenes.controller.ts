import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { OrdenesService } from './ordenes.service';
import { CrearOrdenDto } from './dto/crear-orden.dto';

@ApiTags('Ordenes')
@Controller('ordenes')
export class OrdenesController {
  constructor(
    private readonly ordenesService: OrdenesService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear orden de compra' })
  crear(@Body() dto: CrearOrdenDto) {
    return this.ordenesService.crear(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consultar orden de compra' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.ordenesService.buscarPorId(id);
  }
}