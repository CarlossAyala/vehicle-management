import * as z from "zod";
import { createItemSchema } from "../item/schemas";

export const createOperationSchema = z.object({
  vehicleId: z.string().optional(),
  odometer: z.coerce
    .number<number>()
    .gt(0, "Odometer must be greater than 0")
    .optional(),
  description: z.string(),
  items: z.array(createItemSchema).optional(),
});

export const createFormOperationSchema = createOperationSchema.extend({
  fuel: z
    .array(createItemSchema)
    .min(1, "At least one item is required")
    .optional(),
  service: z
    .array(createItemSchema)
    .min(1, "At least one item is required")
    .optional(),
  expense: z
    .array(createItemSchema)
    .min(1, "At least one item is required")
    .optional(),
  income: z
    .array(createItemSchema)
    .min(1, "At least one item is required")
    .optional(),
});

export const updateOperationSchema = createOperationSchema.partial();
