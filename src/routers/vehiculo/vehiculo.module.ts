import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { VehiculoService } from './vehiculo.service';
import { VehiculoController } from './vehiculo.controller';
import { ValidateTokenMiddleware } from '../../middlewares/validate-token'

@Module({
  controllers: [VehiculoController],
  providers: [VehiculoService],
})
export class VehiculoModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ValidateTokenMiddleware)
      .forRoutes(
        { path: '/vehiculo/list-all', method: RequestMethod.GET },
        { path: '/vehiculo/list-page', method: RequestMethod.GET },
        { path: '/vehiculo/list-one/:id', method: RequestMethod.GET },
        { path: '/vehiculo/count', method: RequestMethod.GET },
        { path: '/vehiculo/insert', method: RequestMethod.POST },
        { path: '/vehiculo/update/:id', method: RequestMethod.PATCH },
        { path: '/vehiculo/delete/:id', method: RequestMethod.DELETE },
      );
  }
}
