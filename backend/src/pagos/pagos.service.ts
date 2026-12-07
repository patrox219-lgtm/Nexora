import {Injectable,NotFoundException,BadRequestException,UnauthorizedException,}
 from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';

import {MercadoPagoConfig,Preference,Payment,}
 from 'mercadopago';

import { Orden } from '../ordenes/entities/orden.entity';
import { Pago } from './entities/pago.entity';
import { createHmac, timingSafeEqual } from 'crypto';

@Injectable()
export class PagosService {
  constructor(
    private configService: ConfigService,

    @InjectRepository(Orden)
    private ordenesRepository: Repository<Orden>,

    private dataSource: DataSource,
  ) {}

  async crearPreferencia(ordenId: number) {
    const orden = await this.ordenesRepository.findOne({
      where: { id: ordenId },
      relations: {
        detalles: {
          producto: true,
        },
      },
    });

    if (!orden) {
      throw new NotFoundException('Orden no encontrada');
    }

    if (orden.estado !== 'pendiente') {
      throw new BadRequestException('La orden no está pendiente');
    }

    const cliente = new MercadoPagoConfig({
      accessToken: this.configService.getOrThrow<string>(
        'MP_ACCESS_TOKEN',
      ),
    });

    const frontendUrl = this.configService.get<string>(
      'FRONTEND_URL',
      'http://localhost:5173',
    );

    const webhookUrl = new URL(
      this.configService.getOrThrow<string>('MP_WEBHOOK_URL'),
    );

    webhookUrl.searchParams.set('source_news', 'webhooks');

    const preference = new Preference(cliente);

    const respuesta = await preference.create({
      body: {
        items: orden.detalles.map(detalle => ({
          id: String(detalle.producto.id),
          title: detalle.producto.nombre,
          quantity: detalle.cantidad,
          unit_price: detalle.precioUnitario,
          currency_id: 'CLP',
        })),

        external_reference: String(orden.id),

        notification_url: webhookUrl.toString(),

        back_urls: {
          success: `${frontendUrl}/?resultado=success&ordenId=${orden.id}`,
          failure: `${frontendUrl}/?resultado=failure&ordenId=${orden.id}`,
          pending: `${frontendUrl}/?resultado=pending&ordenId=${orden.id}`,
        },
      },
    });

    console.log('Preferencia creada:', respuesta.id);
    console.log('Orden:', orden.id);
    console.log('Webhook URL:', webhookUrl.toString());

    return {
      ordenId: orden.id,
      preferenceId: respuesta.id,
      checkoutUrl: respuesta.sandbox_init_point,
    };
  }

  validarFirma(
    firma: string,
    requestId: string,
    pagoId: string,
  ) {
    const secret = this.configService.getOrThrow<string>(
      'MP_WEBHOOK_SECRET',
    );

    const partes = Object.fromEntries(
      (firma || '').split(',').map(p => p.trim().split('=')),
    );

    if (!partes.ts || !partes.v1 || !requestId || !pagoId) {
      throw new UnauthorizedException('Firma incompleta');
    }

    const manifest =
      `id:${pagoId.toLowerCase()};request-id:${requestId};ts:${partes.ts};`;

    const hash = createHmac('sha256', secret)
      .update(manifest)
      .digest('hex');

    const esperada = Buffer.from(hash, 'hex');
    const recibida = Buffer.from(partes.v1, 'hex');

    if (
      esperada.length !== recibida.length ||
      !timingSafeEqual(esperada, recibida)
    ) {
      throw new UnauthorizedException('Firma incorrecta');
    }
  }

  async procesarWebhook(pagoId: string) {
    const cliente = new MercadoPagoConfig({
      accessToken: this.configService.getOrThrow<string>(
        'MP_ACCESS_TOKEN',
      ),
    });

    const payment = new Payment(cliente);
    const datos = await payment.get({ id: pagoId });

    const ordenId = Number(datos.external_reference);

    if (!Number.isInteger(ordenId) || ordenId <= 0) {
      throw new BadRequestException('Referencia incorrecta');
    }

    return this.dataSource.transaction(async manager => {
      const orden = await manager.findOne(Orden, {
        where: { id: ordenId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!orden) {
        throw new NotFoundException('Orden no encontrada');
      }

      if (
        datos.transaction_amount !== orden.total ||
        datos.currency_id !== 'CLP'
      ) {
        throw new BadRequestException('Monto o moneda incorrectos');
      }

      await manager.upsert(
        Pago,
        {
          mercadoPagoId: String(datos.id),
          orden: orden,
          monto: datos.transaction_amount,
          estado: datos.status ?? 'pending',
        },
        ['mercadoPagoId'],
      );

      if (datos.status === 'approved') {
        orden.estado = 'pagada';
        await manager.save(orden);
      }

      console.log('Pago procesado:', datos.id);
      console.log('Estado:', datos.status);

      return { recibido: true };
    });
  }
}