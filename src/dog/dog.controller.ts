import { Body, Controller, Get, Param, Post, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request } from 'express';
import { AnyAaaaRecord } from 'dns';

@Controller('dog')
export class DogController {
    constructor(private readonly dogService: DogService) { }

    @Get()
    public getHello(): string {
        return this.dogService.getHello();
    }
    //@Param("id") / @Query("name")
    @Get('greet/:id')
    public introduce(
        @Param() params: any,
        @Query() query: any): string {
        // console.log("params: ", request.params);
        // console.log("query: ", request.query);
        // console.log("id: ", id);
        // console.log("name: ", name);
        console.log("params: ", params);
        console.log("query: ", query);
        return this.dogService.introduce();
        // response.status(200).send(result);
    }

    @Post('edit')
    public modifyDetail(@Body() body: any): string {
        console.log("body:", body);
        return this.dogService.modifyDetail();
    }
}
