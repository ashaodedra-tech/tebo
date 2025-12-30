import { useQuery } from "@tanstack/react-query";
import { UserPermissionsService } from "src/api";
import type { UserPermission, PermissionFilter } from "src/types/admin/permission.types";

const toStatusId = (status: string) => status.trim().toLowerCase();

export const usePermissions = (
  searchValue: string,
  filters: Partial<PermissionFilter> = {},
  pagination: { page: number; pageSize: number }
) => {
  const statusFilter = filters.status ?? [];
  const statusParam =
    statusFilter.length > 0 ? statusFilter.map(String).join(",") : undefined;
  const nameParam = searchValue?.trim() ? searchValue.trim() : undefined;

  const statusesQuery = useQuery({
    queryKey: ["userPermissionStatuses"],
    queryFn: async () => {
      const res = await UserPermissionsService.getStatuses();
      return (res.data ?? []).map((s) => ({
        id: toStatusId(s.status),
        label: s.status,
      }));
    },
    staleTime: 5 * 60 * 1000,
  });

  const query = useQuery({
    queryKey: [
      "userPermissions",
      pagination.page,
      pagination.pageSize,
      nameParam,
      statusParam,
    ],
    queryFn: async () => {
      const res = await UserPermissionsService.getAll({
        page: pagination.page,
        pageSize: pagination.pageSize,
        // sortBy: "Status",
        // sortOrder: "desc",
        name: nameParam,
        status: statusParam,
      });

      return {
        items: res.data.items.map((item) => ({
          id: item.id,
          name: item.name,
          module: item.module,
          status: item.status as UserPermission["status"],
        })),
        totalCount: res.data.totalCount,
      };
    },
    // Keep previous page data while fetching new page (prevents "No data available" flash)
    // placeholderData: (previousData) => previousData,
  });

  const permissions: UserPermission[] = query.data?.items ?? [];
  const totalCount = query.data?.totalCount ?? 0;
  const statuses = statusesQuery.data ?? [];

  return {
    permissions,
    totalCount,
    statuses,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
  };
};














