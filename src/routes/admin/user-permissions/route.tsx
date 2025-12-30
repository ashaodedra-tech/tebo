import {
  Outlet,
  createFileRoute,
  useRouterState,
} from "@tanstack/react-router";
import UserPermissionsListPage from "src/features/admin/create-permission/UserPermissionsListPage";

export const Route = createFileRoute("/admin/user-permissions")({
  component: () => <Outlet />,
});
