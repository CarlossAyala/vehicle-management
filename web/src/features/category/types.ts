import type { Tenant } from "../tenant/types";

export const CategoryFlows = {
  EXPENSE: "expense",
  INCOME: "income",
} as const;

export const CategoryTypes = {
  FUEL: "fuel",
  SERVICE: "service",
  EXPENSE: "expense",
  INCOME: "income",
} as const;

export type CategoryFlow = (typeof CategoryFlows)[keyof typeof CategoryFlows];
export type CategoryType = (typeof CategoryTypes)[keyof typeof CategoryTypes];

export interface Category {
  id: string;
  name: string;
  flow: CategoryFlow;
  type: CategoryType;
  tenantId: Tenant["id"];
  createdAt: string;
  updatedAt: string;

  tenant?: Tenant;
}
