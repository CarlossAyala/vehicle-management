import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getFuelColumns } from "@/features/fuel/components/columns";
import { fuelsQuery } from "@/features/fuel/queries";
import { DataTable } from "@/components/data-table";
import { Page, PageContent, PageHeader, PageTitle } from "@/components/page";
import { Button } from "@/ui/button";

export const Route = createFileRoute("/_auth/tenants/$tenantId/fuel/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { tenantId } = Route.useParams();

  const query = useQuery(fuelsQuery(tenantId));

  const columns = useMemo(() => getFuelColumns(tenantId), []);

  return (
    <Page>
      <PageHeader>
        <div className="grid grid-cols-8 items-center">
          <PageTitle className="col-span-6 mb-0">
            <h2>Fuel List</h2>
          </PageTitle>
          <div className="flex justify-end">
            <Button asChild>
              <Link to="/tenants/$tenantId/fuel/create" params={{ tenantId }}>
                Add new
              </Link>
            </Button>
          </div>
        </div>
      </PageHeader>

      <PageContent className="flex-1">
        {query.isPending ? (
          "Loading..."
        ) : query.isError ? (
          "Error"
        ) : (
          <DataTable columns={columns} data={query.data} />
        )}
      </PageContent>
    </Page>
  );
}
