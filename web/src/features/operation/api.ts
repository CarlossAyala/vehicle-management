import type { QueryFunctionContext } from "@tanstack/react-query";
import { API_URL, AUTH_HEADER_TENANT_ID_NAME } from "@/lib/utils";
import type { Tenant } from "../tenant/types";
import type { CreateOperation, Operation } from "./types";
import type { operationKeys } from "./queries";

export const create = async ({
  tenantId,
  values,
}: {
  tenantId: Tenant["id"];
  values: CreateOperation;
}): Promise<Operation> => {
  const res = await fetch(`${API_URL}/operations`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      [AUTH_HEADER_TENANT_ID_NAME]: tenantId,
    },
    body: JSON.stringify(values),
  });
  if (!res.ok) {
    throw new Error("Failed to create operation");
  }

  return res.json();
};

// TODO: Add filters
export const getAll = async ({
  queryKey,
}: QueryFunctionContext<ReturnType<(typeof operationKeys)["list"]>>): Promise<
  Operation[]
> => {
  const [, { tenantId }, , _filters] = queryKey;

  const filters = "";

  const res = await fetch(`${API_URL}/operations?${filters}`, {
    credentials: "include",
    headers: {
      [AUTH_HEADER_TENANT_ID_NAME]: tenantId,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch operations");
  }

  return res.json();
};

export const getOne = async ({
  queryKey,
}: QueryFunctionContext<
  ReturnType<(typeof operationKeys)["detail"]>
>): Promise<Operation> => {
  const [, { tenantId }, , id] = queryKey;

  const res = await fetch(`${API_URL}/operations/${id}`, {
    credentials: "include",
    headers: {
      [AUTH_HEADER_TENANT_ID_NAME]: tenantId,
    },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch operation");
  }

  return res.json();
};
