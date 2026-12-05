import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Orden } from './entities/orden.entity';
import { DetalleOrden } from './entities/detalle-orden.entity';
import { Producto } from '../productos/entities/producto.entity';
import { CrearOrdenDto } from './dto/crear-orden.dto';

@Injectable()
export class OrdenesService {
  constructor(
    @InjectRepository(Orden)
    private ordenesRepository: Repository<Orden>,
    private dataSource: DataSource,
  ) {}

  async crear(dto: CrearOrdenDto) {
    return this.dataSource.transaction(async manager => {
      let total = 0;
      const detalles: DetalleOrden[] = [];
      const cantidades = new Map<number, number>();

      for (const item of dto.items) {
        const cantidad = cantidades.get(item.productoId) || 0;
        cantidades.set(item.productoId, cantidad + item.cantidad);
      }

      for (const [productoId, cantidad] of cantidades) {
        const producto = await manager.findOneBy(Producto, {
          id: productoId,
          activo: true,
        });

        if (!producto) {
          throw new NotFoundException('Producto no encontrado');
        }

        if (producto.stock < cantidad) {
          throw new BadRequestException('Stock insuficiente');
        }

        total += producto.precio * cantidad;

        const detalle = manager.create(DetalleOrden, {
          producto,
          cantidad,
          precioUnitario: producto.precio,
        });

        detalles.push(detalle);
      }

      const orden = manager.create(Orden, {
        total,
        estado: 'pendiente',
      });

      await manager.save(orden);

      for (const detalle of detalles) {
        detalle.orden = orden;
        await manager.save(detalle);
      }

      return orden;
    });
  }

  async buscarPorId(id: number) {
    const orden = await this.ordenesRepository.findOne({
      where: { id },
      relations: {
        detalles: {
        producto: true,
     },
    },
 });

    if (!orden) {
      throw new NotFoundException('Orden no encontrada');
    }

    return orden;
  }
}