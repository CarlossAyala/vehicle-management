import {
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import type { Tenant } from "../tenant/types";
import type { Operation } from "./types";
import { create, getAll, getOne } from "./api";

export const operationKeys = {
  key: (tenantId: Tenant["id"]) => {
    return ["operations", { tenantId }] as const;
  },
  lists: (tenantId: Tenant["id"]) => {
    return [...operationKeys.key(tenantId), "list"] as const;
  },
  list: (tenantId: Tenant["id"], filters: object) => {
    return [...operationKeys.lists(tenantId), filters] as const;
  },
  details: (tenantId: Tenant["id"]) => {
    return [...operationKeys.key(tenantId), "details"] as const;
  },
  detail: (tenantId: Tenant["id"], id: Operation["id"]) => {
    return [...operationKeys.details(tenantId), id] as const;
  },
};

export const operationsQuery = (
  tenantId: Tenant["id"],
  filters: object = {},
) => {
  return queryOptions({
    queryKey: operationKeys.list(tenantId, filters),
    queryFn: getAll,
  });
};

export const operationQuery = (tenantId: Tenant["id"], id: Operation["id"]) => {
  return queryOptions({
    queryKey: operationKeys.detail(tenantId, id),
    queryFn: getOne,
  });
};

export const useCreateOperation = () => {
  const query = useQueryClient();

  return useMutation({
    mutationFn: create,
    onSuccess: (operation, { tenantId }) => {
      query.setQueryData(
        operationKeys.detail(tenantId, operation.id),
        operation,
      );

      return query.invalidateQueries({
        queryKey: operationKeys.lists(tenantId),
      });
    },
  });
};
