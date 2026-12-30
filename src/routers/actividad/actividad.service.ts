import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateActividadDto } from './dto/create-actividad.dto';
import { UpdateActividadDto } from './dto/update-actividad.dto';
import { entity_actividad } from './entities/actividad.entity';
import { v4 as uuidv4 } from 'uuid';
import type { Request } from 'express';
import { entity_usuario } from '../usuario/entities/usuario.entity';
import { Op } from "sequelize";

const o_page = "1";
const o_offset = 0;
const o_limit = 100;

function parseYyyyMmDdHhMmToDate(raw: string): Date {

  const year = Number(raw.slice(0, 4));
  const month = Number(raw.slice(4, 6)) - 1;
  const day = Number(raw.slice(6, 8));
  const hour = Number(raw.slice(8, 10));
  const minute = Number(raw.slice(10, 12));

  const date = new Date(year, month, day, hour, minute, 0, 0);

  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day ||
    date.getHours() !== hour ||
    date.getMinutes() !== minute
  ) {
    throw new BadRequestException('Fecha y hora inválidas en atd_atd_fyh.');
  }

  return date;
}

@Injectable()
export class ActividadService {

  async servicio_atd_gtt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_actividad.findAndCountAll({
        where: {
          atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj.count === 0) {
        return o_res = {
          message: ["No se encontró ningún registro"],
          statusCode: 200,
          result: o_obj
        }
      }

      return o_res = {
        message: ["Lista completa de registros"],
        statusCode: 200,
        result: o_obj
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Error desconocido";
      return o_res = {
        message: [errorMessage],
        error: "Solicitud incorrecta",
        statusCode: 400
      }
    }
  }

  async servicio_atd_gtf(s_atd_atd_num: string, s_atd_atd_plc: string, s_atd_atd_des: string, s_atd_atd_fci: string, s_atd_atd_fcf: string, s_atd_atd_deu: string, s_atd_atd_std: string, s_atd_atd_usu: string, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      if (!o_obj_usu_correo) {
        return {
          message: ["Usuario no autorizado"],
          statusCode: 401
        };
      }

      let o_condiciones: any = {
        atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      };

      if (s_atd_atd_num && s_atd_atd_num !== "0") {
        o_condiciones.atd_atd_num = {
          [Op.like]: `%${s_atd_atd_num}%`
        };
      }

      if (s_atd_atd_plc && s_atd_atd_plc !== "0") {
        o_condiciones.atd_atd_plc = {
          [Op.like]: `%${s_atd_atd_plc}%`
        };
      }

      if (s_atd_atd_des && s_atd_atd_des !== "0") {
        o_condiciones.atd_atd_des = {
          [Op.like]: `%${s_atd_atd_des}%`
        };
      }

      const oTieneFci = Boolean(s_atd_atd_fci && s_atd_atd_fci !== "0");
      const oTieneFcf = Boolean(s_atd_atd_fcf && s_atd_atd_fcf !== "0");

      const oFechaInicio = oTieneFci ? parseYyyyMmDdHhMmToDate(s_atd_atd_fci) : undefined;
      const oFechaFin = oTieneFcf ? parseYyyyMmDdHhMmToDate(s_atd_atd_fcf) : undefined;

      if (s_atd_atd_fci && s_atd_atd_fci !== "0" && s_atd_atd_fcf && s_atd_atd_fcf !== "0") {
        o_condiciones.atd_atd_fyh = {
          [Op.between]: [oFechaInicio, oFechaFin]
        };
      }

      if (s_atd_atd_fci && s_atd_atd_fci !== "0" && s_atd_atd_fcf === "0") {
        o_condiciones.atd_atd_fyh = {
          [Op.lte]: oFechaInicio
        };
      }

      if (s_atd_atd_fci === "0" && s_atd_atd_fcf && s_atd_atd_fcf !== "0") {
        o_condiciones.atd_atd_fyh = {
          [Op.gte]: oFechaFin
        };
      }

      if (s_atd_atd_deu && s_atd_atd_deu !== "0") {
        o_condiciones.atd_atd_deu = {
          [Op.like]: `%${s_atd_atd_deu}%`
        };
      }

      if (s_atd_atd_std && s_atd_atd_std !== "0") {
        o_condiciones.atd_atd_std = {
          [Op.like]: `%${s_atd_atd_std}%`
        };
      }

      if (s_atd_atd_usu && s_atd_atd_usu !== "0") {
        o_condiciones.atd_atd_usu = {
          [Op.like]: `%${s_atd_atd_usu}%`
        };
      }

      const o_obj = await entity_actividad.findAndCountAll({
        where: o_condiciones,
        order: [['createdAt', 'DESC']]
      });

      return o_res = {
        message: o_obj.count === 0 ? ["No se encontró ningún registro"] : ["Lista de registros"],
        statusCode: 200,
        result: o_obj
      };

    } catch (error: any) {
      console.error(error);
      return o_res = {
        message: [error.message],
        error: "Solicitud incorrecta",
        statusCode: 400
      };
    }
  }

