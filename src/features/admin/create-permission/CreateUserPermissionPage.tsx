import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import {
  Stepper,
  ConfirmationModal,
  Toast,
} from "@tebo-frontend/tebo-ui-components";
import { useNavigate, useParams } from "@tanstack/react-router";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PageHeaderTitle from "src/@core/components/common/PageHeaderTitle";
import {
  permissionDetailsSchema,
  PermissionDetailsFormData,
} from "src/schemas/admin/permission.schema";
import { PermissionsData } from "src/types/admin/permission.types";
import { useModules } from "./useModules";
import { usePermissions } from "./usePermissions";
import PermissionDetailsForm from "../components/PermissionDetailsForm";
import FormFooter from "../components/FormFooter";
import AccessPermissionsStep from "../components/AccessPermissions";
import { useRouteTitle } from "src/@core/hooks/useRouteTitle";
import {
  UserPermissionsService,
  CreateUserPermissionPayload,
  UpdateUserPermissionPayload,
} from "src/api/services/userPermissions.service";

const steps = [
  { title: "Permission Details" },
  { title: "Access Permissions" },
];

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
  const [permissionsResetKey, setPermissionsResetKey] = useState(0);
  const [permissionsData, setPermissionsData] =
    useState<PermissionsData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [createdPermissionId, setCreatedPermissionId] = useState<string | null>(
    null
  );

  const { data: modules = [], isLoading: modulesLoading } = useModules();
  const { statuses } = usePermissions("", {}, { page: 1, pageSize: 10 });

  // Initialize react-hook-form
  const formMethods = useForm<FormData>({
    resolver: zodResolver(permissionDetailsSchema),
    mode: "onChange",
    defaultValues: {
      permissionName: "",
      module: "",
      description: "",
      status: "Active",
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

  // ** Auto-set title from route staticData or navigation menu
  useRouteTitle();

  // Load permission data in edit mode
  useEffect(() => {
    if (isEditMode && permissionId) {
      setIsLoading(true);
      UserPermissionsService.getById(permissionId)
        .then((response) => {
          if (response.success && response.data) {
            const data = response.data;
            const formData = {
              permissionName: data.name,
              module: data.module,
              description: data.desc || "",
              status: data.status,
            };
            // Reset form with loaded data
            reset(formData);
          }
        })
        .catch((error) => {
          console.error("Error loading permission:", error);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isEditMode, permissionId, reset]);

  const isNextEnabled =
    isValid &&
    formValues.permissionName?.trim().length > 0 &&
    formValues.module !== "" &&
    formValues.status !== "";

  const handleDiscard = () => {
    // Show confirmation dialog for both steps
    setShowDiscardConfirm(true);
  };

  const handleDiscardConfirm = () => {
    // Clear all form data
    setPermissionsResetKey((prev) => prev + 1);
    setPermissionsData(null);
    setActiveStep(0);

    // Reset form
    reset({
      permissionName: "",
      module: "",
      description: "",
      status: "Active",
    });

    // Close dialog
    setShowDiscardConfirm(false);
    // Navigate to listing screen
    navigate({ to: "/admin/user-permissions" });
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
        console.log("Validation errors:", errors);
      }
    )();
  };

  // Transform permissions data to API format
  // Structure: access: [{ moduleid: string, access: [{ operationid: string, operationtypeid: string }] }]
  const transformPermissionsToApiFormat = (
    permissions: PermissionsData
  ): CreateUserPermissionPayload["access"] => {
    return permissions.modules
      .filter((module) => module.permissions.some((p) => p.checked === true))
      .map((module) => {
        const checkedPermissions = module.permissions.filter(
          (p) => p.checked === true
        );
        return {
          moduleid: module.moduleId,
          access: checkedPermissions.map((p) => ({
            operationid: p.id,
            operationtypeid: p.operation,
          })),
        };
      });
  };

  const handleSave = () => {
    // Validate form before showing save confirmation
    handleSubmit(
      () => {
        // Form is valid, show confirmation modal
        setShowSaveConfirm(true);
      },
      (errors) => {
        console.log("Validation errors:", errors);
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
        desc: formData.description || "",
        status: formData.status,
      };

      const response = await UserPermissionsService.update(
        permissionId,
        payload
      );

      if (response.success && response.data) {
        setToastMessage("Permission has been saved successfully.");
        setShowSuccessToast(true);
        setTimeout(() => {
          setShowSuccessToast(false);
        }, 5000);
      } else {
        console.error("Failed to save permission:", response.message);
        // TODO: Show error toast if needed
      }
    } catch (error) {
      console.error("Error saving permission:", error);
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

  const handleCreateConfirm = async () => {
    if (!permissionsData) {
      console.error("Permissions data is missing");
      return;
    }

    // Get current form values
    const formData = formMethods.getValues();

    setIsCreating(true);
    setShowCreateConfirm(false);

    try {
      // Transform data to API format
      // Expected structure:
      // access: [{ moduleid: string, access: [{ operationid: string, operationtypeid: string }] }]
      const accessData = transformPermissionsToApiFormat(permissionsData);

      const payload: CreateUserPermissionPayload = {
        name: formData.permissionName,
        module: formData.module,
        desc: formData.description || "",
        status: formData.status,
        access: accessData,
      };

      // Log payload structure for verification
      console.log("API Payload Structure:", JSON.stringify(payload, null, 2));
      // Call API
      const response = await UserPermissionsService.create(payload);

      if (response.success && response.data) {
        // Store the created permission ID
        setCreatedPermissionId(response.data.id);
        // Show success toast
        setToastMessage("Permission has been created successfully.");
        setShowSuccessToast(true);
        // Optionally navigate away or reset form after a delay
        setTimeout(() => {
          setShowSuccessToast(false);
        }, 5000);
      } else {
        console.error("Failed to create permission:", response.message);
        // TODO: Show error toast if needed
      }
    } catch (error) {
      console.error("Error creating permission:", error);
      // TODO: Show error toast if needed
    } finally {
      setIsCreating(false);
    }
  };

  const handleCreateCancel = () => {
    setShowCreateConfirm(false);
  };

  const handleViewDetail = () => {
    setShowSuccessToast(false);
    // Navigate to permissions list page
    // TODO: Update this to navigate to detail page when detail route is available
    // For now, navigate to list page
    navigate({ to: "/admin/user-permissions" });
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
    console.log("Form validation errors:", errors);
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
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
                sx={{ display: "flex", flexDirection: "column", gap: 4 }}
              >
                <PermissionDetailsForm
                  modules={modules}
                  statuses={statuses}
                  modulesLoading={modulesLoading || isLoading}
                />
              </Box>
            </FormProvider>
          )}

          {activeStep === 1 && (
            <AccessPermissionsStep
              key={permissionsResetKey}
              moduleGroupName={formValues.module || ""}
              onPermissionsChange={setPermissionsData}
            />
          )}
        </Stepper>
      </Box>

      {/* Fixed FormFooter at bottom - aligned with sidebar/header */}
      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: { xs: 0 },
          right: 0,
          backgroundColor: "background.paper",
          borderTop: "1px solid",
          borderColor: "divider",
          zIndex: 1000,
          boxShadow: "0 -2px 8px rgba(0, 0, 0, 0.1)",
          py: 4,
          px: 6.5,
        }}
      >
        <FormFooter
          onDiscard={handleDiscard}
          onPrimaryAction={activeStep === 0 ? handleNext : handleCreate}
          primaryButtonText={
            activeStep === 0
              ? "Next"
              : isCreating
                ? "Creating..."
                : isEditMode
                  ? "Update"
                  : "Create"
          }
          isPrimaryEnabled={activeStep === 0 ? isNextEnabled : !isCreating}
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
          label: "Continue",
          onClick: handleDiscardConfirm,
          variant: "contained",
          color: "primary",
        }}
        secondaryButton={{
          label: "Cancel",
          onClick: handleDiscardCancel,
          variant: "contained",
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
          label: "Save",
          onClick: handleSaveConfirm,
          variant: "contained",
          color: "primary",
        }}
        secondaryButton={{
          label: "Cancel",
          onClick: handleSaveCancel,
          variant: "contained",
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
          label: "Create",
          onClick: handleCreateConfirm,
          variant: "contained",
          color: "primary",
        }}
        secondaryButton={{
          label: "Cancel",
          onClick: handleCreateCancel,
          variant: "contained",
        }}
      />

      {/* Success Toast */}
      {showSuccessToast && (
        <Box
          sx={{
            position: "fixed",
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
