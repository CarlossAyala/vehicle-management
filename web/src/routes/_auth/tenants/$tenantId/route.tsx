import { createFileRoute, Outlet } from "@tanstack/react-router";
import { tenantQuery } from "@/features/tenant/queries";
import { categoriesQuery } from "@/features/category/queries";
import { queryClient } from "@/lib/utils";

export const Route = createFileRoute("/_auth/tenants/$tenantId")({
  component: RouteComponent,
  beforeLoad: ({ params: { tenantId } }) => {
    return Promise.all([
      queryClient.ensureQueryData(tenantQuery(tenantId)),
      queryClient.ensureQueryData(categoriesQuery(tenantId)),
    ]);
  },
});

function RouteComponent() {
  return <Outlet />;
}
