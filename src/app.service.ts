import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  getHello(): string {
    return 'Hello World!';
  }

  getDetails(): string {
    return "Here are the details of the Zoo application. This application is built using NestJS framework and provides a RESTful API for managing zoo-related data.";
  }
}
