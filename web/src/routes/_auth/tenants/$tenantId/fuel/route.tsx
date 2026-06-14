import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/tenants/$tenantId/fuel")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
