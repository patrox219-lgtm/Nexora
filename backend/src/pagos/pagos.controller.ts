import {
  Controller,
  Post,
  Param,
  ParseIntPipe,
  Body,
  Query,
  Headers,
  HttpCode,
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

  @Post('webhook')
  @HttpCode(200)
  @ApiOperation({ summary: 'Recibir notificaciones de Mercado Pago' })
  async webhook(
    @Body() body: any,
    @Query('data.id') pagoId: string,
    @Query('topic') topic: string,
    @Headers('x-signature') firma: string,
    @Headers('x-request-id') requestId: string,
  ) {
    console.log('Notificacion recibida:', body);

    if (topic === 'merchant_order' ||
        body?.topic === 'merchant_order') {
      return { recibido: true, ignorado: true };
    }

    if (body?.type !== 'payment') {
      return { recibido: true, ignorado: true };
    }

    this.pagosService.validarFirma(
      firma,
      requestId,
      pagoId,
    );

    return this.pagosService.procesarWebhook(pagoId);
  }
}