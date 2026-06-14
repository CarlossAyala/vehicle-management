import qs from "query-string";
import type { QueryFunctionContext } from "@tanstack/react-query";
import { API_URL, AUTH_HEADER_TENANT_ID_NAME } from "@/lib/utils";
import { QUERY_STRING_OPTIONS } from "@/lib/query-string";
import type { Operation } from "../operation/types";
import type { odometerKeys } from "./queries";

export const getAll = async ({
  queryKey: [, { tenantId }, , filters],
}: QueryFunctionContext<ReturnType<(typeof odometerKeys)["list"]>>): Promise<
  Operation[]
> => {
  const query = qs.stringify(filters, QUERY_STRING_OPTIONS);
  const url = query ? `${API_URL}/odometers?${query}` : `${API_URL}/odometers`;

  const res = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: {
      [AUTH_HEADER_TENANT_ID_NAME]: tenantId,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch odometers");
  }

  return res.json();
};
