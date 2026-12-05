import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagosController } from './pagos.controller';
import { PagosService } from './pagos.service';
import { Orden } from '../ordenes/entities/orden.entity';
import { Pago } from './entities/pago.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Orden, Pago])],
  controllers: [PagosController],
  providers: [PagosService],
})
export class PagosModule {}