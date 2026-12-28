import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CHECK_POLICY_KEY } from './actividad.decorator';
import { entity_usuario } from '../usuario/entities/usuario.entity';
import { entity_perfil } from '../perfil/entities/perfil.entity';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(private reflector: Reflector) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const oAction = this.reflector.getAllAndOverride<string>(CHECK_POLICY_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!oAction) {
      return true;
    }

    const oRequest = context.switchToHttp().getRequest();
    const oUser = oRequest.user;
    const oCorreoSis = oUser?.usu_usu_eml || "";

    if (!oUser || !oUser.id) throw new ForbiddenException('El usuario no está autorizado');

    const oUsuarioDb = await entity_usuario.findByPk(oUser.id, {
      attributes: ['usu_usu_aut', 'usu_usu_act', 'usu_usu_cof'],
    });

    const oPerfilesDb = await entity_perfil.findAll({
      where: {
        prf_prf_vst: "atd",
        prf_prf_prs: oCorreoSis
      },
      attributes: ['prf_prf_aut', 'prf_prf_num', 'prf_prf_cmp', 'prf_prf_pcs']
    });

    if (!oUsuarioDb) throw new ForbiddenException('Usuario no encontrado');

    const oUsuAutRaw = oUsuarioDb.dataValues.usu_usu_aut;
    const oUsuAutSet = new Set(
      String(oUsuAutRaw || '')
        .split('-')
        .map((aut) => aut.trim())
        .filter(Boolean),
    );

    if (oUsuAutSet.has('A')) {
      return true;
    }

    const oUsuAct = oUsuarioDb.dataValues.usu_usu_act;
    if (oUsuAct !== 'S') {
      throw new ForbiddenException('El usuario se encuentra inactivo');
    }

    const oUsuCof = oUsuarioDb.dataValues.usu_usu_cof;
    if (oUsuCof !== 'S') {
      throw new ForbiddenException('El usuario no confirmó su cuenta');
    }

    if (!oPerfilesDb || oPerfilesDb.length === 0) {
      throw new ForbiddenException('El usuario no tiene permisos asignados');
    }

    const oAutorizaciones = oPerfilesDb.map((perfil) => {
      const d = perfil.dataValues;
      return {
        cmp_aut: d.prf_prf_aut,
        cmp_prl: `${d.prf_prf_num || ''}-${d.prf_prf_cmp || ''}-${d.prf_prf_pcs || ''}`
      };
    });

    const oBaseServices = [
      'servicio_atd_cnt',
    ];

    const oAllowedActionsAut = new Set<string>();
    const oServiciosPorAut: Record<string, Record<string, string>> = {
      'V-C': {
        '001-lis-gtt': 'servicio_atd_gtt',
        '001-lis-gtf': 'servicio_atd_gtf',
        '001-lis-gtp': 'servicio_atd_gtp',
        '001-lis-gto': 'servicio_atd_gto',
        '002-btn-ins': 'servicio_atd_ins',
        '002-btn-upd': 'servicio_atd_upd',
        '002-btn-del': 'servicio_atd_del',
      },
      'D': {
        '002-lis-gtp': 'servicio_atd_gtp',
        '002-lis-gto': 'servicio_atd_gto',
      },
    };

    function getServiciosDeAutorizacion(aut: string): Record<string, string> | undefined {
      if (oServiciosPorAut[aut]) {
        return oServiciosPorAut[aut];
      }

      const claveGrupo = Object.keys(oServiciosPorAut).find((key) =>
        key
          .split('-')
          .map((k) => k.trim())
          .includes(aut),
      );

      return claveGrupo ? oServiciosPorAut[claveGrupo] : undefined;
    }

    oAutorizaciones.forEach((auth) => {
      const aut = auth.cmp_aut?.trim();
      if (!aut || !oUsuAutSet.has(aut)) return;

      const oPerfil = auth.cmp_prl.trim();
      const mapaServicios = getServiciosDeAutorizacion(aut);
      const servicio = mapaServicios?.[oPerfil];

      if (servicio) {
        oBaseServices.forEach((s) => oAllowedActionsAut.add(s));
        oAllowedActionsAut.add(servicio);
      }
    });

    if (oAllowedActionsAut.has(oAction)) {
      return true;
    }

    throw new ForbiddenException('No cuenta con los permisos necesarios para realizar esta acción');
  }
}