import type { Operation } from "../operation/types";
import type { Category } from "../category/types";

export interface Item {
  id: string;
  quantity: number;
  price: number;
  total: number;
  description: string;
  operationId: Operation["id"];
  categoryId: Category["id"];
  createdAt: string;
  updatedAt: string;

  category?: Category;
}
