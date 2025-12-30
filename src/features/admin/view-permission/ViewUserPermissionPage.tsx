import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { Button, Tabs } from "@tebo-frontend/tebo-ui-components";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, FormProvider } from "react-hook-form";
import PageHeaderTitle from "src/@core/components/common/PageHeaderTitle";
import { useRouteTitle } from "src/@core/hooks/useRouteTitle";
import PermissionDetailsForm from "../components/PermissionDetailsForm";
import AccessPermissionsStep from "../components/AccessPermissions";
import { useModules } from "../create-permission/useModules";
import { usePermissions } from "../create-permission/usePermissions";
import Icon from "src/@core/components/icon";
import { useHeaderStore } from "src/stores";
import OptionsMenu from "src/@core/components/option-menu";
import { OptionType } from "src/@core/components/option-menu/types";
import { UserPermissionsService } from "src/api/services/userPermissions.service";

function ViewUserPermissionPage() {
  const { id } = useParams({ from: "/admin/user-permissions/$id" });
  const navigate = useNavigate();
  const { setBackArrow } = useHeaderStore();
  const [activeTab, setActiveTab] = useState<string>("details");
  const [isLoading, setIsLoading] = useState(false);
  const [permissionName, setPermissionName] = useState<string>("");
  const [module, setModule] = useState<string>("");

  // Initialize form for view mode (read-only)
  const formMethods = useForm({
    defaultValues: {
      permissionName: "",
      module: "",
      description: "",
      status: "Active",
    },
  });

  const { reset } = formMethods;

  // Auto-set title from route staticData
  useRouteTitle();

  // Enable back arrow and set navigation handler
  useEffect(() => {
    setBackArrow(true, () => {
      navigate({ to: "/admin/user-permissions" });
    });

    // Cleanup: disable back arrow when component unmounts
    return () => {
      setBackArrow(false);
    };
  }, [navigate, setBackArrow]);

  // Load permission data
  useEffect(() => {
    if (id) {
      setIsLoading(true);
      UserPermissionsService.getById(id)
        .then((response) => {
          if (response.success && response.data) {
            const data = response.data;
            const formData = {
              permissionName: data.name,
              module: data.module,
              description: data.desc || "",
              status: data.status,
            };
            setPermissionName(data.name);
            setModule(data.module);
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
  }, [id, reset]);

  const { data: modules = [], isLoading: modulesLoading } = useModules();
  const { statuses } = usePermissions("", {}, { page: 1, pageSize: 10 });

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
      text: "Export as CSV",
      icon: <Icon icon="tabler:file-export" fontSize={20} />,
      menuItemProps: {
        onClick: handleExportCSV,
      },
    },
    {
      text: "Export as XLSX",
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
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: { xs: 2, md: 0 },
        }}
      >
        <PageHeaderTitle title={permissionName} sx={{ mb: 0 }} />
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            gap: 2,
            alignItems: "center",
          }}
        >
          <Button variant="outlined" onClick={handleEdit} size="small">
            Edit
          </Button>
          <OptionsMenu
            options={menuOptions}
            menuProps={{ sx: { "& .MuiMenuItem-root svg": { mr: 2 } } }}
            iconButtonProps={{
              sx: { color: "text.secondary" },
              "aria-label": "more options",
            }}
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 0,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Tabs
            tabs={[
              {
                value: "details",
                label: "Permission Details",
                content: null, // Not used when renderContentOutside is true
              },
              {
                value: "access",
                label: "Access Permissions",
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
            display: { xs: "none", md: "flex" },
            gap: 2,
            alignItems: "center",
          }}
        >
          <Button variant="outlined" onClick={handleEdit}>
            Edit
          </Button>
          <OptionsMenu
            options={menuOptions}
            menuProps={{ sx: { "& .MuiMenuItem-root svg": { mr: 2 } } }}
            iconButtonProps={{
              sx: { color: "text.secondary" },
              "aria-label": "more options",
            }}
          />
        </Box>
      </Box>

      <Box sx={{ width: "100%", mt: 4 }}>
        {activeTab === "details" && (
          <FormProvider {...formMethods}>
            <PermissionDetailsForm
              modules={modules}
              statuses={statuses}
              modulesLoading={modulesLoading || isLoading}
              isViewMode={true}
            />
          </FormProvider>
        )}

        {activeTab === "access" && (
          <AccessPermissionsStep
            moduleGroupName={module}
            onPermissionsChange={() => {}}
            isViewMode={true}
          />
        )}
      </Box>
    </>
  );
}

export default ViewUserPermissionPage;
