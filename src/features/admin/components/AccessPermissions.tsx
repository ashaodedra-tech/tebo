import { useState, useEffect } from "react";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { Checkbox } from "@tebo-frontend/tebo-ui-components";
import permissionsData from "src/@core/data/user-permissions-structure.json";
import { Grid } from "@mui/material";
import {
  Permission,
  PermissionModule,
  PermissionsData,
  CheckboxState,
  AccessPermissionsStepProps,
  PermissionSectionProps,
} from "src/types/admin/permission.types";

// Helper function to capitalize first letter
const capitalizeFirstLetter = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
const PermissionSection = ({
  title,
  permissions,
  moduleId,
  onPermissionChange,
  isViewMode = false,
}: PermissionSectionProps) => {
  if (permissions.length === 0) return null;

  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h6"
        sx={{
          mb: 2,
          color: "text.disabled",
        }}
      >
        {title}
      </Typography>
      <Grid container spacing={4}>
        {permissions.map((permission) => (
          <Grid
            size={{ xs: 12, sm: 4, md: 4, lg: 3 }}
            key={permission.id}
            sx={{ pl: 5, pr: 5, pt: 3, pb: 3, whiteSpace: "nowrap" }}
          >
            <Checkbox
              key={permission.id}
              label={permission.name}
              checked={permission.checked ?? false}
              onChange={(e) =>
                onPermissionChange(moduleId, permission.id, e.target.checked)
              }
              disabled={isViewMode}
              color="primary"
              FormControlLabelProps={{
                sx: {
                  "& .MuiFormControlLabel-label": {
                    color: "text.secondary",
                    fontWeight: 400,
                  },
                  "&.Mui-disabled .MuiFormControlLabel-label": {
                    color: "text.secondary",
                  },
                },
              }}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

// Normalize permissions data to ensure checked field is always present
const normalizePermissions = (data: PermissionsData): PermissionsData => {
  return {
    ...data,
    modules: data.modules.map((module) => ({
      ...module,
      permissions: module.permissions.map((permission) => ({
        ...permission,
        checked: permission.checked ?? false,
      })),
    })),
  };
};

function AccessPermissionsStep({
  moduleGroupName,
  onPermissionsChange,
  isViewMode = false,
}: AccessPermissionsStepProps) {
  const [permissions, setPermissions] = useState<PermissionsData>(
    normalizePermissions(permissionsData as PermissionsData)
  );
  console.log("permissions", permissions);

  // Update module group name if provided
  useEffect(() => {
    if (moduleGroupName) {
      setPermissions((prev) => ({
        ...prev,
        moduleGroup: moduleGroupName,
      }));
    }
  }, [moduleGroupName]);

  // Notify parent component when permissions change
  useEffect(() => {
    if (onPermissionsChange) {
      onPermissionsChange(permissions);
    }
  }, [permissions, onPermissionsChange]);

  // Calculate checkbox state for a module (checked, unchecked, or indeterminate)
  const calculateModuleSelectAllState = (
    module: PermissionModule
  ): CheckboxState => {
    const allPermissions = module.permissions;

    if (allPermissions.length === 0) return false;

    const checkedCount = allPermissions.filter(
      (p) => p.checked ?? false
    ).length;
    if (checkedCount === 0) return false;
    if (checkedCount === allPermissions.length) return true;
    return "indeterminate";
  };

  // Calculate checkbox state for module group
  const calculateModuleGroupSelectAllState = (): CheckboxState => {
    if (permissions.modules.length === 0) return false;

    const allModulesChecked = permissions.modules.every((module) => {
      return calculateModuleSelectAllState(module) === true;
    });

    const allModulesUnchecked = permissions.modules.every((module) => {
      return calculateModuleSelectAllState(module) === false;
    });

    if (allModulesChecked) return true;
    if (allModulesUnchecked) return false;
    return "indeterminate";
  };

  // Handle module group select all
  const handleModuleGroupSelectAll = (checked: boolean) => {
    setPermissions((prev) => ({
      ...prev,
      modules: prev.modules.map((module) => ({
        ...module,
        permissions: module.permissions.map((p) => ({ ...p, checked })),
      })),
    }));
  };

  // Handle module select all
  const handleModuleSelectAll = (moduleId: string, checked: boolean) => {
    setPermissions((prev) => ({
      ...prev,
      modules: prev.modules.map((module) =>
        module.moduleId === moduleId
          ? {
              ...module,
              permissions: module.permissions.map((p) => ({ ...p, checked })),
            }
          : module
      ),
    }));
  };

  // Handle individual permission checkbox change
  const handlePermissionChange = (
    moduleId: string,
    permissionId: string,
    checked: boolean
  ) => {
    setPermissions((prev) => ({
      ...prev,
      modules: prev.modules.map((module) =>
        module.moduleId === moduleId
          ? {
              ...module,
              permissions: module.permissions.map((p) =>
                p.id === permissionId ? { ...p, checked } : p
              ),
            }
          : module
      ),
    }));
  };

  // Group permissions by operation
  const groupPermissionsByOperation = (
    permissions: Permission[]
  ): { [key: string]: Permission[] } => {
    return permissions.reduce(
      (acc, permission) => {
        const operation = permission.operation || "other";
        if (!acc[operation]) {
          acc[operation] = [];
        }
        acc[operation].push(permission);
        return acc;
      },
      {} as { [key: string]: Permission[] }
    );
  };

  const moduleGroupState = calculateModuleGroupSelectAllState();

  return (
    <>
      {/* Module Group Section */}
      <Box
        sx={{
          p: 6,
          backgroundColor: "background.paper",
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`,

          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h5" sx={{ color: "text.primary" }}>
          Module Group: {permissions.moduleGroup}
        </Typography>
        {!isViewMode && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 400,
                color: (theme) => `${theme.palette.grey[800]}`,
                whiteSpace: "nowrap",
              }}
            >
              Select all
            </Typography>
            <Checkbox
              checked={moduleGroupState === true}
              indeterminate={moduleGroupState === "indeterminate"}
              onChange={(e) => handleModuleGroupSelectAll(e.target.checked)}
            />
          </Box>
        )}
      </Box>

      {/* Modules List */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {permissions.modules.map((module) => {
          const moduleState = calculateModuleSelectAllState(module);

          return (
            <Card key={module.moduleId} sx={{ p: 6 }}>
              <Box key={module.moduleId}>
                {/* Module Header */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography variant="h5" sx={{ color: "text.primary" }}>
                    Module: {module.moduleName}
                  </Typography>
                  {!isViewMode && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 400,
                          color: (theme) => `${theme.palette.grey[800]}`,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Select all
                      </Typography>
                      <Checkbox
                        checked={moduleState === true}
                        indeterminate={moduleState === "indeterminate"}
                        onChange={(e) =>
                          handleModuleSelectAll(
                            module.moduleId,
                            e.target.checked
                          )
                        }
                      />
                    </Box>
                  )}
                </Box>

                {/* Permissions by Functionality */}
                {Object.entries(
                  groupPermissionsByOperation(module.permissions)
                ).map(([operation, permissionList]) => (
                  <PermissionSection
                    key={operation}
                    title={capitalizeFirstLetter(operation)}
                    permissions={permissionList}
                    moduleId={module.moduleId}
                    operation={operation}
                    onPermissionChange={handlePermissionChange}
                    isViewMode={isViewMode}
                  />
                ))}
              </Box>
            </Card>
          );
        })}
      </Box>
    </>
  );
}

export default AccessPermissionsStep;
