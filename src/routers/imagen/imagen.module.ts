import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { ImagenService } from './imagen.service';
import { ImagenController } from './imagen.controller';
import { ValidateTokenMiddleware } from '../../middlewares/validate-token'

@Module({
  controllers: [ImagenController],
  providers: [ImagenService],
})
export class ImagenModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ValidateTokenMiddleware)
      .forRoutes(
        { path: '/imagen/list-all', method: RequestMethod.GET },
        { path: '/imagen/list-page', method: RequestMethod.GET },
        { path: '/imagen/list-one/:id', method: RequestMethod.GET },
        { path: '/imagen/count', method: RequestMethod.GET },
        { path: '/imagen/insert', method: RequestMethod.POST },
        { path: '/imagen/update/:id', method: RequestMethod.PATCH },
        { path: '/imagen/delete/:id', method: RequestMethod.DELETE },
      );
  }
}
