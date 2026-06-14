import { DataSource, Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Tenant } from "../tenants/entities/tenant.entity";
import { User } from "../user/entities/user.entity";
import { VehicleService } from "../vehicle/vehicle.service";
import { CategoryService } from "../category/category.service";
import { Operation } from "./entities/operation.entity";
import { Item } from "./entities/item.entity";
import { CreateOperationDto } from "./dto/create-operation.dto";
import { UpdateOperationDto } from "./dto/update-operation.dto";
import { FindAllOperationQuery } from "./dto/find-all-operation.query.dto";
import { CreateItemDto } from "./dto/create-item.dto";
import { UpdateItemDto } from "./dto/update-item.dto";

@Injectable()
export class OperationService {
  constructor(
    @InjectRepository(Operation)
    private readonly operationRepository: Repository<Operation>,
    @InjectRepository(Item)
    private readonly itemRepository: Repository<Item>,
    private readonly dataSource: DataSource,
    private readonly vehicleService: VehicleService,
    private readonly categoryService: CategoryService,
  ) {}

  async create(
    tenantId: Tenant["id"],
    authorId: User["id"],
    dto: CreateOperationDto,
  ): Promise<Operation> {
    if (dto.vehicleId) {
      await this.vehicleService.checkOwnership(tenantId, dto.vehicleId);
    }

    if (dto.items) {
      const categoryIds = dto.items.map((i) => i.categoryId);
      await this.categoryService.checkOwnerships(tenantId, categoryIds);
    }

    return this._create(tenantId, authorId, dto);
  }

  async createItem(
    tenantId: Tenant["id"],
    id: Operation["id"],
    dto: CreateItemDto,
  ): Promise<Item> {
    const operation = await this.findById(id);
    if (!operation || operation.tenantId !== tenantId) {
      throw new NotFoundException("Operation not found");
    }

    await this.categoryService.checkOwnership(tenantId, dto.categoryId);

    if (dto.price) {
      dto.total = parseFloat((dto.price * dto.quantity).toFixed(2));
    }
    if (dto.total) {
      dto.price = parseFloat((dto.total / dto.quantity).toFixed(2));
    }

    const item = this.itemRepository.create({
      quantity: dto.quantity,
      price: dto.price,
      total: dto.total,
      operationId: operation.id,
      categoryId: dto.categoryId,
    });

    return this.itemRepository.save(item);
  }

  findAll(
    tenantId: Tenant["id"],
    query: FindAllOperationQuery,
  ): Promise<Operation[]> {
    const qb = this.dataSource.manager
      .createQueryBuilder(Operation, "operation")
      .innerJoinAndSelect("operation.items", "item")
      .innerJoin("item.category", "category")
      .where("operation.tenantId = :tenantId", { tenantId });

    if (query.types.length > 0) {
      qb.andWhere("category.type IN (:...types)", { types: query.types });
    }

    return qb.orderBy("operation.createdAt", "DESC").getMany();
  }

  async findOne(
    tenantId: Tenant["id"],
    id: Operation["id"],
  ): Promise<Operation> {
    const operation = await this.operationRepository.findOne({
      relations: {
        items: true,
      },
      where: { tenantId, id },
    });
    if (!operation) {
      throw new NotFoundException("Operation not found");
    }

    return operation;
  }

  async update(
    tenantId: Tenant["id"],
    id: Operation["id"],
    dto: UpdateOperationDto,
  ): Promise<Operation> {
    const operation = await this.operationRepository.findOneBy({
      tenantId,
      id,
    });
    if (!operation) {
      throw new NotFoundException("Operation not found");
    }
    if (dto.vehicleId) {
      const vehicle = await this.vehicleService.findById(dto.vehicleId);
      if (!vehicle || vehicle.tenantId !== tenantId) {
        throw new BadRequestException(
          "Vehicle not found or does not belong to tenant",
        );
      }
    }

    const updated = Object.assign(operation, dto);
    return this.operationRepository.save(updated);
  }

  async updateItem(
    tenantId: Tenant["id"],
    id: Operation["id"],
    itemId: Item["id"],
    dto: UpdateItemDto,
  ): Promise<Item> {
    const operation = await this.findById(id);
    if (!operation || operation.tenantId !== tenantId) {
      throw new NotFoundException("Operation not found");
    }

    if (dto.categoryId) {
      await this.categoryService.checkOwnership(tenantId, dto.categoryId);
    }

    const item = await this.itemRepository.findOneBy({
      id: itemId,
      operationId: operation.id,
    });
    if (!item) {
      throw new NotFoundException("Item not found");
    }

    const _item = Object.assign(item, dto);
    if (_item.price) {
      _item.total = parseFloat((_item.price * _item.quantity).toFixed(2));
    }
    if (_item.total) {
      _item.price = parseFloat((_item.total / _item.quantity).toFixed(2));
    }

    return this.itemRepository.save(_item);
  }

  async remove(tenantId: Tenant["id"], id: Operation["id"]): Promise<void> {
    const operation = await this.operationRepository.findOneBy({
      tenantId,
      id,
    });
    if (!operation) {
      throw new NotFoundException("Operation not found");
    }
    await this.operationRepository.remove(operation);
  }

  async removeItem(
    tenantId: Tenant["id"],
    id: Operation["id"],
    itemId: Item["id"],
  ): Promise<void> {
    const operation = await this.findById(id);
    if (!operation || operation.tenantId !== tenantId) {
      throw new NotFoundException("Operation not found");
    }

    const item = await this.itemRepository.findOneBy({
      id: itemId,
      operationId: operation.id,
    });
    if (!item) {
      throw new NotFoundException("Item not found");
    }

    await this.itemRepository.remove(item);
  }

  findById(id: Operation["id"]): Promise<Operation | null> {
    return this.operationRepository.findOneBy({ id });
  }

  _create(
    tenantId: Tenant["id"],
    authorId: User["id"],
    dto: CreateOperationDto,
  ): Promise<Operation> {
    return this.dataSource.transaction(async (manager) => {
      const operation = manager.create(Operation, {
        odometer: dto.odometer,
        description: dto.description,
        tenantId,
        vehicleId: dto.vehicleId,
        authorId,
      });
      await manager.save(operation);

      operation.items = [];

      if (dto.items) {
        const items = dto.items.map((i) => {
          if (i.price) i.total = parseFloat((i.price * i.quantity).toFixed(2));
          if (i.total) i.price = parseFloat((i.total / i.quantity).toFixed(2));

          return manager.create(Item, {
            quantity: i.quantity,
            price: i.price,
            total: i.total,
            operationId: operation.id,
            categoryId: i.categoryId,
            description: i.description,
          });
        });
        await manager.save(items);

        operation.items = items;
      }

      return operation;
    });
  }
}
