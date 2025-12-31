import { useQuery } from "@tanstack/react-query";
import { UserPermissionsService, GetUserPermissionResponse } from "src/api/services/userPermissions.service";

export const useUserPermission = (permissionId: string | undefined) => {
  return useQuery({
    queryKey: ["userPermission", permissionId],
    queryFn: async () => {
      if (!permissionId) {
        return null;
      }
      const res = await UserPermissionsService.getById(permissionId);
      if (res.success && res.data) {
        return res.data;
      }
      throw new Error(res.message || "Failed to fetch permission");
    },
    enabled: !!permissionId, // Only run query if permissionId exists
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
};

