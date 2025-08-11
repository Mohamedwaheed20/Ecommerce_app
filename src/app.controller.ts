import { Body, Controller, Get, Post, Req, Res, UsePipes, ValidationPipe } from '@nestjs/common';
import { AppService } from './app.service';
import { Request, Response } from 'express';
import { PasswordMatcherPipes } from './commen/pipes/password-matcher.pipes';
import { AppDto } from './app.dto';
import { AppSchema, AppzodSchema } from './app.schema';
import { ZodPipe } from './commen/pipes/zod.pipe';

@Controller()

export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get("test")
  getTest(): string {
    return this.appService.getTest();
  }
  @Post("send-data")
  @UsePipes(PasswordMatcherPipes)
  sendData(@Req() req:Request,
  @Body(new ZodPipe(AppSchema)) body: AppzodSchema,
  @Res() res:Response
  ) {
    const result = this.appService.sendData(body);
    res.status(201).send(result);
  }
}
