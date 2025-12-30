import { createFileRoute } from "@tanstack/react-router";
import UserPermissionsListPage from "src/features/admin/create-permission/UserPermissionsListPage";

export const Route = createFileRoute("/admin/user-permissions/")({
  component: UserPermissionsListPage,
  staticData: {
    title: "User Permissions",
  },
});
