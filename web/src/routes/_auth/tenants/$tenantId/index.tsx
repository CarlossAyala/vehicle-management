import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/tenants/$tenantId/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_auth/tenants/$tenantId/"!</div>;
}
