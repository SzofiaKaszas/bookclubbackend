import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiService } from './api.service';
import { CreateApiDto } from './dto/create-api.dto';

@Controller('api')
export class ApiController {
  constructor(private readonly apiService: ApiService) {}

  @Post("members/:id/pay")
  pay(@Param("id") id : string){
    return this.apiService.pay(+id);
  }

  @Post("members")
  create(@Body() createApiDto: CreateApiDto) {
    return this.apiService.create(createApiDto);
  }

  @Get("members")
  findAll() {
    return this.apiService.findAll();
  }
}
