import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { ActividadService } from './actividad.service';
import { ActividadController } from './actividad.controller';
import { ValidateTokenMiddleware } from '../../middlewares/validate-token'

@Module({
  controllers: [ActividadController],
  providers: [ActividadService],
})
export class ActividadModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ValidateTokenMiddleware)
      .forRoutes(
        { path: '/actividad/list-all', method: RequestMethod.GET },
        { path: '/actividad/list-page', method: RequestMethod.GET },
        { path: '/actividad/list-one/:id', method: RequestMethod.GET },
        { path: '/actividad/count', method: RequestMethod.GET },
        { path: '/actividad/insert', method: RequestMethod.POST },
        { path: '/actividad/update/:id', method: RequestMethod.PATCH },
        { path: '/actividad/delete/:id', method: RequestMethod.DELETE },
        { path: '/actividad/filter/:P1/:P2/:P3/:P4/:P5/:P6/:P7/:P8', method: RequestMethod.GET },
      );
  }
}
