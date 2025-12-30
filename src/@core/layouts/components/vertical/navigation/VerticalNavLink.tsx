// ** React Imports
import { ElementType } from "react";

// ** MUI Imports
import Chip from "@mui/material/Chip";
import ListItem from "@mui/material/ListItem";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Box, { BoxProps } from "@mui/material/Box";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemButton, {
  ListItemButtonProps,
} from "@mui/material/ListItemButton";
import { Link, useRouterState } from "@tanstack/react-router";

// ** Configs Import
import themeConfig from "src/configs/themeConfig";

// ** Types
import { NavLink, NavGroup } from "src/@core/layouts/types";
import { Settings } from "src/@core/context/settingsContext";

// ** Custom Components Imports
import Icon from "src/@core/components/icon";

// ** Util Imports
import { hexToRGBA } from "src/@core/utils/hex-to-rgba";

// ** Store Import
import { useHeaderStore } from "src/stores";

interface Props {
  parent?: boolean;
  item: NavLink;
  navHover?: boolean;
  settings: Settings;
  navVisible?: boolean;
  collapsedNavWidth: number;
  navigationBorderWidth: number;
  toggleNavVisibility: () => void;
  isSubToSub?: NavGroup | undefined;
}

// ** Styled Components
const MenuNavLink = styled(ListItemButton)<
  ListItemButtonProps & {
    component?: ElementType;
    to?: string;
    target?: "_blank" | undefined;
  }
>(({ theme }) => ({
  width: "100%",
  marginLeft: theme.spacing(3.5),
  marginRight: theme.spacing(3.5),
  borderRadius: theme.shape.borderRadius,
  transition: "padding-left .25s ease-in-out, padding-right .25s ease-in-out",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
  "&.active": {
    "&, &:hover": {
      boxShadow: `0px 2px 6px ${hexToRGBA(theme.palette.primary.main, 0.48)}`,
      background: `${theme.palette.primary.main}`,
      "&.Mui-focusVisible": {
        background: `${theme.palette.primary.main}`,
      },
    },
    "& .MuiTypography-root, & svg": {
      color: `${theme.palette.common.white} !important`,
    },
  },
}));

const MenuItemTextMetaWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  justifyContent: "space-between",
  transition: "opacity .25s ease-in-out",
  ...(themeConfig.menuTextTruncate && { overflow: "hidden" }),
}));

const VerticalNavLink = ({
  item,
  parent,
  navHover,
  settings,
  navVisible,
  isSubToSub,
  collapsedNavWidth,
  toggleNavVisibility,
  navigationBorderWidth,
}: Props) => {
  // ** Hooks
  const router = useRouterState();
  const { setTitle } = useHeaderStore();

  // ** Vars
  const { navCollapsed } = settings;
  const currentPath = router.location.pathname;

  const icon = parent && !item.icon ? themeConfig.navSubItemIcon : item.icon;

  const isNavLinkActive = () => {
    if (currentPath === item.path) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <ListItem
      disablePadding
      className="nav-link"
      sx={{
        ...(parent ? { mt: 1 } : { mt: 4 }),
        px: "0 !important",
      }}
    >
      <MenuNavLink
        component={Link}
        {...(item.disabled && { tabIndex: -1 })}
        className={isNavLinkActive() ? "active" : ""}
        to={item.path === undefined ? "/" : `${item.path}`}
        {...(item.openInNewTab ? { target: "_blank" } : {})}
        onClick={(e) => {
          if (item.path === undefined) {
            e.preventDefault();
            e.stopPropagation();
          } else {
            // Set title in store when navigation item is clicked
            setTitle(item.title);
          }
          if (navVisible) {
            toggleNavVisibility();
          }
        }}
        sx={{
          py: 2,
          ...(item.disabled
            ? { pointerEvents: "none" }
            : { cursor: "pointer" }),
          px:
            navCollapsed && !navHover
              ? (collapsedNavWidth - navigationBorderWidth - 22 - 28) / 8
              : 2,
          "& .MuiTypography-root, & svg": {
            color: "text.secondary",
          },
        }}
      >
        <ListItemIcon
          sx={{
            transition: "margin .25s ease-in-out",
            ...(navCollapsed && !navHover ? { mr: 0 } : { mr: 2 }),
            ...(parent ? { ml: 1.5, mr: 3.5 } : {}), // This line should be after (navCollapsed && !navHover) condition for proper styling
            "& svg": {
              fontSize: "0.625rem",
              ...(!parent ? { fontSize: "1.375rem" } : {}),
              ...(parent && item.icon ? { fontSize: "0.875rem" } : {}),

              "& path": {
                strokeWidth: 1.5,
              },
            },
          }}
        >
          <Icon icon={icon as string} />
        </ListItemIcon>

        <MenuItemTextMetaWrapper
          sx={{
            ...(isSubToSub ? { ml: 2 } : {}),
            ...(navCollapsed && !navHover ? { opacity: 0 } : { opacity: 1 }),
          }}
        >
          <Typography
            {...((themeConfig.menuTextTruncate ||
              (!themeConfig.menuTextTruncate && navCollapsed && !navHover)) && {
              noWrap: true,
            })}
          >
            {item.title}
          </Typography>
          {item.badgeContent ? (
            <Chip
              size="small"
              label={item.badgeContent}
              color={item.badgeColor || "primary"}
              sx={{
                height: 22,
                minWidth: 22,
                "& .MuiChip-label": { px: 1.5, textTransform: "capitalize" },
              }}
            />
          ) : null}
        </MenuItemTextMetaWrapper>
      </MenuNavLink>
    </ListItem>
  );
};

export default VerticalNavLink;
