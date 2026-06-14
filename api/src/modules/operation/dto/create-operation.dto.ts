import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";
import { Vehicle } from "src/modules/vehicle/entities/vehicle.entity";
import { CreateItemDto } from "./create-item.dto";

export class CreateOperationDto {
  @IsUUID()
  @IsOptional()
  vehicleId?: Vehicle["id"];

  @IsInt()
  @IsOptional()
  odometer?: number;

  @IsString()
  description: string = "";

  @Type(() => CreateItemDto)
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  @IsArray()
  @IsOptional()
  items?: CreateItemDto[];
}
