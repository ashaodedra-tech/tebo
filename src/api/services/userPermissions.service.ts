import { httpClient, ApiResponse, buildParams } from "src/api";

const USER_PERMISSIONS_API_BASE =
  "https://ybr5obx5pj.execute-api.us-east-1.amazonaws.com/admin";

export interface UserPermissionsGetAllParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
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
  id: string;
  name: string;
  module: string;
  desc: string;
  status: string;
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

export interface GetUserPermissionResponse {
  id: string;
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

// Mock storage for permissions (simulating a database)
const mockPermissionsStorage: Record<string, GetUserPermissionResponse> = {
  "perm-1": {
    id: "perm-1",
    name: "Customer - Viewer",
    module: "Customers",
    desc: "User can only view the customer module.",
    status: "Active",
  },
};

// Mock API function - Replace this with actual API call when ready
// TODO: Replace mockCreate with actual API call
const mockCreate = async (
  payload: CreateUserPermissionPayload
): Promise<ApiResponse<CreateUserPermissionResponse>> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const id = `perm-${Date.now()}`;
  const response: CreateUserPermissionResponse = {
    id,
    name: payload.name,
    module: payload.module,
    desc: payload.desc,
    status: payload.status,
  };

  // Store in mock storage
  mockPermissionsStorage[id] = response;

  // Mock successful response
  return {
    data: response,
    message: "Permission created successfully",
    success: true,
  };
};

// Mock API function for getting a permission by ID
const mockGetById = async (
  id: string
): Promise<ApiResponse<GetUserPermissionResponse>> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const permission = mockPermissionsStorage[id];

  if (!permission) {
    return {
      data: null,
      message: "Permission not found",
      success: false,
    };
  }

  return {
    data: permission,
    message: "Permission retrieved successfully",
    success: true,
  };
};

// Mock API function for updating a permission
const mockUpdate = async (
  id: string,
  payload: UpdateUserPermissionPayload
): Promise<ApiResponse<GetUserPermissionResponse>> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const existingPermission = mockPermissionsStorage[id];

  if (!existingPermission) {
    return {
      data: null,
      message: "Permission not found",
      success: false,
    };
  }

  const updatedPermission: GetUserPermissionResponse = {
    id,
    name: payload.name,
    module: payload.module,
    desc: payload.desc,
    status: payload.status,
    access: payload.access,
  };

  // Update in mock storage
  mockPermissionsStorage[id] = updatedPermission;

  return {
    data: updatedPermission,
    message: "Permission updated successfully",
    success: true,
  };
};

export const UserPermissionsService = {
  getAll: (params: UserPermissionsGetAllParams) =>
    httpClient.get<any, ApiResponse<UserPermissionsGetAllData>>(
      `${USER_PERMISSIONS_API_BASE}/userpermission/v1/getall`,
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
      `${USER_PERMISSIONS_API_BASE}/userpermissionstatus/v1/get`
    ),
  // Mock create function - Replace with actual API call when ready
  // TODO: Change this to use httpClient.post when API is ready
  create: mockCreate,
  // Mock get by ID function - Replace with actual API call when ready
  // TODO: Change this to use httpClient.get when API is ready
  getById: mockGetById,
  // Mock update function - Replace with actual API call when ready
  // TODO: Change this to use httpClient.put when API is ready
  update: mockUpdate,
  // When API is ready, uncomment below and remove mock functions:
  // create: (payload: CreateUserPermissionPayload) =>
  //   httpClient.post<any, ApiResponse<CreateUserPermissionResponse>>(
  //     `${USER_PERMISSIONS_API_BASE}/userpermission/v1/create`,
  //     payload
  //   ),
  // getById: (id: string) =>
  //   httpClient.get<any, ApiResponse<GetUserPermissionResponse>>(
  //     `${USER_PERMISSIONS_API_BASE}/userpermission/v1/${id}`
  //   ),
  // update: (id: string, payload: UpdateUserPermissionPayload) =>
  //   httpClient.put<any, ApiResponse<GetUserPermissionResponse>>(
  //     `${USER_PERMISSIONS_API_BASE}/userpermission/v1/${id}`,
  //     payload
  //   ),
};














