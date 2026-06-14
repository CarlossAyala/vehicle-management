import * as z from "zod";
import type { User } from "../user/types";
import type { Tenant } from "../tenant/types";
import type { Vehicle } from "../vehicle/types";
import type { Item } from "../item/types";
import {
  createFormOperationSchema,
  type createOperationSchema,
  type updateOperationSchema,
} from "./schemas";

export interface Operation {
  id: string;
  odometer: number;
  description: string;
  tenantId: Tenant["id"];
  vehicleId: Vehicle["id"];
  authorId: User["id"];
  createdAt: string;
  updatedAt: string;

  tenant?: Tenant;
  vehicle?: Vehicle;
  author?: User;
  items?: Item[];
}

export type CreateOperation = z.infer<typeof createOperationSchema>;
export type UpdateOperation = z.infer<typeof updateOperationSchema>;

export type CreateFormOperation = z.infer<typeof createFormOperationSchema>;
