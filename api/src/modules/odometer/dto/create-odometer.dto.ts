import { IsInt, IsString, IsUUID } from "class-validator";

export class CreateOdometerDto {
  @IsUUID()
  vehicleId: string;

  @IsInt()
  odometer: number;

  @IsString()
  description: string;
}
