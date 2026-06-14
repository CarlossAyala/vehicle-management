import {
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import type { Tenant } from "../tenant/types";
import type { Operation } from "../operation/types";
import { operationKeys } from "../operation/queries";
import { getAll } from "./api";

export const odometerKeys = {
  key: (tenantId: Tenant["id"]) => {
    return ["odometers", { tenantId }] as const;
  },
  lists: (tenantId: Tenant["id"]) => {
    return [...odometerKeys.key(tenantId), "list"] as const;
  },
  list: (tenantId: Tenant["id"], filters: object = {}) => {
    return [...odometerKeys.lists(tenantId), filters] as const;
  },
  details: (tenantId: Tenant["id"]) => {
    return [...odometerKeys.key(tenantId), "details"] as const;
  },
  detail: (tenantId: Tenant["id"], id: Operation["id"]) => {
    return [...odometerKeys.details(tenantId), id] as const;
  },
};

export const odometersQuery = (tenantId: Tenant["id"], filters: object) => {
  return queryOptions({
    queryKey: odometerKeys.list(tenantId, filters),
    queryFn: getAll,
  });
};

export const useCreateOdometer = () => {
  const query = useQueryClient();

  return useMutation({
    // mutationFn: create,
    // onSuccess: ({ operation, odometer }, { tenantId }) => {
    //   query.setQueryData(
    //     operationKeys.detail(tenantId, operation.id),
    //     operation,
    //   );
    //   query.setQueryData(
    //     odometerKeys.operation(tenantId, operation.id),
    //     odometer,
    //   );
    //   return query.invalidateQueries({
    //     queryKey: odometerKeys.lists(tenantId),
    //   });
    // },
  });
};

export const useUpdateOdometer = () => {
  const query = useQueryClient();

  return useMutation({
    // mutationFn: update,
    // onSuccess: ({ operation, odometer }, { tenantId }) => {
    //   return Promise.all([
    //     query.invalidateQueries({
    //       queryKey: operationKeys.detail(tenantId, operation.id),
    //     }),
    //     query.invalidateQueries({
    //       queryKey: odometerKeys.lists(tenantId),
    //     }),
    //     query.invalidateQueries({
    //       queryKey: odometerKeys.detail(tenantId, odometer.id),
    //     }),
    //   ]);
    // },
  });
};

export const useRemoveOdometer = () => {
  const query = useQueryClient();

  return useMutation({
    // mutationFn: remove,
    // onSuccess: ({ operationId, id }, { tenantId }) => {
    //   query.removeQueries({
    //     queryKey: operationKeys.detail(tenantId, operationId),
    //   });
    //   query.removeQueries({
    //     queryKey: odometerKeys.detail(tenantId, id),
    //   });
    //   return query.invalidateQueries({
    //     queryKey: odometerKeys.lists(tenantId),
    //   });
    // },
  });
};
