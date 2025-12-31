import { GetUserPermissionResponse } from "src/api/services/userPermissions.service";
import { PermissionsData, PermissionModule } from "src/types/admin/permission.types";

/**
 * Transform getById response to PermissionsData format
 * Keep same field names as API, only add checked field
 */
export const transformGetByIdResponseToPermissionsData = (
  apiResponse: GetUserPermissionResponse,
  moduleGroupName: string,
  modulesList: Array<{ moduleId: string; module: string }> = []
): PermissionsData => {
  const transformedModules: PermissionModule[] = apiResponse.modules.map(
    (apiModule) => {
      // Find moduleId from modules list by matching module name
      const foundModule = modulesList.find((m) => m.module === apiModule.module);
      const moduleId = foundModule?.moduleId || apiModule.module; // Fallback to module name

      return {
        moduleId: moduleId,
        module: apiModule.module, // Keep same as API
        operations: apiModule.operations.map((op) => ({
          operationId: op.operationId,
          operation: op.operation,
          operationType: op.operationType,
          checked: op.hasAccess, // Add checked from hasAccess
          permissionOperationId: op.permissionOperationId, // Keep for update operations
        })),
      };
    }
  );

  return {
    moduleGroup: moduleGroupName || "",
    modules: transformedModules,
  };
};

