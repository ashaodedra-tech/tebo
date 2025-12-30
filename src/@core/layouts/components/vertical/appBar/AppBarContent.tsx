// ** MUI Imports
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";

// ** Icon Imports
import Icon from "src/@core/components/icon";

// ** Type Import
import { Settings } from "src/@core/context/settingsContext";

// ** Components
import NotificationDropdown, {
  NotificationsType,
} from "src/@core/layouts/components/shared-components/NotificationDropdown";
import UserDropdown from "src/@core/layouts/components/shared-components/UserDropdown";

// ** Store Import
import { useHeaderStore } from "src/stores";

interface Props {
  hidden: boolean;
  settings: Settings;
  toggleNavVisibility?: () => void;
}

// Mock notifications data - replace with actual data source
const notifications: NotificationsType[] = [
  {
    meta: "Today",
    avatarAlt: "Flora",
    title: "Congratulation Flora! 🎉",
    avatarImg: "/images/avatars/4.png",
    subtitle: "Won the monthly best seller badge",
  },
  {
    meta: "Yesterday",
    avatarColor: "primary",
    subtitle: "5 hours ago",
    avatarText: "Robert Austin",
    title: "New user registered.",
  },
  {
    meta: "11 Aug",
    avatarAlt: "message",
    title: "New message received 👋🏻",
    avatarImg: "/images/avatars/5.png",
    subtitle: "You have 10 unread messages",
  },
];


const HeaderDivider = () => (
  <Divider
    orientation="vertical"
    flexItem
    sx={{
      mx: 1.5,
      height: "1.5rem",
      alignSelf: "center",
      display: { xs: 'none' },
      '@media (min-width: 768px)': {
        display: 'flex'
      }
    }}
  />
);

const AppBarContent = (props: Props) => {
  // ** Props
  const { hidden, settings, toggleNavVisibility } = props;

  // ** Store
  const { title, showBackArrow, onBackClick } = useHeaderStore();

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Left Side - Module Title */}
      <Box
        className="actions-left"
        sx={{ display: "flex", alignItems: "center" }}
      >
        {hidden && !settings.navHidden && toggleNavVisibility ? (
          <IconButton
            color="inherit"
            sx={{ ml: -2.75 }}
            onClick={toggleNavVisibility}
          >
            <Icon fontSize="1.5rem" icon="tabler:menu-2" />
          </IconButton>
        ) : null}
        {showBackArrow && (
          <IconButton
            color="inherit"
            onClick={onBackClick}
            sx={{ 
              ml: hidden && !settings.navHidden ? 0 : -2.75,
              mr: 1,
              display: { xs: 'none', md: 'flex' }, // Hide on mobile/tablet, show on desktop
            }}
            aria-label="go back"
          >
            <Icon fontSize="1.5rem" icon="tabler:chevron-left" />
          </IconButton>
        )}
        <Typography
          variant="h5"
          sx={{ 
            ml: hidden && !settings.navHidden ? 2 : 0,
            display: { xs: 'none', md: 'block' }
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Right Side - Icons and User Dropdown */}
      <Box
        className="actions-right"
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        {/* Separator */}
        <HeaderDivider />

        {/* Maximize Icon */}
        <IconButton 
          color="inherit" 
          aria-label="maximize"
          sx={{ 
            display: { xs: 'none' },
            '@media (min-width: 768px)': {
              display: 'flex'
            }
          }}
        >
          <Icon fontSize="1.5rem" icon="tabler:maximize" />
        </IconButton>

        {/* Separator */}
        <HeaderDivider />

        {/* Visibility Icon */}
        <IconButton color="inherit" aria-label="view">
          <Icon fontSize="1.5rem" icon="tabler:eye" />
        </IconButton>

        {/* Separator */}
        <HeaderDivider />

        {/* Notification Dropdown */}
        <NotificationDropdown
          settings={settings}
          notifications={notifications}
        />

        {/* Separator */}
        <HeaderDivider />

        {/* entartiner admin dropdown */}
        <Box
          sx={{
            display: { xs: 'none' },
            '@media (min-width: 768px)': {
              display: 'flex'
            },
            // flexDirection: "column",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: (theme) => `${theme.palette.text.secondary}`,
              fontWeight: 400,
            }}
          >
            Entertainer Admin
          </Typography>
          <Box
            sx={{
              ml: "9px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            <Icon icon="tabler:chevron-down" fontSize="1.25rem" />
          </Box>
        </Box>

        <HeaderDivider />

        {/* User Dropdown with Entertainer Admin */}
        <UserDropdown settings={settings} />
      </Box>
    </Box>
  );
};

export default AppBarContent;
