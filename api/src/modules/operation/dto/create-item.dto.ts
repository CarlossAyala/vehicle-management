import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  ValidateIf,
} from "class-validator";
import { Category } from "src/modules/category/entities/category.entity";

export class CreateItemDto {
  @IsUUID()
  categoryId: Category["id"];

  @IsNumber()
  quantity: number;

  @ValidateIf((o: CreateItemDto) => o.total === undefined)
  @IsNotEmpty({ message: "Either price or total must be provided" })
  @IsNumber()
  @Min(0)
  @IsOptional()
  price?: number;

  @ValidateIf((o: CreateItemDto) => o.price === undefined)
  @IsNotEmpty({ message: "Either price or total must be provided" })
  @IsNumber()
  @Min(0)
  @IsOptional()
  total?: number;

  @IsString()
  description: string = "";
}
