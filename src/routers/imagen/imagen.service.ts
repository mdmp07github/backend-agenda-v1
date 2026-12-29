import { Inject, Injectable } from '@nestjs/common';
import { CreateImagenDto } from './dto/create-imagen.dto';
import { UpdateImagenDto } from './dto/update-imagen.dto';
import { entity_imagen } from './entities/imagen.entity';
import { v4 as uuidv4 } from 'uuid';
import type { Request } from 'express';
import { entity_usuario } from '../usuario/entities/usuario.entity';
import { Op } from "sequelize";

const o_page = "1";
const o_offset = 0;
const o_limit = 100;

@Injectable()
export class ImagenService {

  async servicio_img_gtt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_imagen.findAndCountAll({
        where: {
          img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_img_gtf(s_img_img_num: string, s_img_img_plc: string, s_img_img_des: string, s_img_img_tam: string, s_img_img_tip: string, s_img_img_usu: string, s_req: Request) {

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
        img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      };

      if (s_img_img_num && s_img_img_num !== "0") {
        o_condiciones.img_img_num = {
          [Op.like]: `%${s_img_img_num}%`
        };
      }

      if (s_img_img_plc && s_img_img_plc !== "0") {
        o_condiciones.img_img_plc = {
          [Op.like]: `%${s_img_img_plc}%`
        };
      }

      if (s_img_img_des && s_img_img_des !== "0") {
        o_condiciones.img_img_des = {
          [Op.like]: `%${s_img_img_des}%`
        };
      }

      if (s_img_img_tam && s_img_img_tam !== "0") {
        o_condiciones.img_img_tam = {
          [Op.like]: `%${s_img_img_tam}%`
        };
      }

      if (s_img_img_tip && s_img_img_tip !== "0") {
        o_condiciones.img_img_tip = {
          [Op.like]: `%${s_img_img_tip}%`
        };
      }

      if (s_img_img_usu && s_img_img_usu !== "0") {
        o_condiciones.img_img_usu = {
          [Op.like]: `%${s_img_img_usu}%`
        };
      }

      const o_obj = await entity_imagen.findAndCountAll({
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

  async servicio_img_gtp(s_page: any, s_records: any, s_req: Request) {

    let o_res: Record<string, any> = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      if (s_page === undefined && s_records === undefined) {
        const o_obj = await entity_imagen.findAndCountAll({
          where: {
            img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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
        const o_obj = await entity_imagen.findAndCountAll({
          where: {
            img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_img_gto(s_id: any, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_imagen.findAll({
        where: {
          id: s_id,
          img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_img_cnt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_ctd = await entity_imagen.count({
        where: {
          img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_img_ins(s_obj: CreateImagenDto, s_req: Request) {

    let o_res = {};
    try {

      const { img_img_num, img_img_plc, img_img_des, img_img_tam, img_img_tip } = s_obj;
      let o_id = uuidv4();

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      await entity_imagen.create({
        id: o_id,
        img_img_num: img_img_num,
        img_img_plc: img_img_plc,
        img_img_des: img_img_des,
        img_img_tam: img_img_tam,
        img_img_tip: img_img_tip,
        img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      })

      const o_obj_d = await entity_imagen.findByPk(o_id);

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
          img_img_num: o_obj_d.dataValues.img_img_num,
          img_img_plc: o_obj_d.dataValues.img_img_plc,
          img_img_des: o_obj_d.dataValues.img_img_des,
          img_img_tam: o_obj_d.dataValues.img_img_tam,
          img_img_tip: o_obj_d.dataValues.img_img_tip,
          img_img_usu: o_obj_d.dataValues.img_img_usu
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

  async servicio_img_upd(id: string, s_obj: UpdateImagenDto, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_b = await entity_imagen.findAll({
        where: {
          id: id,
          img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_b.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para actualizar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      await entity_imagen.update({ ...s_obj },
        {
          where: {
            id: id,
            img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
          }
        });

      const o_obj_d = await entity_imagen.findByPk(id);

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
          img_img_num: o_obj_d.dataValues.img_img_num,
          img_img_plc: o_obj_d.dataValues.img_img_plc,
          img_img_des: o_obj_d.dataValues.img_img_des,
          img_img_tam: o_obj_d.dataValues.img_img_tam,
          img_img_tip: o_obj_d.dataValues.img_img_tip,
          img_img_usu: o_obj_d.dataValues.img_img_usu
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

  async servicio_img_del(id: string, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_a = await entity_imagen.findAll({
        where: {
          id: id,
          img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_a.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para eliminar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      await entity_imagen.destroy({
        where: {
          id: id,
          img_img_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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
