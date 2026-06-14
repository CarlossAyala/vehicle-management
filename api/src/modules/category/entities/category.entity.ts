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
import { Item } from "src/modules/operation/entities/item.entity";
import { CategoryFlow, CategoryType } from "../category.interface";

@Entity()
export class Category {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column({
    type: "enum",
    enum: CategoryFlow,
  })
  flow: CategoryFlow;

  @Column({
    type: "enum",
    enum: CategoryType,
  })
  type: CategoryType;

  @Column({ nullable: true })
  tenantId: Tenant["id"] | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Tenant, (tenant) => tenant.categories, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "tenantId" })
  tenant: Tenant;

  @OneToMany(() => Item, (item) => item.category)
  items: Item[];
}
