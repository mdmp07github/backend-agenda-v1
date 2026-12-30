import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, Query, Put, Req, UseGuards } from '@nestjs/common';
import { ImagenService } from './imagen.service';
import { CreateImagenDto } from './dto/create-imagen.dto';
import { UpdateImagenDto } from './dto/update-imagen.dto';
import type { Request, Response } from 'express';
import { PoliciesGuard } from './imagen.guard';
import { CheckPolicy } from './imagen.decorator';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Imagen')
@ApiBearerAuth()
@UseGuards(PoliciesGuard)
@Controller('imagen')
export class ImagenController {
  constructor(private readonly imagen_service: ImagenService) { }

  @Get('/list-all')
  @CheckPolicy('servicio_img_gtt')
  @ApiOperation({ summary: 'Listar todos los imagenes' })
  @ApiResponse({ status: 200, description: 'Imagenes obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_img_gtt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.imagen_service.servicio_img_gtt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-page')
  @CheckPolicy('servicio_img_gtp')
  @ApiOperation({ summary: 'Listar imagenes paginados' })
  @ApiResponse({ status: 200, description: 'Lista paginada obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_img_gtp(@Req() req: Request, @Query('page') page: any, @Query('records') records: any, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.imagen_service.servicio_img_gtp(page, records, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/list-one/:id')
  @CheckPolicy('servicio_img_gto')
  @ApiOperation({ summary: 'Obtener un imagen por ID' })
  @ApiResponse({ status: 200, description: 'Imagen obtenido satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Imagen no encontrado.' })
  async controlador_img_gto(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.imagen_service.servicio_img_gto(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/count')
  @CheckPolicy('servicio_img_cnt')
  @ApiOperation({ summary: 'Contar imagenes' })
  @ApiResponse({ status: 200, description: 'Cantidad de imagenes obtenida satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_img_cnt(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.imagen_service.servicio_img_cnt(req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Post('/insert')
  @CheckPolicy('servicio_img_ins')
  @ApiOperation({ summary: 'Crear imagen' })
  @ApiResponse({ status: 201, description: 'Imagen creado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos del imagen inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_img_ins(@Req() req: Request, @Body() s_obj: CreateImagenDto, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.imagen_service.servicio_img_ins(s_obj, req);
      res.status(o_response.statusCode)
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Patch('/update/:id')
  @CheckPolicy('servicio_img_upd')
  @ApiOperation({ summary: 'Actualizar imagen' })
  @ApiResponse({ status: 200, description: 'Imagen actualizado satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Datos de actualización inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Imagen no encontrado.' })
  async controlador_img_upd(@Param('id') id: string, @Body() s_obj: UpdateImagenDto, @Res({ passthrough: true }) res: Response, @Req() req: Request) {
    try {
      const o_response = await this.imagen_service.servicio_img_upd(id, s_obj, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Delete('/delete/:id')
  @CheckPolicy('servicio_img_del')
  @ApiOperation({ summary: 'Eliminar imagen' })
  @ApiResponse({ status: 200, description: 'Imagen eliminado satisfactoriamente.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  @ApiResponse({ status: 404, description: 'Imagen no encontrado.' })
  async controlador_img_del(@Req() req: Request, @Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    try {
      const o_response = await this.imagen_service.servicio_img_del(id, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }

  @Get('/filter/:P1/:P2/:P3/:P4/:P5/:P6')
  @CheckPolicy('servicio_img_gtf')
  @ApiOperation({ summary: 'Filtrar imagenes' })
  @ApiResponse({ status: 200, description: 'Imagenes filtrados obtenidos satisfactoriamente.' })
  @ApiResponse({ status: 400, description: 'Parámetros de filtro inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  async controlador_img_gtf(
    @Req() req: Request,
    @Param('P1') img_img_num: string,
    @Param('P2') img_img_plc: string,
    @Param('P3') img_img_des: string,
    @Param('P4') img_img_tam: string,
    @Param('P5') img_img_tip: string,
    @Param('P6') img_img_usu: string,
    @Res({ passthrough: true }) res: Response
  ) {
    try {
      const o_response = await this.imagen_service.servicio_img_gtf(img_img_num, img_img_plc, img_img_des, img_img_tam, img_img_tip, img_img_usu, req);
      res.status(o_response.statusCode);
      return o_response;
    } catch (error: { response: any; statusCode: number } | any) {
      throw new HttpException(error.response, error.statusCode);
    }
  }
}
