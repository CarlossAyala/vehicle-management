import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { UUIDParamPipe } from "src/common/pipes/uuid-param.pipe";
import { GetAuth } from "../auth/auth.decorator";
import { AuthData } from "../auth/auth.interface";
import { Operation } from "./entities/operation.entity";
import { Item } from "./entities/item.entity";
import { UpdateOperationDto } from "./dto/update-operation.dto";
import { FindAllOperationQuery } from "./dto/find-all-operation.query.dto";
import { CreateOperationDto } from "./dto/create-operation.dto";
import { CreateItemDto } from "./dto/create-item.dto";
import { UpdateItemDto } from "./dto/update-item.dto";
import { OperationService } from "./operation.service";

@Controller("operations")
export class OperationController {
  constructor(private readonly service: OperationService) {}

  @Post()
  create(@GetAuth() auth: AuthData, @Body() dto: CreateOperationDto) {
    return this.service.create(auth.tenantId!, auth.userId!, dto);
  }

  @Post(":id/items")
  createItem(
    @GetAuth() auth: AuthData,
    @Param("id", UUIDParamPipe) id: Operation["id"],
    @Body() dto: CreateItemDto,
  ) {
    return this.service.createItem(auth.tenantId!, id, dto);
  }

  @Get()
  findAll(@GetAuth() auth: AuthData, @Query() query: FindAllOperationQuery) {
    return this.service.findAll(auth.tenantId!, query);
  }

  @Get(":id")
  findOne(
    @GetAuth() auth: AuthData,
    @Param("id", UUIDParamPipe) id: Operation["id"],
  ) {
    return this.service.findOne(auth.tenantId!, id);
  }

  @Patch(":id")
  update(
    @GetAuth() auth: AuthData,
    @Param("id", UUIDParamPipe) id: Operation["id"],
    @Body() dto: UpdateOperationDto,
  ) {
    return this.service.update(auth.tenantId!, id, dto);
  }

  @Patch(":id/items/:itemId")
  updateItem(
    @GetAuth() auth: AuthData,
    @Param("id", UUIDParamPipe) id: Operation["id"],
    @Param("itemId", UUIDParamPipe) itemId: Item["id"],
    @Body() dto: UpdateItemDto,
  ) {
    return this.service.updateItem(auth.tenantId!, id, itemId, dto);
  }

  @Delete(":id")
  async remove(
    @GetAuth() auth: AuthData,
    @Param("id", UUIDParamPipe) id: Operation["id"],
  ) {
    await this.service.remove(auth.tenantId!, id);

    return { message: "Operation deleted successfully" };
  }

  @Delete(":id/items/:itemId")
  async removeItem(
    @GetAuth() auth: AuthData,
    @Param("id", UUIDParamPipe) id: Operation["id"],
    @Param("itemId", UUIDParamPipe) itemId: Item["id"],
  ) {
    await this.service.removeItem(auth.tenantId!, id, itemId);

    return { message: "Item deleted successfully" };
  }
}
