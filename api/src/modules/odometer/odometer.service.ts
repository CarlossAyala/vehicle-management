import { IsNull, Not, Repository } from "typeorm";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Tenant } from "../tenants/entities/tenant.entity";
import { User } from "../user/entities/user.entity";
import { Operation } from "../operation/entities/operation.entity";
import { OperationService } from "../operation/operation.service";
import { VehicleService } from "../vehicle/vehicle.service";
import { CreateOdometerDto } from "./dto/create-odometer.dto";

@Injectable()
export class OdometerService {
  constructor(
    @InjectRepository(Operation)
    private readonly repository: Repository<Operation>,
    private readonly operationService: OperationService,
    private readonly vehicleService: VehicleService,
  ) {}

  async create(
    tenantId: Tenant["id"],
    userId: User["id"],
    dto: CreateOdometerDto,
  ): Promise<Operation> {
    await this.vehicleService.checkOwnership(tenantId, dto.vehicleId);

    return this.operationService._create(tenantId, userId, dto);
  }

  findAll(tenantId: Tenant["id"]): Promise<Operation[]> {
    return this.repository.find({
      relations: {
        items: true,
      },
      where: {
        tenantId,
        odometer: Not(IsNull()),
      },
    });
  }
}
