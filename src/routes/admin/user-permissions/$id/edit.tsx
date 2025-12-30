import { createFileRoute } from "@tanstack/react-router";
import CreateUserPermissionPage from "src/features/admin/create-permission/CreateUserPermissionPage";

export const Route = createFileRoute("/admin/user-permissions/$id/edit")({
  component: CreateUserPermissionPage,
  staticData: {
    title: "Edit Permissions",
  },
});
