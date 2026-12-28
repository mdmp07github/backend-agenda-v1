import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UsuarioController } from './usuario.controller';
import { ValidateTokenMiddleware } from '../../middlewares/validate-token'

@Module({
  controllers: [UsuarioController],
  providers: [UsuarioService],
  exports: [UsuarioService]
})
export class UsuarioModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ValidateTokenMiddleware)
      .forRoutes(
        { path: '/usuario/list-one', method: RequestMethod.GET },
        { path: '/usuario/update/:id', method: RequestMethod.PATCH },
      );
  }
}
