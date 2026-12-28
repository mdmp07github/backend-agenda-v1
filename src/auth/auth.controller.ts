import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, Query, Put, Headers, Req, UseGuards } from '@nestjs/common';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { EmailAuthDto } from './dto/email-auth.dto';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';
import { TokenAuthDto } from './dto/token-auth.dto';
import { IsNotEmpty, IsString, MaxLength } from "class-validator";
import { VerificarCodigoAuthDto } from './dto/verificar-codigo-auth.dto';
import { RestablecerPasswordAuthDto } from './dto/rest-password-auth.dto';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { PoliciesGuard } from './auth.guard';
import { CheckPolicy, Public } from './auth.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

class CampoEmailDto {
  @MaxLength(50, { message: 'El campo "Email" debe tener máximo 50 carácteres.' })
  @IsString({ message: 'El campo "Email" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "Email" no debe estar vacio.' })
  usu_usu_eml: string
}

@ApiTags('Auth')
@SkipThrottle()
@UseGuards(PoliciesGuard)
@Controller('auth')
export class AuthController {
  constructor(private readonly auth_service: AuthService) { }

  @SkipThrottle({ default: false })
  @Throttle({
    default: { limit: 5, ttl: 10000 },
    short: { limit: 5, ttl: 10000 },
    medium: { limit: 10, ttl: 60000 },
    long: { limit: 20, ttl: 3600000 }
  })
  @Post('/login')
  @Public()
  @ApiOperation({ summary: 'Iniciar sesión', description: 'Autentica al usuario mediante credenciales y establece la cookie con el token.' })
  @ApiResponse({ status: 200, description: 'Login exitoso.' })
  @ApiResponse({ status: 400, description: 'Contraseña incorrecta o datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
  async controlador_ath_lgn(@Body() s_obj: LoginAuthDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.auth_service.servicio_ath_lgn(s_obj);

      if (o_response.result !== undefined) {
        const o_response_new = {
          message: o_response.message,
          statusCode: o_response.statusCode,
          result: {
            usu_usu_urn: o_response.result.usu_usu_urn,
            usu_usu_ura: o_response.result.usu_usu_ura,
            usu_usu_eml: o_response.result.usu_usu_eml,
            usu_usu_crt: o_response.result.usu_usu_crt,
            usu_usu_upd: o_response.result.usu_usu_upd,
            access_token: o_response.result.access_token
          }
        }
        res.status(o_response_new.statusCode);
        // secure: 👈 en desarrollo debe ser false, en prod: true
        // sameSite: 'lax' es suficiente en la mayoría de los casos
        res.cookie('token', o_response.result.access_token, { httpOnly: false, secure: false, sameSite: 'lax' });
        return o_response_new;
      } else {
        res.status(o_response.statusCode);
        res.cookie('token', '');
        return o_response;
      }
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Post('/verify-token')
  @ApiOperation({ summary: 'Verificar token de sesión' })
  @ApiResponse({ status: 200, description: 'Token válido.' })
  @ApiResponse({ status: 401, description: 'No autorizado / Token inválido.' })
  async controlador_ath_vrf(@Req() req: Request, @Body() s_obj: TokenAuthDto, @Res({ passthrough: true }) 
  res: Response) {
    try {
      const o_response = await this.auth_service.servicio_ath_vrf(req, s_obj);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/token')
  @Public()
  async controlador_ath_tkn(
    @Headers('authorization') s_auth_header: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    try {
      const o_response = await this.auth_service.servicio_ath_tkn(s_auth_header);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @SkipThrottle({ default: false })
  @Post('/logout')
  @ApiOperation({ summary: 'Cerrar sesión', description: 'Elimina la cookie de autenticación.' })
  @ApiResponse({ status: 200, description: 'Sesión cerrada con éxito.' })
  async controlador_ath_lgt(@Res({ passthrough: true }) res: Response) {
    try {
      const o_response = {
        message: ["Cerró sesión"],
        statusCode: 200,
        result: {}
      }
      res.status(o_response.statusCode);
      res.cookie('token', "", {
        expires: new Date(0)
      });
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @SkipThrottle({ default: false })
  @Post('/register')
  @CheckPolicy('controlador_ath_reg')
  @ApiOperation({ summary: 'Registrar usuario' })
  @ApiResponse({ status: 201, description: 'Usuario registrado con éxito.' })
  @ApiResponse({ status: 400, description: 'El correo ya existe o datos incorrectos.' })
  async controlador_ath_reg(@Body() s_obj: RegisterAuthDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.auth_service.servicio_ath_reg(s_obj);

      if (o_response.result !== undefined) {
        const o_response_new = {
          message: o_response.message,
          statusCode: o_response.statusCode,
          result: {
            usu_usu_urn: o_response.result.usu_usu_urn,
            usu_usu_ura: o_response.result.usu_usu_ura,
            usu_usu_eml: o_response.result.usu_usu_eml,
            usu_usu_crt: o_response.result.usu_usu_crt,
            usu_usu_upd: o_response.result.usu_usu_upd
          }
        }
        res.status(o_response_new.statusCode);
        res.cookie('token', '');
        return o_response_new;
      } else {
        res.status(o_response.statusCode);
        res.cookie('token', '');
        return o_response;
      }
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @SkipThrottle({ default: false })
  @Post('/list-one-email')
  @ApiOperation({ summary: 'Buscar usuario por email' })
  @ApiResponse({ status: 200, description: 'Resultado de la búsqueda.' })
  async controlador_ath_gto(@Body() s_obj: CampoEmailDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.auth_service.servicio_ath_gto(s_obj);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/profile')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener perfil del usuario' })
  @ApiResponse({ status: 200, description: 'Perfil obtenido satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_ath_pfl(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.auth_service.servicio_ath_pfl(req);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Post('/send-email')
  @CheckPolicy('controlador_ath_eml')
  @ApiOperation({ summary: 'Enviar correo de recuperación o validación' })
  @ApiResponse({ status: 200, description: 'Correo enviado satisfactoriamente.' })
  async controlador_ath_eml(@Body() s_obj: EmailAuthDto, @Res({ passthrough: true }) res: Response): Promise<any> {
    try {
      const o_response = await this.auth_service.servicio_ath_eml(s_obj);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Post('/verificar-codigo')
  @CheckPolicy('controlador_ath_vrc')
  @ApiOperation({ summary: 'Verificar código enviado por correo' })
  @ApiResponse({ status: 200, description: 'Código correcto.' })
  @ApiResponse({ status: 400, description: 'Código incorrecto.' })
  async controlador_ath_vrc(@Body() s_obj: VerificarCodigoAuthDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.auth_service.servicio_ath_vrc(s_obj);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @SkipThrottle({ default: false })
  @Post('/rest-password')
  @CheckPolicy('controlador_ath_rsp')
  @ApiOperation({ summary: 'Restablecer contraseña' })
  @ApiResponse({ status: 200, description: 'Contraseña actualizada con éxito.' })
  async controlador_ath_rsp(@Body() s_obj: RestablecerPasswordAuthDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.auth_service.servicio_ath_rsp(s_obj);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }
}
