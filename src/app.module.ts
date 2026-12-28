import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsuarioModule } from './routers/usuario/usuario.module';
import { ValidateTokenMiddleware } from './middlewares/validate-token'
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerCustomGuard } from './guards/throttle.guard';
import { PerfilModule } from './routers/perfil/perfil.module';
import { VehiculoModule } from './routers/vehiculo/vehiculo.module';
import { ActividadModule } from './routers/actividad/actividad.module';
import { ImagenModule } from './routers/imagen/imagen.module';

@Module({
  imports: [
    AuthModule,
    UsuarioModule,
    PerfilModule,
    JwtModule.register({
      global: true,
      secret: process.env.POSTGRES_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          name: 'default',
          limit: 120,
          ttl: 60000,
        },
        {
          name: 'short',
          limit: 20,
          ttl: 10000,
        }
      ],
    }),
    VehiculoModule,
    ActividadModule,
    ImagenModule,
  ],
  controllers: [],
  providers: [{
    provide: APP_GUARD,
    useClass: ThrottlerCustomGuard,
  }],
})
export class AppModule { }