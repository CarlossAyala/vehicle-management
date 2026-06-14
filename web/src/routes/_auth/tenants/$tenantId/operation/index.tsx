import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import { operationsQuery } from "@/features/operation/queries";
import type { Operation } from "@/features/operation/types";
import { VehicleCell } from "@/features/vehicle/components/vehicle-cell";
import { UserCell } from "@/features/user/components/user-cell";
import { Page, PageContent, PageHeader, PageTitle } from "@/components/page";
import { DataTable } from "@/components/data-table";
import { Button } from "@/ui/button";

export const Route = createFileRoute("/_auth/tenants/$tenantId/operation/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { tenantId } = Route.useParams();

  const { isPending, isError, data } = useQuery(operationsQuery(tenantId));

  const columns = useMemo((): ColumnDef<Operation>[] => {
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
          const { authorId } = props.row.original;

          return <UserCell tenantId={tenantId} userId={authorId} />;
        },
      },
      {
        id: "type",
        header: "Type",
        cell: () => {
          // TODO: change this for the Drawer version of each operation type
          return "#TODO";
        },
      },
      {
        id: "createdAt",
        header: "Created At",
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
    ];
  }, []);

  return (
    <Page>
      <PageHeader>
        <div className="grid grid-cols-8 items-center">
          <PageTitle className="col-span-6 mb-0">
            <h2>Operations List</h2>
          </PageTitle>
          <div className="col-span-2 flex justify-end">
            <Button asChild>
              <Link
                to="/tenants/$tenantId/operation/create"
                params={{ tenantId }}
              >
                Add new
              </Link>
            </Button>
          </div>
        </div>
      </PageHeader>

      <PageContent className="flex-1">
        {isPending ? (
          "Loading..."
        ) : isError ? (
          "Error"
        ) : (
          <DataTable columns={columns} data={data} />
        )}
      </PageContent>
    </Page>
  );
}
