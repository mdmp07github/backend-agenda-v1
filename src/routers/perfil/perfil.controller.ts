import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, Query, Put, Req, UseGuards } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { CreatePerfilDto } from './dto/create-perfil.dto';
import { UpdatePerfilDto } from './dto/update-perfil.dto';
import type { Request, Response } from 'express';
import { PoliciesGuard } from './perfil.guard';
import { CheckPolicy } from './perfil.decorator';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Perfil')
@ApiBearerAuth()
@UseGuards(PoliciesGuard)
@Controller('perfil')
export class PerfilController {
  constructor(private readonly perfil_service: PerfilService) { }

  @Get('/list-all')
  @CheckPolicy('servicio_prf_gtt')
  @ApiOperation({ summary: 'Listar todos los perfiles' })
  @ApiResponse({ status: 200, description: 'Perfiles obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_prf_gtt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.perfil_service.servicio_prf_gtt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-page')
  @CheckPolicy('servicio_prf_gtp')
  @ApiOperation({ summary: 'Listar perfiles paginados' })
  @ApiResponse({ status: 200, description: 'Lista paginada obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_prf_gtp(@Req() req: Request, @Query('page') page: any, @Query('records') records: any, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.perfil_service.servicio_prf_gtp(page, records, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-one/:id')
  @CheckPolicy('servicio_prf_gto')
  @ApiOperation({ summary: 'Obtener un perfil por ID' })
  @ApiResponse({ status: 200, description: 'Perfil obtenido satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Perfil no encontrado.' })
  async controlador_prf_gto(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.perfil_service.servicio_prf_gto(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/count')
  @CheckPolicy('servicio_prf_cnt')
  @ApiOperation({ summary: 'Contar perfiles' })
  @ApiResponse({ status: 200, description: 'Cantidad de perfiles obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_prf_cnt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.perfil_service.servicio_prf_cnt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Post('/insert')
  @CheckPolicy('servicio_prf_ins')
  @ApiOperation({ summary: 'Crear perfil' })
  @ApiResponse({ status: 201, description: 'Perfil creado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos del perfil inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_prf_ins(@Req() req: Request, @Body() s_obj: CreatePerfilDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.perfil_service.servicio_prf_ins(s_obj, req);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Patch('/update/:id')
  @CheckPolicy('servicio_prf_upd')
  @ApiOperation({ summary: 'Actualizar perfil' })
  @ApiResponse({ status: 200, description: 'Perfil actualizado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos de actualización inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Perfil no encontrado.' })
  async controlador_prf_upd(@Param('id') id: string, @Body() s_obj: UpdatePerfilDto, @Res({ passthrough: true }) res: Response, @Req() req: Request) {
    try {
      const o_response = await this.perfil_service.servicio_prf_upd(id, s_obj, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Delete('/delete/:id')
  @CheckPolicy('servicio_prf_del')
  @ApiOperation({ summary: 'Eliminar perfil' })
  @ApiResponse({ status: 200, description: 'Perfil eliminado satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Perfil no encontrado.' })
  async controlador_prf_del(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.perfil_service.servicio_prf_del(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/filter/:P1/:P2/:P3/:P4/:P5/:P6')
  @CheckPolicy('servicio_prf_gtf')
  @ApiOperation({ summary: 'Filtrar perfiles' })
  @ApiResponse({ status: 200, description: 'Perfiles filtrados obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Parámetros de filtro inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_prf_gtf(
    @Req() req: Request,
    @Param('P1') prf_prf_prs: string,
    @Param('P2') prf_prf_vst: string,
    @Param('P3') prf_prf_aut: string,
    @Param('P4') prf_prf_num: string,
    @Param('P5') prf_prf_cmp: string,
    @Param('P6') prf_prf_pcs: string,
    @Res({ passthrough: true }) res: Response
  ) {
    try {
      const o_response = await this.perfil_service.servicio_prf_gtf(prf_prf_prs, prf_prf_vst, prf_prf_aut, prf_prf_num, prf_prf_cmp, prf_prf_pcs, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }
}
