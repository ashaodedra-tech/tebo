import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { Button, Tabs } from '@tebo-frontend/tebo-ui-components';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useForm, FormProvider } from 'react-hook-form';
import PageHeaderTitle from 'src/@core/components/common/PageHeaderTitle';
import PermissionDetailsForm from '../components/PermissionDetailsForm';
import AccessPermissionsStep from '../components/AccessPermissions';
import Icon from 'src/@core/components/icon';
import { useHeaderStore } from 'src/stores';
import OptionsMenu from 'src/@core/components/option-menu';
import { OptionType } from 'src/@core/components/option-menu/types';
import { PermissionsData } from 'src/types/admin/permission.types';
import { useUserPermission } from './useUserPermission';
import { transformGetByIdResponseToPermissionsData } from '../utils/permissionTransformers';

function ViewUserPermissionPage() {
  const { id } = useParams({ from: '/admin/user-permissions/$id' });
  const navigate = useNavigate();
  const { setBackArrow } = useHeaderStore();
  const [activeTab, setActiveTab] = useState<string>('details');
  const [permissionName, setPermissionName] = useState<string>('');
  const [module, setModule] = useState<string>('');
  const [permissionOperationsData, setPermissionOperationsData] = useState<PermissionsData | null>(
    null
  );
  const { setTitle } = useHeaderStore();

  // Initialize form for view mode (read-only)
  const formMethods = useForm({
    defaultValues: {
      permissionName: '',
      module: '',
      description: '',
      status: 'Active',
    },
  });

  const { reset } = formMethods;

  // Auto-set title from route staticData
  // useRouteTitle();

  // Enable back arrow and set navigation handler
  useEffect(() => {
    setBackArrow(true, () => {
      navigate({ to: '/admin/user-permissions' });
    });

    // Cleanup: disable back arrow when component unmounts
    return () => {
      setBackArrow(false);
    };
  }, [navigate, setBackArrow]);

  // Use React Query to fetch permission data
  const {
    data: permissionData,
    isLoading: isPermissionLoading,
    error: permissionError,
  } = useUserPermission(id);

  // Update form and state when permission data is loaded
  useEffect(() => {
    if (permissionData) {
      // Use module name from API response, fallback to first module name if not provided
      const moduleName = permissionData.moduleGroup as string;

      // Use status name from API response, fallback to statusId if not provided
      const statusName = permissionData.status;

      const formData = {
        permissionName: permissionData.name,
        module: moduleName,
        description: permissionData.description || '',
        status: statusName,
      };
      setTitle(permissionData.name);
      setPermissionName(permissionData.name);
      setModule(moduleName);

      // Transform operations data for AccessPermissionsStep
      // In view mode, we don't need modules list since we're just displaying
      const transformedData = transformGetByIdResponseToPermissionsData(
        permissionData,
        moduleName,
        [] // Empty array since we don't need moduleId matching in view mode
      );
      setPermissionOperationsData(transformedData);

      // Reset form with loaded data
      reset(formData);
    }
  }, [permissionData, reset, setTitle]);

  // Handle error state
  useEffect(() => {
    if (permissionError) {
      console.error('Error loading permission:', permissionError);
    }
  }, [permissionError]);

  const handleEdit = () => {
    navigate({ to: `/admin/user-permissions/${id}/edit` });
  };

  const handleExportCSV = () => {
    // TODO: Implement CSV export functionality
  };

  const handleExportXLSX = () => {
    // TODO: Implement XLSX export functionality
  };

  const menuOptions: OptionType[] = [
    {
      text: 'Export as CSV',
      icon: <Icon icon="tabler:file-export" fontSize={20} />,
      menuItemProps: {
        onClick: handleExportCSV,
      },
    },
    {
      text: 'Export as XLSX',
      icon: <Icon icon="tabler:file-excel" fontSize={20} />,
      menuItemProps: {
        onClick: handleExportXLSX,
      },
    },
  ];

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: { xs: 2, md: 0 },
        }}
      >
        <PageHeaderTitle title={permissionName} sx={{ mb: 0 }} />
        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            gap: 2,
            alignItems: 'center',
          }}
        >
          <Button variant="outlined" onClick={handleEdit} size="small">
            Edit
          </Button>
          <OptionsMenu
            options={menuOptions}
            menuProps={{ sx: { '& .MuiMenuItem-root svg': { mr: 2 } } }}
            iconButtonProps={{
              sx: { color: 'text.secondary' },
              'aria-label': 'more options',
            }}
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          mb: 0,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Tabs
            tabs={[
              {
                value: 'details',
                label: 'Permission Details',
                content: null, // Not used when renderContentOutside is true
              },
              {
                value: 'access',
                label: 'Access Permissions',
                content: null, // Not used when renderContentOutside is true
              },
            ]}
            value={activeTab}
            onChange={setActiveTab}
            tabListSx={{}}
            renderContentOutside={true}
          />
        </Box>
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            gap: 2,
            alignItems: 'center',
          }}
        >
          <Button variant="outlined" onClick={handleEdit}>
            Edit
          </Button>
          <OptionsMenu
            options={menuOptions}
            menuProps={{ sx: { '& .MuiMenuItem-root svg': { mr: 2 } } }}
            iconButtonProps={{
              sx: { color: 'text.secondary' },
              'aria-label': 'more options',
            }}
          />
        </Box>
      </Box>

      <Box sx={{ width: '100%', mt: 4 }}>
        {isPermissionLoading ? (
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
        ) : (
          <>
            {activeTab === 'details' && (
              <FormProvider {...formMethods}>
                <PermissionDetailsForm
                  modules={[]} // Not needed in view mode - fields are disabled
                  statuses={[]} // Not needed in view mode - fields are disabled
                  modulesLoading={false} // Not needed in view mode - fields are disabled
                  isViewMode={true}
                />
              </FormProvider>
            )}

            {activeTab === 'access' && (
              <AccessPermissionsStep
                moduleGroupName={module}
                modules={[]} // Not needed in view mode - uses initialOperations
                permissions={permissionOperationsData}
                // initialOperations={permissionOperationsData}
                onPermissionsChange={() => {}}
                isViewMode={true}
              />
            )}
          </>
        )}
      </Box>
    </>
  );
}

export default ViewUserPermissionPage;
