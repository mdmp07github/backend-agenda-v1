import { Inject, Injectable } from '@nestjs/common';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { entity_vehiculo } from './entities/vehiculo.entity';
import { v4 as uuidv4 } from 'uuid';
import type { Request } from 'express';
import { entity_usuario } from '../usuario/entities/usuario.entity';
import { Op } from "sequelize";

const o_page = "1";
const o_offset = 0;
const o_limit = 100;

@Injectable()
export class VehiculoService {

  async servicio_vhl_gtt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_vehiculo.findAndCountAll({
        where: {
          vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_vhl_gtf(s_vhl_vhl_num: string, s_vhl_vhl_plc: string, s_vhl_vhl_cdt: string, s_vhl_vhl_tlf: string, s_vhl_vhl_usu: string, s_req: Request) {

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
        vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      };

      if (s_vhl_vhl_num && s_vhl_vhl_num !== "0") {
        o_condiciones.vhl_vhl_num = {
          [Op.like]: `%${s_vhl_vhl_num}%`
        };
      }

      if (s_vhl_vhl_plc && s_vhl_vhl_plc !== "0") {
        o_condiciones.vhl_vhl_plc = {
          [Op.like]: `%${s_vhl_vhl_plc}%`
        };
      }

      if (s_vhl_vhl_cdt && s_vhl_vhl_cdt !== "0") {
        o_condiciones.vhl_vhl_cdt = {
          [Op.like]: `%${s_vhl_vhl_cdt}%`
        };
      }

      if (s_vhl_vhl_tlf && s_vhl_vhl_tlf !== "0") {
        o_condiciones.vhl_vhl_tlf = {
          [Op.like]: `%${s_vhl_vhl_tlf}%`
        };
      }

      if (s_vhl_vhl_usu && s_vhl_vhl_usu !== "0") {
        o_condiciones.vhl_vhl_usu = {
          [Op.like]: `%${s_vhl_vhl_usu}%`
        };
      }

      const o_obj = await entity_vehiculo.findAndCountAll({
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

  async servicio_vhl_gtp(s_page: any, s_records: any, s_req: Request) {

    let o_res: Record<string, any> = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      if (s_page === undefined && s_records === undefined) {
        const o_obj = await entity_vehiculo.findAndCountAll({
          where: {
            vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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
        const o_obj = await entity_vehiculo.findAndCountAll({
          where: {
            vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_vhl_gto(s_id: any, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_vehiculo.findAll({
        where: {
          id: s_id,
          vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_vhl_cnt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_ctd = await entity_vehiculo.count({
        where: {
          vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_vhl_ins(s_obj: CreateVehiculoDto, s_req: Request) {

    let o_res = {};
    try {

      const { vhl_vhl_num, vhl_vhl_plc, vhl_vhl_cdt, vhl_vhl_tlf } = s_obj;
      let o_id = uuidv4();

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      await entity_vehiculo.create({
        id: o_id,
        vhl_vhl_num: vhl_vhl_num,
        vhl_vhl_plc: vhl_vhl_plc,
        vhl_vhl_cdt: vhl_vhl_cdt,
        vhl_vhl_tlf: vhl_vhl_tlf,
        vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      })

      const o_obj_d = await entity_vehiculo.findByPk(o_id);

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
          vhl_vhl_num: o_obj_d.dataValues.vhl_vhl_num,
          vhl_vhl_plc: o_obj_d.dataValues.vhl_vhl_plc,
          vhl_vhl_cdt: o_obj_d.dataValues.vhl_vhl_cdt,
          vhl_vhl_tlf: o_obj_d.dataValues.vhl_vhl_tlf,
          vhl_vhl_usu: o_obj_d.dataValues.vhl_vhl_usu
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

  async servicio_vhl_upd(id: string, s_obj: UpdateVehiculoDto, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_b = await entity_vehiculo.findAll({
        where: {
          id: id,
          vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_b.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para actualizar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      await entity_vehiculo.update({ ...s_obj },
        {
          where: {
            id: id,
            vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
          }
        });

      const o_obj_d = await entity_vehiculo.findByPk(id);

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
          vhl_vhl_num: o_obj_d.dataValues.vhl_vhl_num,
          vhl_vhl_plc: o_obj_d.dataValues.vhl_vhl_plc,
          vhl_vhl_cdt: o_obj_d.dataValues.vhl_vhl_cdt,
          vhl_vhl_tlf: o_obj_d.dataValues.vhl_vhl_tlf,
          vhl_vhl_usu: o_obj_d.dataValues.vhl_vhl_usu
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

  async servicio_vhl_del(id: string, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_a = await entity_vehiculo.findAll({
        where: {
          id: id,
          vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_a.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para eliminar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      await entity_vehiculo.destroy({
        where: {
          id: id,
          vhl_vhl_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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
