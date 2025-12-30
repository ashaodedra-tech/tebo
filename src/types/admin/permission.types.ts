// Permission related types

// Permission for access permissions step (with checked and operation)
export interface Permission {
  id: string;
  name: string;
  checked?: boolean;
  operation: string;
}

// User Permission for list/table view (with module and status)
export interface UserPermission {
  id: string;
  name: string;
  module: string;
  status: "active" | "inactive";
}

// Permission filter and pagination types
export interface PermissionFilter {
  status: (string | number)[];
}

export interface PermissionPagination {
  page: number;
  pageSize: number;
}

export interface PermissionModule {
  moduleId: string;
  moduleName: string;
  permissions: Permission[];
}

export interface PermissionsData {
  moduleGroup: string;
  modules: PermissionModule[];
}

// Component Props Types
export type CheckboxState = boolean | "indeterminate";

export interface AccessPermissionsStepProps {
  moduleGroupName?: string;
  onPermissionsChange?: (permissions: PermissionsData) => void;
  isViewMode?: boolean;
}

export interface PermissionSectionProps {
  title: string;
  permissions: Permission[];
  moduleId: string;
  operation: string;
  onPermissionChange: (
    moduleId: string,
    permissionId: string,
    checked: boolean
  ) => void;
  isViewMode?: boolean;
}

import { Module } from "src/api/services/module.service";

export interface PermissionDetailsFormProps {
  modules: Module[];
  statuses: Array<{ id: string; label: string }>;
  modulesLoading: boolean;
  isViewMode?: boolean;
}

// Form data type (re-exported from schema for convenience)
export type { PermissionDetailsFormData } from "src/schemas/admin/permission.schema";

