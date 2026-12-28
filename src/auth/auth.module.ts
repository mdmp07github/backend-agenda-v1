import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ValidateTokenMiddleware } from '../middlewares/validate-token'

@Module({
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ValidateTokenMiddleware)
      .forRoutes(
        { path: '/auth/profile', method: RequestMethod.GET },
        { path: '/auth/verify-token', method: RequestMethod.GET },
      );
  }
}
