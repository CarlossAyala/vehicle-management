import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { VehicleModule } from "../vehicle/vehicle.module";
import { CategoryModule } from "../category/category.module";
import { Operation } from "./entities/operation.entity";
import { Item } from "./entities/item.entity";
import { OperationController } from "./operation.controller";
import { OperationService } from "./operation.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([Operation, Item]),
    VehicleModule,
    CategoryModule,
  ],
  controllers: [OperationController],
  providers: [OperationService],
  exports: [TypeOrmModule, OperationService],
})
export class OperationModule {}
