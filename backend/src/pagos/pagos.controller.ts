import {
  Controller,
  Post,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PagosService } from './pagos.service';

@ApiTags('Pagos')
@Controller('pagos')
export class PagosController {
  constructor(private pagosService: PagosService) {}

  @Post('preferencia/:ordenId')
  @ApiOperation({ summary: 'Crear preferencia de pago' })
  crearPreferencia(
    @Param('ordenId', ParseIntPipe) ordenId: number,
  ) {
    return this.pagosService.crearPreferencia(ordenId);
  }
}