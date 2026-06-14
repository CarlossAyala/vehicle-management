import { Controller, Get, Post, Body } from "@nestjs/common";
import { GetAuth } from "../auth/auth.decorator";
import { AuthData } from "../auth/auth.interface";
import { CreateOdometerDto } from "./dto/create-odometer.dto";
import { OdometerService } from "./odometer.service";

@Controller("odometers")
export class OdometerController {
  constructor(private readonly service: OdometerService) {}

  @Post()
  create(@GetAuth() auth: AuthData, @Body() dto: CreateOdometerDto) {
    return this.service.create(auth.tenantId!, auth.userId!, dto);
  }

  @Get()
  findAll(@GetAuth() auth: AuthData) {
    return this.service.findAll(auth.tenantId!);
  }
}
