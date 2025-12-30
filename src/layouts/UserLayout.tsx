// ** React Imports
import { ReactNode } from "react";

// ** MUI Imports
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

// ** Layout Imports
import Layout from "src/@core/layouts/Layout";

// ** Navigation Imports
import VerticalNavItems from "src/navigation/vertical";
import HorizontalNavItems from "src/navigation/horizontal";

// ** Components
import AppBarContent from "src/@core/layouts/components/vertical/appBar/AppBarContent";
import FallbackSpinner from "src/@core/components/spinner";

// ** Hooks
import { useSettings } from "src/@core/hooks/useSettings";
import { useQuery } from "@tanstack/react-query";
import { MenuService } from "src/api";

interface Props {
  children: ReactNode;
  contentHeightFixed?: boolean;
}

const UserLayout = ({ children, contentHeightFixed }: Props) => {
  // ** Hooks
  const { settings, saveSettings } = useSettings();
  
  // ** Fetch menu structure from API
  const { data: menuItems, isLoading: isMenuLoading } = useQuery({
    queryKey: ["menu", "structure"],
    queryFn: () => MenuService.getMenuStructure(),
    staleTime: 10 * 60 * 1000, // Cache for 10 minutes
  });

  /**
   *  The below variable will hide the current layout menu at given screen size.
   *  The menu will be accessible from the Hamburger icon only (Vertical Overlay Menu).
   *  You can change the screen size from which you want to hide the current layout menu.
   *  Please refer useMediaQuery() hook: https://mui.com/material-ui/react-use-media-query/,
   *  to know more about what values can be passed to this hook.
   *  ! Do not change this value unless you know what you are doing. It can break the template.
   */
  const hidden = useMediaQuery((theme: Theme) => theme.breakpoints.down("lg"));

  if (hidden && settings.layout === "horizontal") {
    settings.layout = "vertical";
  }

  // ** Show full screen loader when menu API is loading
  if (isMenuLoading) {
    return <FallbackSpinner />;
  }

  return (
    <Layout
      hidden={hidden}
      settings={settings}
      saveSettings={saveSettings}
      contentHeightFixed={contentHeightFixed}
      verticalLayoutProps={{
        navMenu: {
          // Use API menu data if available, otherwise fallback to static navigation
          navItems: menuItems && menuItems.length > 0 ? menuItems : VerticalNavItems(),
        },
        appBar: {
          content: (props: any) => (
            <AppBarContent
              hidden={hidden}
              settings={settings}
              toggleNavVisibility={props.toggleNavVisibility}
            />
          ),
        },
      }}
      {...(settings.layout === "horizontal" && {
        horizontalLayoutProps: {
          navMenu: {
            navItems: HorizontalNavItems(),
          },
          appBar: {
            content: () => (
              <AppBarContent
                hidden={hidden}
                settings={settings}
              />
            ),
          },
        },
      })}
    >
      {children}
    </Layout>
  );
};

export default UserLayout;
