import {Entity,PrimaryGeneratedColumn,Column,ManyToOne,CreateDateColumn,UpdateDateColumn,}
 from 'typeorm';
import { Orden } from '../../ordenes/entities/orden.entity';

@Entity('pagos')
export class Pago {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Orden, { nullable: false })
  orden!: Orden;

  @Column({ unique: true })
  mercadoPagoId!: string;

  @Column({ type: 'int' })
  monto!: number;

  @Column()
  estado!: string;

  @CreateDateColumn()
  fecha!: Date;

  @UpdateDateColumn()
  actualizadoEn!: Date;
}