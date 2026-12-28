import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CHECK_POLICY_KEY } from './perfil.decorator';
import { entity_usuario } from '../usuario/entities/usuario.entity';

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

    if (!oUser || !oUser.id) throw new ForbiddenException('El usuario no está autorizado');

    const oUsuarioDb = await entity_usuario.findByPk(oUser.id, {
      attributes: ['usu_usu_aut'],
    });

    if (!oUsuarioDb) throw new ForbiddenException('Usuario no encontrado');

    const oUsuAut = oUsuarioDb.dataValues.usu_usu_aut;

    if (oUsuAut == 'A') {
      return true;
    }

    throw new ForbiddenException('No cuenta con los permisos necesarios para realizar esta acción');
  }
}