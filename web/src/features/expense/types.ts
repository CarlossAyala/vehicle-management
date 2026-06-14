import type z from "zod";
import type {
  createTransactionSchema,
  updateTransactionSchema,
} from "./schemas";

export type CreateTransactionSchema = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionSchema = z.infer<typeof updateTransactionSchema>;
