import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { Orden } from '../ordenes/entities/orden.entity';

@Injectable()
export class PagosService {
  constructor(
    private configService: ConfigService,

    @InjectRepository(Orden)
    private ordenesRepository: Repository<Orden>,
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
      },
    });

    return {
      ordenId: orden.id,
      preferenceId: respuesta.id,
      checkoutUrl: respuesta.sandbox_init_point,
    };
  }
}