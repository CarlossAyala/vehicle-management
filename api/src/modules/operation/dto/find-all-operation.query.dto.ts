import { Transform } from "class-transformer";
import { IsArray, IsEnum } from "class-validator";
import { CategoryType } from "src/modules/category/category.interface";

export class FindAllOperationQuery {
  @IsArray()
  @IsEnum(CategoryType, { each: true })
  @Transform(({ value }) => {
    if (!value) return [];

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return Array.isArray(value) ? value : [value];
  })
  types: CategoryType[] = [];
}
