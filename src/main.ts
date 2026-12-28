import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { sequelize } from './database/connection';
import cors from '@fastify/cors'
import { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser = require('cookie-parser');
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, cors);

  app.setGlobalPrefix('api/agenda');

  await sequelize.sync({ alter: true })

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }))

  const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:4000',
    'https://045lwdkf-5173.brs.devtunnels.ms',
  ];

  const options = {
    origin: allowedOrigins,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  };

  app.useBodyParser('json', { limit: '50mb' });
  app.useBodyParser('urlencoded', { limit: '50mb', extended: true });

  app.use(cookieParser())
  app.enableCors(options)

  const isDev = process.env.NODE_ENV !== 'PRD';

  app.use(helmet({
    contentSecurityPolicy: isDev
      ? false
      : {
        directives: {
          defaultSrc: [`'self'`],
          imgSrc: [`'self'`, 'data:', 'apollo-server-landing-page.cdn.apollographql.com'],
          scriptSrc: [`'self'`, `https: 'unsafe-inline'`],
          styleSrc: [`'self'`, `'unsafe-inline'`],
          manifestSrc: [`'self'`, 'apollo-server-landing-page.cdn.apollographql.com'],
          frameSrc: [`'self'`, 'sandbox.embed.apollographql.com'],
        }
      },
    crossOriginEmbedderPolicy: {
      policy: "credentialless"
    },
    crossOriginOpenerPolicy: {
      policy: 'same-origin-allow-popups'
    },
    crossOriginResourcePolicy: {
      policy: process.env.NODE_ENV == "PRD" ? 'same-site' : 'cross-origin' // DEV: cross-origin; PRD: same-site
    },
    originAgentCluster: true,
    referrerPolicy: {
      policy: 'no-referrer'
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: process.env.NODE_ENV == "PRD" ? true : false, // DEV: false; PRD: true
      preload: true
    },
    noSniff: true,
    dnsPrefetchControl: {
      allow: false
    },
    ieNoOpen: true,
    frameguard: {
      action: 'sameorigin'
    },
    permittedCrossDomainPolicies: {
      permittedPolicies: 'by-content-type'
    },
    xXssProtection: true,
    xPoweredBy: true,
  }));

  //app.enableCsrfProtection();

  const config = new DocumentBuilder()
    .setTitle('AgroVision API')
    .setDescription('Documentación de la API del proyecto AgroVision')
    .setVersion('1.0')
    .addTag('agenda')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api/agenda/docs', app, document, {
    customSiteTitle: 'AgroVision Docs',
  });

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
