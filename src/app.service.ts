import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getTest(): string {
    return 'Hello World test!';
  }
  sendData(body: any) {
    return {message: 'Data sent successfully!', data: body}
  }
}
