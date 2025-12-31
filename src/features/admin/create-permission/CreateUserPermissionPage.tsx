import { useState, useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import { Stepper, ConfirmationModal, Toast } from '@tebo-frontend/tebo-ui-components';
import { useNavigate, useParams } from '@tanstack/react-router';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import PageHeaderTitle from 'src/@core/components/common/PageHeaderTitle';
import {
  permissionDetailsSchema,
  PermissionDetailsFormData,
} from 'src/schemas/admin/permission.schema';
import { useModules } from './useModules';
import { usePermissions } from './usePermissions';
import PermissionDetailsForm from '../components/PermissionDetailsForm';
import FormFooter from '../components/FormFooter';
import AccessPermissionsStep from '../components/AccessPermissions';
import { useRouteTitle } from 'src/@core/hooks/useRouteTitle';
import {
  UserPermissionsService,
  CreateUserPermissionApiPayload,
  CreateUserPermissionResponse,
  UpdateUserPermissionPayload,
} from 'src/api/services/userPermissions.service';
import { PermissionsData } from 'src/types/admin/permission.types';
import type { ApiResponse } from 'src/api';
import { useUserPermission } from '../view-permission/useUserPermission';
import { transformGetByIdResponseToPermissionsData } from '../utils/permissionTransformers';

const steps = [{ title: 'Permission Details' }, { title: 'Access Permissions' }];

type FormData = PermissionDetailsFormData;

function CreateUserPermissionPage() {
  const navigate = useNavigate();
  const params = useParams({ strict: false });
  const permissionId = (params as { id?: string })?.id;
  const isEditMode = !!permissionId;

  const [activeStep, setActiveStep] = useState(0);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);
  const [showCreateConfirm, setShowCreateConfirm] = useState(false);
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);
  const [permissionsData, setPermissionsData] = useState<PermissionsData | null>(null);
  const [permissionOperationsData, setPermissionOperationsData] = useState<PermissionsData | null>(
    null
  );
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [createdPermissionId, setCreatedPermissionId] = useState<string | null>(null);

  const { data: modules = [], isLoading: modulesLoading } = useModules();
  const { statuses } = usePermissions('', {}, { page: 1, pageSize: 10 });
  const queryClient = useQueryClient();

  // Use React Query to fetch permission data (only in edit mode)
  const {
    data: permissionData,
    isLoading: isPermissionLoading,
    error: permissionError,
  } = useUserPermission(isEditMode ? permissionId : undefined);

  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasUserNavigatedRef = useRef(false);

  // Mutation for creating user permission
  const createPermissionMutation = useMutation<
    ApiResponse<CreateUserPermissionResponse>,
    Error,
    CreateUserPermissionApiPayload
  >({
    mutationFn: async (apiPayload) => {
      return await UserPermissionsService.create(apiPayload);
    },
    onSuccess: () => {
      // Invalidate and refetch permissions list after successful creation
      queryClient.invalidateQueries({ queryKey: ['userPermissions'] });
    },
  });

  // Initialize react-hook-form
  const formMethods = useForm<FormData>({
    resolver: zodResolver(permissionDetailsSchema),
    mode: 'onChange',
    defaultValues: {
      permissionName: '',
      module: '',
      description: '',
      status: 'Active',
    },
  });

  const {
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
  } = formMethods;

  // Watch form values
  const formValues = watch();

  const selectedModuleGroup = modules.find((m) => m.module === formValues.module);

  const moduleGroupId = selectedModuleGroup?.moduleId || null;

  const isNextEnabled =
    isValid &&
    formValues.permissionName?.trim().length > 0 &&
    formValues.module !== '' &&
    formValues.status !== '';

  // ** Auto-set title from route staticData or navigation menu
  useRouteTitle();

  useEffect(() => {
    if (!moduleGroupId) return;
    setPermissionsData(null);
  }, [moduleGroupId]);

  // Update form and state when permission data is loaded (edit mode only)
  useEffect(() => {
    if (permissionData && modules.length > 0 && isEditMode) {
      // Find module name from moduleGroupId
      const moduleName = permissionData.moduleGroup as string;

      // Use status name from API response, fallback to statusId if not provided
      const statusName = permissionData.status;

      const formData = {
        permissionName: permissionData.name,
        module: moduleName,
        description: permissionData.description || '',
        status: statusName,
      };

      // Transform operations data for AccessPermissionsStep
      const transformedData = transformGetByIdResponseToPermissionsData(
        permissionData,
        moduleName,
        modules
      );
      setPermissionOperationsData(transformedData);

      // Reset form with loaded data
      reset(formData);
    }
  }, [permissionData, modules, reset, isEditMode]);

  const handleDiscard = () => {
    // Show confirmation dialog for both steps
    setShowDiscardConfirm(true);
  };

  const handleDiscardConfirm = () => {
    // Clear all form data
    // setPermissionsResetKey((prev) => prev + 1);
    setPermissionsData(null);
    setActiveStep(0);

    // Reset form
    reset({
      permissionName: '',
      module: '',
      description: '',
      status: 'Active',
    });

    // Close dialog
    setShowDiscardConfirm(false);
    // Navigate to listing screen
    navigate({ to: '/admin/user-permissions' });
  };

  const handleDiscardCancel = () => {
    setShowDiscardConfirm(false);
  };

  const handleNext = () => {
    // Trigger form validation before proceeding
    handleSubmit(
      () => {
        if (activeStep < steps.length - 1) {
          setActiveStep(activeStep + 1);
        }
      },
      (errors) => {
        console.log('Validation errors:', errors);
      }
    )();
  };

  const handleSave = () => {
    // Validate form before showing save confirmation
    handleSubmit(
      () => {
        // Form is valid, show confirmation modal
        setShowSaveConfirm(true);
      },
      (errors) => {
        console.log('Validation errors:', errors);
        // Form has errors, don't proceed
      }
    )();
  };

  const handleSaveConfirm = async () => {
    if (!permissionId) return;

    // Get current form values
    const formData = formMethods.getValues();

    setIsSaving(true);
    setShowSaveConfirm(false);

    try {
      const payload: UpdateUserPermissionPayload = {
        name: formData.permissionName,
        module: formData.module,
        desc: formData.description || '',
        status: formData.status,
      };

      const response = await UserPermissionsService.update(permissionId, payload);

      if (response.success && response.data) {
        setToastMessage('Permission has been saved successfully.');
        setShowSuccessToast(true);
        redirectTimeoutRef.current = setTimeout(() => {
          if (hasUserNavigatedRef.current) return;

          navigate({ to: '/admin/user-permissions' });
        }, 1000);
      } else {
        console.error('Failed to save permission:', response.message);
        // TODO: Show error toast if needed
      }
    } catch (error) {
      console.error('Error saving permission:', error);
      // TODO: Show error toast if needed
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveCancel = () => {
    setShowSaveConfirm(false);
  };

  const handleCreate = () => {
    // Show confirmation modal
    setShowCreateConfirm(true);
  };
  console.log('permissionsDataparent', permissionsData);
  const handleCreateConfirm = async () => {
    // Get current form values
    const formData = formMethods.getValues();

    setShowCreateConfirm(false);

    // Find moduleGroupId from selected module
    const selectedModule = modules.find((m) => m.module === formData.module);
    const moduleGroupId = selectedModule?.moduleId as string;
    console.log('status', statuses);
    // Extract all operation IDs from checked permissions
    const operationIds: string[] = [];
    (permissionsData as PermissionsData).modules.forEach((module) => {
      module.operations
        .filter((op) => op.checked === true)
        .forEach((op) => {
          operationIds.push(op.operationId);
        });
    });

    const apiPayload: CreateUserPermissionApiPayload = {
      Name: formData.permissionName,
      Description: formData.description || '',
      ModuleGroupId: moduleGroupId,
      StatusId: statuses.find((s) => s.label === formData.status)?.id as string,
      PermissionOperations: operationIds.map((operationId) => ({
        OperationId: operationId,
      })),
    };

    // Call mutation
    createPermissionMutation.mutate(apiPayload, {
      onSuccess: (response) => {
        if (response.success && response.data) {
          // Store the created permission ID
          const createdId = response.data?.permissionId as string;
          setCreatedPermissionId(createdId);
          // Show success toast
          setToastMessage(response.message as string);
          setShowSuccessToast(true);
          setTimeout(() => {
            // setShowSuccessToast(false);
            navigate({ to: '/admin/user-permissions' });
          }, 1000);
        } else {
          console.error('Failed to create permission:', response.message);
          // TODO: Show error toast if needed
        }
      },
      onError: (error) => {
        console.error('Error creating permission:', error);
        // TODO: Show error toast if needed
      },
    });
  };

  const handleCreateCancel = () => {
    setShowCreateConfirm(false);
  };

  const handleViewDetail = () => {
    hasUserNavigatedRef.current = true;

    // Navigate to detail page with the created permission ID
    if (redirectTimeoutRef.current) {
      clearTimeout(redirectTimeoutRef.current);
    }
    if (createdPermissionId) {
      navigate({
        to: '/admin/user-permissions/$id',
        params: { id: createdPermissionId },
      });
    }
    // else {
    //   // Fallback to list page if ID is not available
    //   navigate({ to: '/admin/user-permissions' });
    // }
    setShowSuccessToast(false);
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleFormSubmit = (data: FormData) => {
    if (activeStep === 0) {
      handleNext();
    } else {
      handleCreate();
    }
  };

  const onFormError = (errors: any) => {
    console.log('Form validation errors:', errors);
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          pb: 10, // Add padding bottom to prevent content from being hidden behind fixed footer
        }}
      >
        <PageHeaderTitle
        // title={isEditMode ? "Edit Permissions" : "Create User Permissions"}
        />
        <Stepper
          steps={steps}
          activeStep={activeStep}
          onNext={handleNext}
          onBack={handleBack}
          onStepClick={setActiveStep}
          showNavigation={false}
          sx={{ mb: 4 }}
        >
          {activeStep === 0 && (
            <FormProvider {...formMethods}>
              <Box
                component="form"
                onSubmit={handleSubmit(handleFormSubmit, onFormError)}
                sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <PermissionDetailsForm
                  modules={modules}
                  statuses={statuses}
                  modulesLoading={modulesLoading || isPermissionLoading}
                />
              </Box>
            </FormProvider>
          )}

          {activeStep === 1 && (
            <AccessPermissionsStep
              // key={permissionsResetKey}
              key={moduleGroupId}
              moduleGroupName={formValues.module || ''}
              modules={modules}
              initialOperations={isEditMode ? permissionOperationsData : undefined}
              permissions={permissionsData}
              onPermissionsChange={setPermissionsData}
            />
          )}
        </Stepper>
      </Box>

      {/* Fixed FormFooter at bottom - aligned with sidebar/header */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: { xs: 0 },
          right: 0,
          backgroundColor: 'background.paper',
          borderTop: '1px solid',
          borderColor: 'divider',
          zIndex: 1000,
          boxShadow: '0 -2px 8px rgba(0, 0, 0, 0.1)',
          py: 4,
          px: 6.5,
        }}
      >
        <FormFooter
          onDiscard={handleDiscard}
          onPrimaryAction={activeStep === 0 ? handleNext : handleCreate}
          primaryButtonText={
            activeStep === 0
              ? 'Next'
              : createPermissionMutation.isPending
                ? 'Creating...'
                : isEditMode
                  ? 'Update'
                  : 'Create'
          }
          isPrimaryEnabled={activeStep === 0 ? isNextEnabled : !createPermissionMutation.isPending}
          showSaveButton={isEditMode && activeStep === 0}
          onSave={handleSave}
          isSaveEnabled={isNextEnabled && !isSaving}
        />
      </Box>

      {/* Confirmation Dialog for Discard */}
      <ConfirmationModal
        maxWidth="xs"
        open={showDiscardConfirm}
        onClose={handleDiscardCancel}
        title="Discard Changes"
        description="Are you sure you want to discard, your unsaved changes will be lost"
        primaryButton={{
          label: 'Continue',
          onClick: handleDiscardConfirm,
          variant: 'contained',
          color: 'primary',
        }}
        secondaryButton={{
          label: 'Cancel',
          onClick: handleDiscardCancel,
          variant: 'contained',
        }}
      />

      {/* Confirmation Dialog for Save (Edit Mode Step 1) */}
      <ConfirmationModal
        maxWidth="xs"
        open={showSaveConfirm}
        onClose={handleSaveCancel}
        title="Save Changes"
        description="Would you like to save the changes made to this permission?"
        primaryButton={{
          label: 'Save',
          onClick: handleSaveConfirm,
          variant: 'contained',
          color: 'primary',
        }}
        secondaryButton={{
          label: 'Cancel',
          onClick: handleSaveCancel,
          variant: 'contained',
        }}
      />

      {/* Confirmation Dialog for Create */}
      <ConfirmationModal
        maxWidth="xs"
        open={showCreateConfirm}
        onClose={handleCreateCancel}
        title="Confirm to create"
        description="Would you like to save and create this new permission?"
        primaryButton={{
          label: 'Create',
          onClick: handleCreateConfirm,
          variant: 'contained',
          color: 'primary',
        }}
        secondaryButton={{
          label: 'Cancel',
          onClick: handleCreateCancel,
          variant: 'contained',
        }}
      />

      {/* Success Toast */}
      {showSuccessToast && (
        <Box
          sx={{
            position: 'fixed',
            top: 20,
            right: 20,
            zIndex: 9999,
          }}
        >
          <Toast
            variant="success"
            title="Success"
            description={toastMessage}
            buttonText="View Detail"
            onButtonClick={handleViewDetail}
            onClose={() => setShowSuccessToast(false)}
            // autoHideDuration={5000}
          />
        </Box>
      )}
    </>
  );
}

export default CreateUserPermissionPage;
