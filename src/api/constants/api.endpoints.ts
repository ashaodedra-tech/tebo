/**
 * API Endpoints Constants
 *
 * This file contains all API endpoint paths.
 * Base URL is configured via VITE_API_BASE_URL environment variable.
 */

export const API_ENDPOINTS = {
  // Admin Permission endpoints
  PERMISSION_OPERATIONS: (moduleGroupId: string) =>
    `/api/v1/admin/permission/operations/${moduleGroupId}`,

  // User Permission endpoints
  USER_PERMISSION_GET_ALL: "/admin/userpermission/v1/getall",
  USER_PERMISSION_GET_STATUSES: "/admin/userpermissionstatus/v1/get",
  USER_PERMISSION_CREATE: "/admin/userpermission/v1/create",
  USER_PERMISSION_GET_BY_ID: (id: string) =>
    `/admin/userpermission/v1/get/${id}`,
  USER_PERMISSION_UPDATE: (id: string) =>
    `/admin/userpermission/v1/${id}`,

  // Module endpoints
  MODULE_GET_ALL: "/admin/module/v1/getall",

  // Menu endpoints
  MENU_GET_STRUCTURE: "/admin/menustructure/v1/get",
} as const;
