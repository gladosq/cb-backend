import {NestFactory} from '@nestjs/core';
import {AppModule} from './app.module';
import {DocumentBuilder, SwaggerModule} from '@nestjs/swagger';
import {ValidationPipe} from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({transform: true}));
  // app.use(json({limit: '10mb'}));
  // app.use(urlencoded({extended: true, limit: '10mb'}));

  if (process.env.APP_BASE_URL === 'http://localhost:3334') {
    const config = new DocumentBuilder()
      .setTitle('MovieGuessr')
      .setDescription('MovieGuessr API')
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('/swagger', app, document);
  }

  app.enableCors();

  await app.listen(3334);
}

bootstrap();
