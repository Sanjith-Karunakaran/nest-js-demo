import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

/**
 * main.ts — the IGNITION SWITCH of the entire app.
 *
 * 1. NestFactory.create(AppModule)
 *    → reads AppModule, finds all controllers & services,
 *      wires up DI, spins up Express underneath.
 *
 * 2. app.useGlobalPipes(ValidationPipe)
 *    → every incoming body is validated against DTO decorators.
 *      whitelist: true  → strips unknown fields
 *      transform: true  → auto-casts types (e.g. "1" → 1)
 *
 * 3. app.listen(process.env.PORT ?? 3000)
 *    → ?? = nullish coalescing: 3000 if PORT not set.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 3000}`,
  );
}

bootstrap();
