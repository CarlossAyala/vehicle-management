import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  HttpStatus,
  HttpCode,
} from "@nestjs/common";
import { GetAuth } from "../auth/auth.decorator";
import { AuthData } from "../auth/auth.interface";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";
import { Category } from "./entities/category.entity";
import { CategoryService } from "./category.service";
import { UUIDParamPipe } from "src/common/pipes/uuid-param.pipe";

@Controller("categories")
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  create(
    @GetAuth() auth: AuthData,
    @Body() dto: CreateCategoryDto,
  ): Promise<Category> {
    return this.categoryService.create(auth.tenantId!, dto);
  }

  @Get()
  findAll(@GetAuth() auth: AuthData): Promise<Category[]> {
    return this.categoryService.findAll(auth.tenantId!);
  }

  @Get(":id")
  findOne(
    @GetAuth() auth: AuthData,
    @Param("id", UUIDParamPipe) id: Category["id"],
  ): Promise<Category> {
    return this.categoryService.findOne(auth.tenantId!, id);
  }

  @Patch(":id")
  update(
    @GetAuth() auth: AuthData,
    @Param("id", ParseUUIDPipe) id: Category["id"],
    @Body() dto: UpdateCategoryDto,
  ): Promise<Category> {
    return this.categoryService.update(auth.tenantId!, id, dto);
  }

  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(":id")
  remove(
    @GetAuth() auth: AuthData,
    @Param("id", ParseUUIDPipe) id: Category["id"],
  ): Promise<void> {
    return this.categoryService.remove(auth.tenantId!, id);
  }
}
