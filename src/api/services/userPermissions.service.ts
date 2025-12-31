import { httpClient, ApiResponse, buildParams, API_ENDPOINTS } from 'src/api';

export interface UserPermissionsGetAllParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  name?: string;
  status?: string;
}

export interface UserPermissionsGetAllData {
  items: Array<{
    id: string;
    name: string;
    description?: string;
    module: string;
    status: string;
  }>;
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface UserPermissionStatus {
  id: string;
  status: string;
}

// New API payload format
export interface CreateUserPermissionApiPayload {
  Name: string;
  Description: string;
  ModuleGroupId: string;
  StatusId: string;
  PermissionOperations: Array<{
    OperationId: string;
  }>;
}

// Legacy payload format (for internal use if needed)
export interface CreateUserPermissionPayload {
  name: string;
  module: string;
  desc: string;
  status: string;
  access: Array<{
    moduleid: string;
    access: Array<{
      operationid: string;
      operationtypeid: string;
    }>;
  }>;
}

export interface CreateUserPermissionResponse {
  // id: string;
  // name?: string;
  // Name?: string;
  // module?: string;
  // desc?: string;
  // status?: string;
  // data: {
  permissionId: string;
  // };
}

export interface UpdateUserPermissionPayload {
  name: string;
  module: string;
  desc: string;
  status: string;
  access?: Array<{
    moduleid: string;
    access: Array<{
      operationid: string;
      operationtypeid: string;
    }>;
  }>;
}

// GetById Response (for VIEW/EDIT mode)
export interface GetUserPermissionResponse {
  permissionId: string;
  name: string;
  description: string;
  moduleGroupId: string;
  moduleGroup?: string; // Module name - added by backend
  statusId: string;
  status?: string; // Status name - added by backend
  modules: Array<{
    module: string;
    operations: Array<{
      operationId: string;
      operation: string;
      operationType: string;
      hasAccess: boolean;
      permissionOperationId?: string; // Only present if hasAccess is true
    }>;
  }>;
}

// Permission Operations API Response (for CREATE mode - already grouped by module)
export interface PermissionOperationApiItem {
  operationId: string;
  operation: string;
  operationType: string;
}

export interface PermissionModuleApiItem {
  moduleId: string;
  module: string;
  operations: PermissionOperationApiItem[];
}

export interface PermissionOperationsApiResponse {
  success: boolean;
  message: string;
  data: PermissionModuleApiItem[];
}

// Internal types for component usage
export interface PermissionOperation {
  id: string;
  name: string;
  operation: string;
  operationId?: string;
  operationTypeId?: string;
  permissionOperationId?: string; // For update operations
}

export interface PermissionModuleOperation {
  moduleId: string;
  moduleName: string;
  permissions: PermissionOperation[];
}

export interface PermissionOperationsResponse {
  moduleGroup: string;
  modules: PermissionModuleOperation[];
}

// Mock API function for updating a permission
// TODO: Replace with actual API call when ready
const mockUpdate = async (
  id: string,
  payload: UpdateUserPermissionPayload
): Promise<ApiResponse<GetUserPermissionResponse>> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Mock response - replace with actual API call
  const updatedPermission: GetUserPermissionResponse = {
    permissionId: id,
    name: payload.name,
    description: payload.desc || '',
    moduleGroupId: '',
    statusId: '',
    modules: [],
  };

  return {
    data: updatedPermission,
    message: 'Permission updated successfully',
    success: true,
  };
};

export const UserPermissionsService = {
  getAll: (params: UserPermissionsGetAllParams) =>
    httpClient.get<any, ApiResponse<UserPermissionsGetAllData>>(
      API_ENDPOINTS.USER_PERMISSION_GET_ALL,
      {
        params: buildParams({
          page: params.page,
          pageSize: params.pageSize,
          sortBy: params.sortBy,
          sortOrder: params.sortOrder,
          name: params.name,
          status: params.status,
        }),
      }
    ),

  getStatuses: () =>
    httpClient.get<any, ApiResponse<UserPermissionStatus[]>>(
      API_ENDPOINTS.USER_PERMISSION_GET_STATUSES
    ),

  getPermissionOperations: (moduleGroupId: string) =>
    httpClient.get<any, ApiResponse<PermissionOperationsApiResponse>>(
      API_ENDPOINTS.PERMISSION_OPERATIONS(moduleGroupId)
    ),

  // Create user permission with API format
  create: async (
    payload: CreateUserPermissionApiPayload
  ): Promise<ApiResponse<CreateUserPermissionResponse>> => {
    return httpClient.post<any, ApiResponse<CreateUserPermissionResponse>>(
      API_ENDPOINTS.USER_PERMISSION_CREATE,
      payload
    );
  },

  // Get user permission by ID
  getById: (id: string) =>
    httpClient.get<any, ApiResponse<GetUserPermissionResponse>>(
      API_ENDPOINTS.USER_PERMISSION_GET_BY_ID(id)
    ),
  // Mock update function - Replace with actual API call when ready
  // TODO: Change this to use httpClient.put when API is ready
  update: mockUpdate,
  // When API is ready, uncomment below and remove mock functions:
  // create: (payload: CreateUserPermissionPayload) =>
  //   httpClient.post<any, ApiResponse<CreateUserPermissionResponse>>(
  //     API_ENDPOINTS.USER_PERMISSION_CREATE,
  //     payload
  //   ),
  // getById: (id: string) =>
  //   httpClient.get<any, ApiResponse<GetUserPermissionResponse>>(
  //     API_ENDPOINTS.USER_PERMISSION_GET_BY_ID(id)
  //   ),
  // update: (id: string, payload: UpdateUserPermissionPayload) =>
  //   httpClient.put<any, ApiResponse<GetUserPermissionResponse>>(
  //     API_ENDPOINTS.USER_PERMISSION_UPDATE(id),
  //     payload
  //   ),
};
