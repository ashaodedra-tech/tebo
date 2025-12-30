import { createFileRoute } from "@tanstack/react-router";
import CreateUserPermissionPage from "src/features/admin/create-permission/CreateUserPermissionPage";

export const Route = createFileRoute("/admin/user-permissions/create")({
  component: CreateUserPermissionPage,
  staticData: {
    title: "Create User Permissions",
  },
});













