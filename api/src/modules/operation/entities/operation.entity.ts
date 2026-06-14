import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Tenant } from "src/modules/tenants/entities/tenant.entity";
import { User } from "src/modules/user/entities/user.entity";
import { Vehicle } from "src/modules/vehicle/entities/vehicle.entity";
import { Item } from "./item.entity";

@Entity()
export class Operation {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    nullable: true,
  })
  odometer?: number;

  @Column()
  description: string;

  @Column()
  tenantId: Tenant["id"];

  @Column({
    nullable: true,
  })
  vehicleId?: Vehicle["id"];

  @Column()
  authorId: User["id"];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Tenant, (tenant) => tenant.operations, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "tenantId" })
  tenant: Tenant;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.operations, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "vehicleId" })
  vehicle: Vehicle;

  @ManyToOne(() => User, (user) => user.operations, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "authorId" })
  author: User;

  @OneToMany(() => Item, (item) => item.operation)
  items: Item[];
}
