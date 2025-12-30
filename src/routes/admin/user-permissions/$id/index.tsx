import { createFileRoute } from "@tanstack/react-router";
import ViewUserPermissionPage from "src/features/admin/view-permission/ViewUserPermissionPage";

export const Route = createFileRoute("/admin/user-permissions/$id/")({
  component: ViewUserPermissionPage,
  staticData: {
    title: "View User Permission",
  },
});
