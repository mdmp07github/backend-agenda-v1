import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, Query, Put, UseGuards } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import type { Response } from 'express';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { PoliciesGuard } from './usuario.guard';
import { CheckPolicy } from './usuario.decorator';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

class CampoIdDto {
  @IsString({ message: 'El campo "ID" debe ser de tipo string.' })
  @IsNotEmpty({ message: 'El campo "ID" no debe estar vacio.' })
  id: string
}

@ApiTags('Usuario')
@ApiBearerAuth()
@UseGuards(PoliciesGuard)
@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuario_service: UsuarioService) { }

  @Get('/list-one')
  @CheckPolicy('servicio_usu_gto')
  @ApiOperation({ summary: 'Obtener un usuario' })
  @ApiResponse({ status: 200, description: 'Usuario obtenido satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
  async controlador_usu_gto(@Body() s_obj: CampoIdDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.usuario_service.servicio_usu_gto(s_obj);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Patch('/update/:id')
  @CheckPolicy('servicio_usu_udp')
  @ApiOperation({ summary: 'Actualizar usuario' })
  @ApiResponse({ status: 200, description: 'Usuario actualizado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos de actualización inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
  async controlador_tip_udp(@Param('id') id: string, @Body() s_obj: UpdateUsuarioDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.usuario_service.servicio_usu_udp(id, s_obj);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }
}
