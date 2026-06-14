import type { ColumnDef } from "@tanstack/react-table";
import { MoveUpRightIcon } from "lucide-react";
import { UserCell } from "@/features/user/components/user-cell";
import type { Tenant } from "@/features/tenant/types";
import { VehicleCell } from "@/features/vehicle/components/vehicle-cell";
import type { Operation } from "@/features/operation/types";
import { Formatter } from "@/lib/formatter";
import { Button } from "@/ui/button";

export const getFuelColumns = (
  tenantId: Tenant["id"],
): ColumnDef<Operation>[] => {
  return [
    {
      id: "vehicle",
      header: "Vehicle",
      cell: (props) => {
        const { id } = props.row.original;

        return <VehicleCell tenantId={tenantId} operationId={id} />;
      },
    },
    {
      id: "author",
      header: "Author",
      cell: (props) => {
        const { id } = props.row.original;

        return <UserCell tenantId={tenantId} operationId={id} />;
      },
    },
    {
      id: "quantity",
      header: "Qty",
      cell: (props) => {
        const quantity = props.row.original.items?.reduce(
          (acc, curr) => acc + curr.quantity,
          0,
        );

        return (
          <h3 className="text-foreground text-sm/tight">
            {Formatter.litres(quantity!)}
          </h3>
        );
      },
    },
    {
      id: "total",
      header: "Total",
      cell: (props) => {
        const total = props.row.original.items?.reduce(
          (acc, curr) => acc + curr.total,
          0,
        );

        return (
          <h3 className="text-foreground text-sm/tight">
            {Formatter.currency(total!)}
          </h3>
        );
      },
    },
    // {
    //   accessorKey: "categoryId",
    //   header: "Type",
    //   cell: (props) => {
    //     const { categoryId } = props.row.original;

    //     return <CategoryCell tenantId={tenantId} categoryId={categoryId} />;
    //   },
    // },
    {
      accessorKey: "createdAt",
      header: "Date",
      cell: (props) => {
        const { createdAt } = props.row.original;

        const date = new Intl.DateTimeFormat("en-US", {
          dateStyle: "short",
        }).format(new Date(createdAt));

        const time = new Intl.DateTimeFormat("en-US", {
          timeStyle: "medium",
        }).format(new Date(createdAt));

        return date + " " + time;
      },
    },
    {
      id: "actions",
      cell: () => {
        return (
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                alert("#TODO: add operation details section");
              }}
            >
              <MoveUpRightIcon className="size-4" />
            </Button>
          </div>
        );
      },
    },
  ];
};
