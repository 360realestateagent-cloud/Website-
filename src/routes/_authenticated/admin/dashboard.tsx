import { createFileRoute, redirect } from "@tanstack/react-router";

// Canonical dashboard URL — the dashboard itself renders at /admin.
export const Route = createFileRoute("/_authenticated/admin/dashboard")({
  beforeLoad: () => {
    throw redirect({ to: "/admin" });
  },
  component: () => null,
});
