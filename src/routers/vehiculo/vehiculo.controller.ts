import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, Query, Put, Req, UseGuards } from '@nestjs/common';
import { VehiculoService } from './vehiculo.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import type { Request, Response } from 'express';
import { PoliciesGuard } from './vehiculo.guard';
import { CheckPolicy } from './vehiculo.decorator';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Vehiculo')
@ApiBearerAuth()
@UseGuards(PoliciesGuard)
@Controller('vehiculo')
export class VehiculoController {
  constructor(private readonly vehiculo_service: VehiculoService) { }

  @Get('/list-all')
  @CheckPolicy('servicio_vhl_gtt')
  @ApiOperation({ summary: 'Listar todos los vehiculoes' })
  @ApiResponse({ status: 200, description: 'Vehiculoes obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_vhl_gtt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_gtt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-page')
  @CheckPolicy('servicio_vhl_gtp')
  @ApiOperation({ summary: 'Listar vehiculoes paginados' })
  @ApiResponse({ status: 200, description: 'Lista paginada obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_vhl_gtp(@Req() req: Request, @Query('page') page: any, @Query('records') records: any, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_gtp(page, records, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-one/:id')
  @CheckPolicy('servicio_vhl_gto')
  @ApiOperation({ summary: 'Obtener un vehiculo por ID' })
  @ApiResponse({ status: 200, description: 'Vehiculo obtenido satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Vehiculo no encontrado.' })
  async controlador_vhl_gto(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_gto(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/count')
  @CheckPolicy('servicio_vhl_cnt')
  @ApiOperation({ summary: 'Contar vehiculoes' })
  @ApiResponse({ status: 200, description: 'Cantidad de vehiculoes obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_vhl_cnt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_cnt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Post('/insert')
  @CheckPolicy('servicio_vhl_ins')
  @ApiOperation({ summary: 'Crear vehiculo' })
  @ApiResponse({ status: 201, description: 'Vehiculo creado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos del vehiculo inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_vhl_ins(@Req() req: Request, @Body() s_obj: CreateVehiculoDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_ins(s_obj, req);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Patch('/update/:id')
  @CheckPolicy('servicio_vhl_upd')
  @ApiOperation({ summary: 'Actualizar vehiculo' })
  @ApiResponse({ status: 200, description: 'Vehiculo actualizado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos de actualización inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Vehiculo no encontrado.' })
  async controlador_vhl_upd(@Param('id') id: string, @Body() s_obj: UpdateVehiculoDto, @Res({ passthrough: true }) res: Response, @Req() req: Request) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_upd(id, s_obj, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Delete('/delete/:id')
  @CheckPolicy('servicio_vhl_del')
  @ApiOperation({ summary: 'Eliminar vehiculo' })
  @ApiResponse({ status: 200, description: 'Vehiculo eliminado satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Vehiculo no encontrado.' })
  async controlador_vhl_del(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_del(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/filter/:P1/:P2/:P3/:P4/:P5')
  @CheckPolicy('servicio_vhl_gtf')
  @ApiOperation({ summary: 'Filtrar vehiculos' })
  @ApiResponse({ status: 200, description: 'Vehiculos filtrados obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Parámetros de filtro inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_vhl_gtf(
    @Req() req: Request,
    @Param('P1') vhl_vhl_num: string,
    @Param('P2') vhl_vhl_plc: string,
    @Param('P3') vhl_vhl_cdt: string,
    @Param('P4') vhl_vhl_tlf: string,
    @Param('P5') vhl_vhl_usu: string,
    @Res({ passthrough: true }) res: Response
  ) {
    try {
      const o_response = await this.vehiculo_service.servicio_vhl_gtf(vhl_vhl_num, vhl_vhl_plc, vhl_vhl_cdt, vhl_vhl_tlf, vhl_vhl_usu, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }
}
