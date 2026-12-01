import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() { // initialize the NestJS application; a Name changeable
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap(); // intentionally ignoring the returned promise to avoid unhandled promise rejection warnings
