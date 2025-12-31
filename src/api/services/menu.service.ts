import { httpClient, ApiResponse, API_ENDPOINTS } from "src/api";
import { VerticalNavItemsType } from "src/@core/layouts/types";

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
      const responseData = (await httpClient.get(
        API_ENDPOINTS.MENU_GET_STRUCTURE
      )) as unknown as ApiResponse<VerticalNavItemsType> | VerticalNavItemsType;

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

