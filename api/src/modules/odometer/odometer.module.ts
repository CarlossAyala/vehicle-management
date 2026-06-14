import { Module } from "@nestjs/common";
import { OperationModule } from "../operation/operation.module";
import { VehicleModule } from "../vehicle/vehicle.module";
import { OdometerService } from "./odometer.service";
import { OdometerController } from "./odometer.controller";

@Module({
  imports: [OperationModule, VehicleModule],
  controllers: [OdometerController],
  providers: [OdometerService],
})
export class OdometerModule {}
