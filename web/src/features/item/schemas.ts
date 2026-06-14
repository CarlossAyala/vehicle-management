import * as z from "zod";

export const createItemSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  quantity: z.coerce.number<number>().gt(0, "Quantity must be greater than 0"),
  price: z.coerce.number<number>().gt(0, "Price must be greater than 0"),
  total: z.coerce.number<number>().gt(0, "Total must be greater than 0"),
});
