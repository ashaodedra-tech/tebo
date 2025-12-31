import { useEffect } from 'react';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Checkbox } from '@tebo-frontend/tebo-ui-components';
import { Grid, CircularProgress } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import {
  Permission,
  PermissionModule,
  PermissionsData,
  CheckboxState,
  AccessPermissionsStepProps,
  PermissionSectionProps,
} from 'src/types/admin/permission.types';
import {
  UserPermissionsService,
  PermissionModuleApiItem,
} from 'src/api/services/userPermissions.service';

// Helper function to capitalize first letter
const capitalizeFirstLetter = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Transform API response (CREATE mode) to PermissionsData format
// Only adds checked field, keeps all other field names same as API
const transformApiResponseToPermissionsData = (
  apiData: PermissionModuleApiItem[],
  moduleGroupName: string
): PermissionsData => {
  const transformedModules: PermissionModule[] = apiData.map((apiModule) => ({
    moduleId: apiModule.moduleId,
    module: apiModule.module,
    operations: apiModule.operations.map((op) => ({
      operationId: op.operationId,
      operation: op.operation,
      operationType: op.operationType,
      checked: false, // Add checked field for UI state
    })),
  }));

  return {
    moduleGroup: moduleGroupName || '',
    modules: transformedModules,
  };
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
          color: 'text.disabled',
        }}
      >
        {title}
      </Typography>
      <Grid container spacing={4}>
        {permissions.map((permission) => (
          <Grid
            size={{ xs: 12, sm: 4, md: 4, lg: 3 }}
            key={permission.operationId}
            sx={{ pl: 5, pr: 5, pt: 3, pb: 3, whiteSpace: 'nowrap' }}
          >
            <Checkbox
              key={permission.operationId}
              label={permission.operation}
              checked={permission.checked ?? false}
              onChange={(e) =>
                onPermissionChange(moduleId, permission.operationId, e.target.checked)
              }
              disabled={isViewMode}
              color="primary"
              FormControlLabelProps={{
                sx: {
                  '& .MuiFormControlLabel-label': {
                    color: 'text.secondary',
                    fontWeight: 400,
                  },
                  '&.Mui-disabled .MuiFormControlLabel-label': {
                    color: 'text.secondary',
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

function AccessPermissionsStep({
  moduleGroupName,
  modules = [],
  onPermissionsChange,
  isViewMode = false,
  initialOperations, // For VIEW/EDIT mode - data from getById
  permissions,
}: AccessPermissionsStepProps) {
  //   // Find module by name to get moduleId (ModuleGroupId)
  const selectedModule = modules.find((module) => module.module === moduleGroupName);
  const moduleGroupId = selectedModule?.moduleId;

  // Fetch permission operations from API (only for CREATE mode when initialOperations not provided)
  const {
    data: permissionOperationsData,
    isLoading: isLoadingPermissions,
    error: permissionsError,
  } = useQuery({
    queryKey: ['permissionOperations', moduleGroupId],
    queryFn: async () => {
      if (!moduleGroupId) {
        return null;
      }
      const response = await UserPermissionsService.getPermissionOperations(moduleGroupId);
      return response.data || null;
    },
    enabled: !!moduleGroupId && !!moduleGroupName && !initialOperations, // Don't fetch if initialOperations provided
  });

  // Use initialOperations if provided (VIEW/EDIT mode), otherwise use fetched data (CREATE mode)
  // useEffect(() => {
  //   if (initialOperations) {
  //     // VIEW/EDIT mode: Use data from parent (already transformed)
  //     setPermissions(initialOperations);
  //   } else if (
  //     permissionOperationsData &&
  //     Array.isArray(permissionOperationsData) &&
  //     moduleGroupName
  //   ) {
  //     // CREATE mode: Transform fetched data (already grouped by module)
  //     // This will run when component mounts with cached data or when new data arrives
  //     const transformedData = transformApiResponseToPermissionsData(
  //       permissionOperationsData,
  //       moduleGroupName
  //     );
  //     setPermissions(transformedData);
  //   } else if (!moduleGroupName) {
  //     // Reset to empty if no module group name
  //     setPermissions({
  //       moduleGroup: '',
  //       modules: [],
  //     });
  //   }
  // }, [initialOperations, permissionOperationsData, moduleGroupName]);

  useEffect(() => {
    if (!permissions) {
      console.log('inside if');
      if (initialOperations) {
        console.log('inside sub if');
        onPermissionsChange(initialOperations);
      } else if (
        permissionOperationsData &&
        Array.isArray(permissionOperationsData) &&
        moduleGroupName
      ) {
        console.log('inside sub else if');
        onPermissionsChange(
          transformApiResponseToPermissionsData(permissionOperationsData, moduleGroupName)
        );
      }
    }
  }, [permissions, initialOperations, permissionOperationsData, moduleGroupName]);

  // Calculate checkbox state for a module (checked, unchecked, or indeterminate)
  const calculateModuleSelectAllState = (module: PermissionModule): CheckboxState => {
    const allPermissions = module.operations;

    if (allPermissions.length === 0) return false;

    const checkedCount = allPermissions.filter((p) => p.checked ?? false).length;
    if (checkedCount === 0) return false;
    if (checkedCount === allPermissions.length) return true;
    return 'indeterminate';
  };

  // Calculate checkbox state for module group
  const calculateModuleGroupSelectAllState = (): CheckboxState => {
    if (permissions?.modules.length === 0) return false;

    const allModulesChecked = permissions?.modules.every((module) => {
      return calculateModuleSelectAllState(module) === true;
    });

    const allModulesUnchecked = permissions?.modules.every((module) => {
      return calculateModuleSelectAllState(module) === false;
    });

    if (allModulesChecked) return true;
    if (allModulesUnchecked) return false;
    return 'indeterminate';
  };

  // Handle module group select all
  const handleModuleGroupSelectAll = (checked: boolean) => {
    if (!permissions) return;

    onPermissionsChange({
      ...permissions,
      modules: permissions.modules.map((module) => ({
        ...module,
        operations: module.operations.map((p) => ({ ...p, checked })),
      })),
    });
  };

  // Handle module select all
  const handleModuleSelectAll = (moduleId: string, checked: boolean) => {
    if (!permissions) return;

    onPermissionsChange({
      ...permissions,
      modules: permissions.modules.map((module) =>
        module.moduleId === moduleId
          ? {
              ...module,
              operations: module.operations.map((p) => ({ ...p, checked })),
            }
          : module
      ),
    });
  };

  // Handle individual permission checkbox change
  const handlePermissionChange = (moduleId: string, permissionId: string, checked: boolean) => {
    if (!permissions) return;

    onPermissionsChange({
      ...permissions,
      modules: permissions.modules.map((module) =>
        module.moduleId === moduleId
          ? {
              ...module,
              operations: module.operations.map((p) =>
                p.operationId === permissionId ? { ...p, checked } : p
              ),
            }
          : module
      ),
    });
  };

  // Group permissions by operation type
  const groupPermissionsByOperation = (
    permissions: Permission[]
  ): { [key: string]: Permission[] } => {
    return permissions.reduce(
      (acc, permission) => {
        const operation = permission.operationType?.toLowerCase() || 'other';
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

  // Show loading state
  if (isLoadingPermissions && moduleGroupId) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 400,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      {/* Module Group Section */}
      <Box
        sx={{
          p: 6,
          backgroundColor: 'background.paper',
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`,

          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h5" sx={{ color: 'text.primary' }}>
          Module Group: {permissions?.moduleGroup || moduleGroupName || ''}
        </Typography>
        {!isViewMode && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 400,
                color: (theme) => `${theme.palette.grey[800]}`,
                whiteSpace: 'nowrap',
              }}
            >
              Select all
            </Typography>
            <Checkbox
              checked={moduleGroupState === true}
              indeterminate={moduleGroupState === 'indeterminate'}
              onChange={(e) => handleModuleGroupSelectAll(e.target.checked)}
            />
          </Box>
        )}
      </Box>

      {/* Modules List */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {permissions?.modules.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 200,
            }}
          >
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              No permissions available for this module
            </Typography>
          </Box>
        ) : (
          permissions?.modules?.map((module) => {
            const moduleState = calculateModuleSelectAllState(module);

            return (
              <Card key={module.moduleId} sx={{ p: 6 }}>
                <Box key={module.moduleId}>
                  {/* Module Header */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 3,
                    }}
                  >
                    <Typography variant="h5" sx={{ color: 'text.primary' }}>
                      Module: {module.module}
                    </Typography>
                    {!isViewMode && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 400,
                            color: (theme) => `${theme.palette.grey[800]}`,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Select all
                        </Typography>
                        <Checkbox
                          checked={moduleState === true}
                          indeterminate={moduleState === 'indeterminate'}
                          onChange={(e) => handleModuleSelectAll(module.moduleId, e.target.checked)}
                        />
                      </Box>
                    )}
                  </Box>

                  {/* Permissions by Functionality */}
                  {Object.entries(groupPermissionsByOperation(module.operations))?.map(
                    ([operation, permissionList]) => (
                      <PermissionSection
                        key={operation}
                        title={capitalizeFirstLetter(operation)}
                        permissions={permissionList}
                        moduleId={module.moduleId}
                        operation={operation}
                        onPermissionChange={handlePermissionChange}
                        isViewMode={isViewMode}
                      />
                    )
                  )}
                </Box>
              </Card>
            );
          })
        )}
      </Box>
    </>
  );
}

export default AccessPermissionsStep;
