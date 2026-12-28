import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class ValidateTokenMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    
    const authHeader = (req.headers['authorization'] || req.headers['Authorization']) as string | undefined;
    const { token: cookieToken } = req.cookies || {};

    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.split(' ')[1]?.trim()
        : undefined;

    const candidates = [bearerToken, cookieToken].filter((t): t is string => Boolean(t));

    if (candidates.length === 0) {
      return next(
        new HttpException(
          {
            message: ['Tu sesión no es válida o ha expirado. Por favor, vuelve a iniciar sesión'],
            error: 'Unauthorized',
            statusCode: 401,
          },
          HttpStatus.UNAUTHORIZED,
        ),
      );
    }

    const secret = process.env.POSTGRES_SECRET || '';

    const tryVerify = (index: number) => {
      if (index >= candidates.length) {
        return next(
          new HttpException(
            {
              message: ['No tienes permisos para acceder a este recurso'],
              error: 'Forbidden',
              statusCode: 403,
            },
            HttpStatus.FORBIDDEN,
          ),
        );
      }

      jwt.verify(candidates[index], secret, (err: any, user: any) => {
        if (err) {
          return tryVerify(index + 1);
        }

        req.user = user;
        return next();
      });
    };

    tryVerify(0);
  }
}