  async servicio_atd_gtp(s_page: any, s_records: any, s_req: Request) {

    let o_res: Record<string, any> = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      if (s_page === undefined && s_records === undefined) {
        const o_obj = await entity_actividad.findAndCountAll({
          where: {
            atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
          },
          offset: o_offset,
          limit: o_limit,
        });

        const total_pages = Math.ceil(o_obj.count / parseInt(s_records) || 1);

        if (o_obj.count === 0) {
          return o_res = {
            message: ["No se encontró ningún registro"],
            statusCode: 200,
            page: o_page,
            pages: total_pages,
            result: o_obj
          }
        }

        o_res = {
          message: ["Lista parcial de registros"],
          statusCode: 200,
          page: o_page,
          pages: total_pages,
          result: o_obj
        }

        return o_res;

      } else {
        const o_obj = await entity_actividad.findAndCountAll({
          where: {
            atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
          },
          offset: (parseInt(s_page) - 1) * s_records,
          limit: s_records,
        });

        const total_pages = Math.ceil(o_obj.count / parseInt(s_records) || 1);

        if (o_obj.count === 0) {
          return o_res = {
            message: ["No se encontró ningún registro"],
            statusCode: 200,
            page: o_page,
            pages: total_pages,
            result: o_obj
          }
        }

        o_res = {
          message: ["Lista parcial de registros"],
          statusCode: 200,
          page: s_page,
          pages: total_pages,
          result: o_obj
        }

        return o_res;
      }
    } catch (error: any) {
      return o_res = {
        message: [error.message],
        error: "Solicitud incorrecta",
        statusCode: 400
      }
    }
  }

  async servicio_atd_gto(s_id: any, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_actividad.findAll({
        where: {
          id: s_id,
          atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj.length === 0) {
        return o_res = {
          message: ["No se encontró ningún registro"],
          statusCode: 200,
          result: o_obj
        }
      }

      return o_res = {
        message: ["Se obtuvo un registro"],
        statusCode: 200,
        result: o_obj
      }
    } catch (error: any) {
      return o_res = {
        message: [error.message],
        error: "Solicitud incorrecta",
        statusCode: 400
      }
    }
  }

  async servicio_atd_cnt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_ctd = await entity_actividad.count({
        where: {
          atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      return o_res = {
        message: ["Cantidad total de registros"],
        statusCode: 200,
        result: {
          total: o_ctd
        }
      }
    } catch (error: any) {
      return o_res = {
        message: [error.message],
        error: "Solicitud incorrecta",
        statusCode: 400
      }
    }
  }

  async servicio_atd_ins(s_obj: CreateActividadDto, s_req: Request) {

    let o_res = {};
    try {

      const { atd_atd_num, atd_atd_plc, atd_atd_des, atd_atd_fyh, atd_atd_deu, atd_atd_std } = s_obj;
      let o_id = uuidv4();

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const oFechaActividad = parseYyyyMmDdHhMmToDate(atd_atd_fyh);

      await entity_actividad.create({
        id: o_id,
        atd_atd_num: atd_atd_num,
        atd_atd_plc: atd_atd_plc,
        atd_atd_des: atd_atd_des,
        atd_atd_fyh: oFechaActividad,
        atd_atd_deu: atd_atd_deu,
        atd_atd_std: atd_atd_std,
        atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      })

      const o_obj_d = await entity_actividad.findByPk(o_id);

      if (!o_obj_d) {
        return o_res = {
          message: ["Error al recuperar el registro creado"],
          error: "Internal Server Error",
          statusCode: 500
        }
      }

      return o_res = {
        message: ["Se registró el registro exitosamente"],
        statusCode: 201,
        result: {
          id: o_obj_d.dataValues.id,
          atd_atd_num: o_obj_d.dataValues.atd_atd_num,
          atd_atd_plc: o_obj_d.dataValues.atd_atd_plc,
          atd_atd_des: o_obj_d.dataValues.atd_atd_des,
          atd_atd_fyh: o_obj_d.dataValues.atd_atd_fyh,
          atd_atd_deu: o_obj_d.dataValues.atd_atd_deu,
          atd_atd_std: o_obj_d.dataValues.atd_atd_std,
          atd_atd_usu: o_obj_d.dataValues.atd_atd_usu
        }
      }
    } catch (error: any) {
      return o_res = {
        message: [error.message],
        error: "Solicitud incorrecta",
        statusCode: 400
      }
    }
  }

  async servicio_atd_upd(id: string, s_obj: UpdateActividadDto, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_b = await entity_actividad.findAll({
        where: {
          id: id,
          atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_b.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para actualizar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      const oPayloadActualizacion = {
        ...s_obj,
        ...(s_obj.atd_atd_fyh !== undefined
          ? { atd_atd_fyh: parseYyyyMmDdHhMmToDate(s_obj.atd_atd_fyh) }
          : {}),
      };

      await entity_actividad.update(oPayloadActualizacion,
        {
          where: {
            id: id,
            atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
          }
        });

      const o_obj_d = await entity_actividad.findByPk(id);

      if (!o_obj_d) {
        return o_res = {
          message: ["Error al recuperar el registro actualizado"],
          error: "Internal Server Error",
          statusCode: 500
        }
      }

      return o_res = {
        message: ["Se actualizó el registro exitosamente"],
        statusCode: 200,
        result: {
          id: o_obj_d.dataValues.id,
          atd_atd_num: o_obj_d.dataValues.atd_atd_num,
          atd_atd_plc: o_obj_d.dataValues.atd_atd_plc,
          atd_atd_des: o_obj_d.dataValues.atd_atd_des,
          atd_atd_fyh: o_obj_d.dataValues.atd_atd_fyh,
          atd_atd_deu: o_obj_d.dataValues.atd_atd_deu,
          atd_atd_std: o_obj_d.dataValues.atd_atd_std,
          atd_atd_usu: o_obj_d.dataValues.atd_atd_usu
        }
      }
    } catch (error: any) {
      return o_res = {
        message: [error.message],
        error: "Solicitud incorrecta",
        statusCode: 400
      }
    }
  }

  async servicio_atd_del(id: string, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_a = await entity_actividad.findAll({
        where: {
          id: id,
          atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_a.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para eliminar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      await entity_actividad.destroy({
        where: {
          id: id,
          atd_atd_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      })

      return o_res = {
        message: ["Se eliminó el registro exitosamente"],
        statusCode: 200,
        result: {
          id: id
        }
      }
    } catch (error: any) {
      return o_res = {
        message: [error.message],
        error: "Solicitud incorrecta",
        statusCode: 400
      }
    }
  }
}
