import { httpClient, ApiResponse } from "src/api";

const MODULE_API_URL =
  "https://ybr5obx5pj.execute-api.us-east-1.amazonaws.com/admin/module/v1/getall";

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
    const response = await httpClient.get<any, ModuleResponse>(MODULE_API_URL);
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













