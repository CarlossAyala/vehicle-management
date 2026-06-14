import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Category } from "src/modules/category/entities/category.entity";
import { Operation } from "./operation.entity";

@Entity()
export class Item {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    type: "decimal",
    precision: 10,
    scale: 2,
  })
  quantity: number;

  @Column({
    type: "decimal",
    precision: 10,
    scale: 2,
  })
  price: number;

  @Column({
    type: "decimal",
    precision: 10,
    scale: 2,
  })
  total: number;

  @Column()
  description: string;

  @Column()
  operationId: Operation["id"];

  @Column()
  categoryId: Category["id"];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Operation, (operation) => operation.items, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "operationId" })
  operation: Operation;

  @ManyToOne(() => Category, (category) => category.items, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "categoryId" })
  category: Category;
}
