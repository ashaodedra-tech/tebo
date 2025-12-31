// Permission related types

// Permission for access permissions step (matches API structure + checked field)
export interface Permission {
  operationId: string;
  operation: string;
  operationType: string;
  checked?: boolean; // Added for UI state, not from API
  permissionOperationId?: string; // For update operations (VIEW/EDIT mode)
}

// User Permission for list/table view (with module and status)
export interface UserPermission {
  id: string;
  name: string;
  module: string;
  status: 'active' | 'inactive';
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
  module: string; // Keep same as API
  operations: Permission[]; // Keep same as API (was "permissions")
}

export interface PermissionsData {
  moduleGroup: string;
  modules: PermissionModule[];
}

// Component Props Types
export type CheckboxState = boolean | 'indeterminate';

export interface AccessPermissionsStepProps {
  moduleGroupName?: string;
  modules?: Array<{ moduleId: string; module: string }>;
  permissions: PermissionsData | null;

  onPermissionsChange: (permissions: PermissionsData) => void;
  isViewMode?: boolean;
  initialOperations?: PermissionsData | null; // For VIEW/EDIT mode - data from getById
  permissionData?: PermissionsData; // For CREATE mode - data from parent
}

export interface PermissionSectionProps {
  title: string;
  permissions: Permission[];
  moduleId: string;
  operation: string;
  onPermissionChange: (moduleId: string, permissionId: string, checked: boolean) => void;
  isViewMode?: boolean;
}

import { Module } from 'src/api/services/module.service';

export interface PermissionDetailsFormProps {
  modules: Module[];
  statuses: Array<{ id: string; label: string }>;
  modulesLoading: boolean;
  isViewMode?: boolean;
  // setPermissionsData: (data: PermissionsData | null) => void;
}

// Form data type (re-exported from schema for convenience)
export type { PermissionDetailsFormData } from 'src/schemas/admin/permission.schema';
