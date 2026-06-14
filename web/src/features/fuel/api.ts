import type { QueryFunctionContext } from "@tanstack/react-query";
import qs from "query-string";
import { API_URL, AUTH_HEADER_TENANT_ID_NAME } from "@/lib/utils";
import { QUERY_STRING_OPTIONS } from "@/lib/query-string";
import type { CreateFullOperation, Operation } from "../operation/types";
import type { Tenant } from "../tenant/types";
import type { fuelKeys } from "./queries";

export const create = async ({
  tenantId,
  values,
}: {
  tenantId: Tenant["id"];
  values: CreateFullOperation;
}): Promise<Operation> => {
  const res = await fetch(`${API_URL}/fuels`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      [AUTH_HEADER_TENANT_ID_NAME]: tenantId,
    },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    throw new Error("Failed to create fuel");
  }

  return res.json();
};

export const getAll = async ({
  queryKey: [, { tenantId }, , filters],
}: QueryFunctionContext<ReturnType<(typeof fuelKeys)["list"]>>): Promise<
  Operation[]
> => {
  const query = qs.stringify(filters, QUERY_STRING_OPTIONS);
  const url = `${API_URL}/operations?${query}`;

  const res = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: {
      [AUTH_HEADER_TENANT_ID_NAME]: tenantId,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch fuel operations");
  }

  return res.json();
};

export const getOne = async ({
  queryKey: [, { tenantId }, , id],
}: QueryFunctionContext<
  ReturnType<(typeof fuelKeys)["detail"]>
>): Promise<Operation> => {
  const res = await fetch(`${API_URL}/fuels/${id}`, {
    method: "GET",
    credentials: "include",
    headers: {
      [AUTH_HEADER_TENANT_ID_NAME]: tenantId,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch fuel");
  }

  return res.json();
};
