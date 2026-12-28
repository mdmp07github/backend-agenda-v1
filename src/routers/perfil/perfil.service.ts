import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { CreatePerfilDto } from './dto/create-perfil.dto';
import { UpdatePerfilDto } from './dto/update-perfil.dto';
import { entity_perfil } from './entities/perfil.entity';
import { v4 as uuidv4 } from 'uuid';
import type { Request } from 'express';
import { entity_usuario } from '../usuario/entities/usuario.entity';
import { Op } from "sequelize";

interface PerfilCacheResponse {
  message: string[];
  statusCode: number;
  page: string;
  pages: number;
  result: {
    count: number;
    rows: Array<{
      id: string;
      prf_prf_prs: string;
      prf_prf_vst: string;
      prf_prf_aut: string;
      prf_prf_num: string;
      prf_prf_cmp: string;
      prf_prf_pcs: string;
      prf_prf_usu: string;
      createdAt: string;
      updatedAt: string;
    }>;
  };
}

const o_page = "1";
const o_offset = 0;
const o_limit = 100;

@Injectable()
export class PerfilService {

  async servicio_prf_gtt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_perfil.findAndCountAll({
        where: {
          prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_prf_gtf(s_prf_prf_prs: string, s_prf_prf_vst: string, s_prf_prf_aut: string, s_prf_prf_num: string, s_prf_prf_cmp: string, s_prf_prf_pcs: string, s_req: Request) {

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
        prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      };

      if (s_prf_prf_prs && s_prf_prf_prs !== "0") {
        o_condiciones.prf_prf_prs = {
          [Op.like]: `%${s_prf_prf_prs}%`
        };
      }

      if (s_prf_prf_vst && s_prf_prf_vst !== "0") {
        o_condiciones.prf_prf_vst = {
          [Op.like]: `%${s_prf_prf_vst}%`
        };
      }

      if (s_prf_prf_aut && s_prf_prf_aut !== "0") {
        o_condiciones.prf_prf_aut = {
          [Op.like]: `%${s_prf_prf_aut}%`
        };
      }

      if (s_prf_prf_num && s_prf_prf_num !== "0") {
        o_condiciones.prf_prf_num = {
          [Op.like]: `%${s_prf_prf_num}%`
        };
      }

      if (s_prf_prf_cmp && s_prf_prf_cmp !== "0") {
        o_condiciones.prf_prf_cmp = {
          [Op.like]: `%${s_prf_prf_cmp}%`
        };
      }

      if (s_prf_prf_pcs && s_prf_prf_pcs !== "0") {
        o_condiciones.prf_prf_pcs = {
          [Op.like]: `%${s_prf_prf_pcs}%`
        };
      }

      const o_obj = await entity_perfil.findAndCountAll({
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

  async servicio_prf_gtp(s_page: any, s_records: any, s_req: Request) {

    let o_res: Record<string, any> = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      if (s_page === undefined && s_records === undefined) {
        const o_obj = await entity_perfil.findAndCountAll({
          where: {
            prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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
        const o_obj = await entity_perfil.findAndCountAll({
          where: {
            prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_prf_gto(s_id: any, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj = await entity_perfil.findAll({
        where: {
          id: s_id,
          prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_prf_cnt(s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_ctd = await entity_perfil.count({
        where: {
          prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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

  async servicio_prf_ins(s_obj: CreatePerfilDto, s_req: Request) {

    let o_res = {};
    try {

      const { prf_prf_prs, prf_prf_vst, prf_prf_aut, prf_prf_num, prf_prf_cmp, prf_prf_pcs } = s_obj;
      let o_id = uuidv4();

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      await entity_perfil.create({
        id: o_id,
        prf_prf_prs: prf_prf_prs,
        prf_prf_vst: prf_prf_vst,
        prf_prf_aut: prf_prf_aut,
        prf_prf_num: prf_prf_num,
        prf_prf_cmp: prf_prf_cmp,
        prf_prf_pcs: prf_prf_pcs,
        prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
      })

      const o_obj_d = await entity_perfil.findByPk(o_id);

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
          prf_prf_prs: o_obj_d.dataValues.prf_prf_prs,
          prf_prf_vst: o_obj_d.dataValues.prf_prf_vst,
          prf_prf_aut: o_obj_d.dataValues.prf_prf_aut,
          prf_prf_num: o_obj_d.dataValues.prf_prf_num,
          prf_prf_cmp: o_obj_d.dataValues.prf_prf_cmp,
          prf_prf_pcs: o_obj_d.dataValues.prf_prf_pcs,
          prf_prf_usu: o_obj_d.dataValues.prf_prf_usu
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

  async servicio_prf_upd(id: string, s_obj: UpdatePerfilDto, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_b = await entity_perfil.findAll({
        where: {
          id: id,
          prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_b.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para actualizar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      await entity_perfil.update({ ...s_obj },
        {
          where: {
            id: id,
            prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
          }
        });

      const o_obj_d = await entity_perfil.findByPk(id);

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
          prf_prf_prs: o_obj_d.dataValues.prf_prf_prs,
          prf_prf_vst: o_obj_d.dataValues.prf_prf_vst,
          prf_prf_aut: o_obj_d.dataValues.prf_prf_aut,
          prf_prf_num: o_obj_d.dataValues.prf_prf_num,
          prf_prf_cmp: o_obj_d.dataValues.prf_prf_cmp,
          prf_prf_pcs: o_obj_d.dataValues.prf_prf_pcs,
          prf_prf_usu: o_obj_d.dataValues.prf_prf_usu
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

  async servicio_prf_del(id: string, s_req: Request) {

    let o_res = {};
    try {

      const o_obj_usu_correo = await entity_usuario.findAll({
        attributes: ['usu_usu_eml'],
        where: {
          id: s_req.user.id
        }
      });

      const o_obj_a = await entity_perfil.findAll({
        where: {
          id: id,
          prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
        }
      });

      if (o_obj_a.length === 0) {
        return o_res = {
          message: ["No se encontró el registro para eliminar"],
          error: "Not Found",
          statusCode: 404
        }
      }

      await entity_perfil.destroy({
        where: {
          id: id,
          prf_prf_usu: o_obj_usu_correo[0].dataValues.usu_usu_eml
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
