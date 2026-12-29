/* import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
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
} */

import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class ValidateTokenMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const authHeader = (req.headers['authorization'] || req.headers['Authorization']) as
      | string
      | undefined;
    const rawCookieToken = req.cookies?.token as string | undefined;

    const normalizeToken = (value?: string): string | undefined => {
      const trimmed = value?.trim();
      if (!trimmed || trimmed === 'null' || trimmed === 'undefined') {
        return undefined;
      }
      return trimmed;
    };

    const bearerRaw =
      authHeader && /^Bearer\s+/i.test(authHeader)
        ? authHeader.replace(/^Bearer\s+/i, '')
        : undefined;

    const bearerToken = normalizeToken(bearerRaw);
    const cookieToken = normalizeToken(rawCookieToken);

    const tokenToValidate = bearerToken ?? cookieToken;
    const isBearer = Boolean(bearerToken);

    if (!tokenToValidate) {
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

    jwt.verify(tokenToValidate, secret, (err: any, user: any) => {
      if (err) {
        return next(
          new HttpException(
            {
              message: [
                isBearer
                  ? 'El token Bearer no es válido o ha expirado'
                  : 'No tienes permisos para acceder a este recurso',
              ],
              error: isBearer ? 'Unauthorized' : 'Forbidden',
              statusCode: isBearer ? 401 : 403,
            },
            isBearer ? HttpStatus.UNAUTHORIZED : HttpStatus.FORBIDDEN,
          ),
        );
      }

      req.user = user;
      return next();
    });
  }
}