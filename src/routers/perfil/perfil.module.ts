import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { PerfilController } from './perfil.controller';
import { ValidateTokenMiddleware } from '../../middlewares/validate-token'

@Module({
  imports: [],
  controllers: [PerfilController],
  providers: [PerfilService],
})
export class PerfilModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ValidateTokenMiddleware)
      .forRoutes(
        { path: '/perfil/list-all', method: RequestMethod.GET },
        { path: '/perfil/list-page', method: RequestMethod.GET },
        { path: '/perfil/list-one/:id', method: RequestMethod.GET },
        { path: '/perfil/count', method: RequestMethod.GET },
        { path: '/perfil/insert', method: RequestMethod.POST },
        { path: '/perfil/update/:id', method: RequestMethod.PATCH },
        { path: '/perfil/delete/:id', method: RequestMethod.DELETE },
      );
  }
}
