import { httpClient, ApiResponse, API_ENDPOINTS } from "src/api";

export interface Module {
  moduleId: string;
  module: string;
}

export interface ModuleResponse {
  success: boolean;
  message: string;
  data: Module[];
}

export const ModuleService = {
  getAll: async (): Promise<ApiResponse<Module[]>> => {
    // httpClient interceptor already returns response.data, so we get the ModuleResponse directly
    const response = await httpClient.get<any, ModuleResponse>(
      API_ENDPOINTS.MODULE_GET_ALL
    );
    // The response is already in the correct format
    if (response.success && response.data) {
      return {
        success: true,
        message: response.message,
        data: response.data,
      };
    }
    return {
      success: false,
      message: response.message || "Failed to fetch modules",
      data: [],
    };
  },
};














