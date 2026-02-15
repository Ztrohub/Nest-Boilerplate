import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const version = configService.get<string>('app.version');
  const port = configService.get<number>('app.port');
  const env = configService.get<string>('app.env');
  const host = configService.get<string>('app.host');
  const prefix = configService.get<string>('app.prefix');

  // app config
  app.setGlobalPrefix(prefix || 'api');
  app.enableCors();
  app.getHttpAdapter().getInstance().set('trust proxy', 1)

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  })

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    }
  }))

  // Swagger-Doc
  if (env === 'DEV'){
    const name = configService.get<string>('app.name');
    const description = configService.get<string>('app.description');

    const config = new DocumentBuilder()
      .setTitle(name!)
      .setDescription(description!)
      .setVersion(version!)
      .build();

    const document = SwaggerModule.createDocument(app, config)
    SwaggerModule.setup('docs', app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      }
    });

    // Generate Swagger
    writeFileSync('./swagger-spec.json', JSON.stringify(document, null, 2));
  }

  await app.listen(port || 3000);
  console.log(`🚀 Application is running on: ${host}:${port}/${prefix}`)

  if (env === 'DEV') {
    console.log(`📚 Swagger Docs available at: ${host}:${port}/docs`);
  }

}
bootstrap();
