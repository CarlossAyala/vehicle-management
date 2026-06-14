import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import type { Operation } from "@/features/operation/types";
import { odometersQuery } from "@/features/odometer/queries";
import { UserCell } from "@/features/user/components/user-cell";
import { VehicleCell } from "@/features/vehicle/components/vehicle-cell";
import { DataTable } from "@/components/data-table";
import { Page, PageContent, PageHeader, PageTitle } from "@/components/page";
import { Button } from "@/ui/button";
import { Formatter } from "@/lib/formatter";

export const Route = createFileRoute("/_auth/tenants/$tenantId/odometer/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { tenantId } = Route.useParams();
  const search = Route.useSearch();

  const { isPending, isError, data } = useQuery(
    odometersQuery(tenantId, search),
  );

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
          const { id } = props.row.original;

          return <UserCell tenantId={tenantId} operationId={id} />;
        },
      },
      {
        id: "reading",
        header: "Reading",
        cell: (props) => {
          return (
            <h3 className="text-foreground text-sm/tight">
              {Formatter.km(props.row.original.odometer)}
            </h3>
          );
        },
      },
      {
        id: "source",
        header: "Source",
        cell: () => {
          return "TODO";
        },
      },
      {
        accessorKey: "createdAt",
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
            <h2>Odometer List</h2>
          </PageTitle>
          <div className="col-span-2 flex justify-end">
            <Button asChild>
              <Link
                to="/tenants/$tenantId/odometer/create"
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
