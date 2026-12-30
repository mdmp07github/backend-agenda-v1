import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, Query, Put, Req, UseGuards } from '@nestjs/common';
import { ActividadService } from './actividad.service';
import { CreateActividadDto } from './dto/create-actividad.dto';
import { UpdateActividadDto } from './dto/update-actividad.dto';
import type { Request, Response } from 'express';
import { PoliciesGuard } from './actividad.guard';
import { CheckPolicy } from './actividad.decorator';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Actividad')
@ApiBearerAuth()
@UseGuards(PoliciesGuard)
@Controller('actividad')
export class ActividadController {
  constructor(private readonly actividad_service: ActividadService) { }

  @Get('/list-all')
  @CheckPolicy('servicio_atd_gtt')
  @ApiOperation({ summary: 'Listar todos los actividades' })
  @ApiResponse({ status: 200, description: 'Actividades obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_atd_gtt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.actividad_service.servicio_atd_gtt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-page')
  @CheckPolicy('servicio_atd_gtp')
  @ApiOperation({ summary: 'Listar actividades paginados' })
  @ApiResponse({ status: 200, description: 'Lista paginada obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_atd_gtp(@Req() req: Request, @Query('page') page: any, @Query('records') records: any, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.actividad_service.servicio_atd_gtp(page, records, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-one/:id')
  @CheckPolicy('servicio_atd_gto')
  @ApiOperation({ summary: 'Obtener un actividad por ID' })
  @ApiResponse({ status: 200, description: 'Actividad obtenido satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Actividad no encontrado.' })
  async controlador_atd_gto(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.actividad_service.servicio_atd_gto(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/count')
  @CheckPolicy('servicio_atd_cnt')
  @ApiOperation({ summary: 'Contar actividades' })
  @ApiResponse({ status: 200, description: 'Cantidad de actividades obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_atd_cnt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.actividad_service.servicio_atd_cnt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Post('/insert')
  @CheckPolicy('servicio_atd_ins')
  @ApiOperation({ summary: 'Crear actividad' })
  @ApiResponse({ status: 201, description: 'Actividad creado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos del actividad inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_atd_ins(@Req() req: Request, @Body() s_obj: CreateActividadDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.actividad_service.servicio_atd_ins(s_obj, req);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Patch('/update/:id')
  @CheckPolicy('servicio_atd_upd')
  @ApiOperation({ summary: 'Actualizar actividad' })
  @ApiResponse({ status: 200, description: 'Actividad actualizado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos de actualización inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Actividad no encontrado.' })
  async controlador_atd_upd(@Param('id') id: string, @Body() s_obj: UpdateActividadDto, @Res({ passthrough: true }) res: Response, @Req() req: Request) {
    try {
      const o_response = await this.actividad_service.servicio_atd_upd(id, s_obj, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Delete('/delete/:id')
  @CheckPolicy('servicio_atd_del')
  @ApiOperation({ summary: 'Eliminar actividad' })
  @ApiResponse({ status: 200, description: 'Actividad eliminado satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Actividad no encontrado.' })
  async controlador_atd_del(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.actividad_service.servicio_atd_del(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/filter/:P1/:P2/:P3/:P4/:P5/:P6/:P7/:P8')
  @CheckPolicy('servicio_atd_gtf')
  @ApiOperation({ summary: 'Filtrar actividades' })
  @ApiResponse({ status: 200, description: 'Actividades filtrados obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Parámetros de filtro inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_atd_gtf(
    @Req() req: Request,
    @Param('P1') atd_atd_num: string,
    @Param('P2') atd_atd_plc: string,
    @Param('P3') atd_atd_des: string,
    @Param('P4') atd_atd_fci: string,
    @Param('P5') atd_atd_fcf: string,
    @Param('P6') atd_atd_deu: string,
    @Param('P7') atd_atd_std: string,
    @Param('P8') atd_atd_usu: string,
    @Res({ passthrough: true }) res: Response
  ) {
    try {
      const o_response = await this.actividad_service.servicio_atd_gtf(atd_atd_num, atd_atd_plc, atd_atd_des, atd_atd_fci, atd_atd_fcf, atd_atd_deu, atd_atd_std, atd_atd_usu, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }
}
