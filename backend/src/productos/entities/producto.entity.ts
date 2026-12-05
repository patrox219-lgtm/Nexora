import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ type: 'text' })
  descripcion!: string;

  @Column({ type: 'int' })
  precio!: number;

  @Column({ type: 'int', default: 0 })
  stock!: number;

  @Column({ type: 'text' })
  imagen!: string;

  @Column({ default: true })
  activo!: boolean;
}