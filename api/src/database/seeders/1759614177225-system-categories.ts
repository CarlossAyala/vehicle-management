import { IsNull, MigrationInterface, QueryRunner } from "typeorm";
import { Category } from "src/modules/category/entities/category.entity";
import { SYSTEM_CATEGORIES } from "src/modules/category/category.interface";

export class SystemCategories1759614177225 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const categories: Category[] = [];

    for (const category of SYSTEM_CATEGORIES) {
      const _category = new Category();
      _category.name = category.name;
      _category.flow = category.flow;
      _category.type = category.type;
      categories.push(_category);
    }

    await queryRunner.manager.save(categories);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.delete(Category, {
      tenantId: IsNull(),
    });
  }
}
