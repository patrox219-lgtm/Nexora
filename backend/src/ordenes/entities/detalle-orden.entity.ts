import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Orden } from './orden.entity';
import { Producto } from '../../productos/entities/producto.entity';

@Entity('detalle_orden')
export class DetalleOrden {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Orden, orden => orden.detalles)
  orden!: Orden;

  @ManyToOne(() => Producto)
  producto!: Producto;

  @Column({ type: 'int' })
  cantidad!: number;

  @Column({ type: 'int' })
  precioUnitario!: number;
}