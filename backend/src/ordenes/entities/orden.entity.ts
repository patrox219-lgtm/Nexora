import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { DetalleOrden } from './detalle-orden.entity';

@Entity('ordenes')
export class Orden {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  total!: number;

  @Column({ default: 'pendiente' })
  estado!: string;

  @CreateDateColumn()
  fecha!: Date;

  @OneToMany(() => DetalleOrden, detalle => detalle.orden)
  detalles!: DetalleOrden[];
}
