import { httpClient, ApiResponse } from "src/api";
import { VerticalNavItemsType } from "src/@core/layouts/types";

const MENU_API_URL =
  "https://ybr5obx5pj.execute-api.us-east-1.amazonaws.com/admin/menustructure/v1/get";

export interface MenuStructureResponse {
  menuItems?: MenuItem[];
  data?: MenuItem[];
  items?: MenuItem[];
  [key: string]: any;
}

export interface MenuItem {
  title?: string;
  name?: string;
  label?: string;
  icon?: string;
  path?: string;
  url?: string;
  route?: string;
  children?: MenuItem[];
  submenu?: MenuItem[];
  [key: string]: any;
}

export const MenuService = {
  getMenuStructure: async (): Promise<VerticalNavItemsType> => {
    try {
      const responseData = (await httpClient.get(MENU_API_URL)) as unknown as
        | ApiResponse<VerticalNavItemsType>
        | VerticalNavItemsType;

      let menuItems: VerticalNavItemsType = [];

      if (
        responseData &&
        typeof responseData === "object" &&
        !Array.isArray(responseData) &&
        "success" in responseData &&
        "data" in responseData
      ) {
        menuItems = (responseData as ApiResponse<VerticalNavItemsType>).data || [];
      } else {
        menuItems = (responseData as VerticalNavItemsType) || [];
      }

      return menuItems;
    } catch (error) {
      console.error("Error fetching menu structure:", error);
      return [];
    }
  },
};

