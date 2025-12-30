import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import { useHeaderStore } from "src/stores";
import Icon from "src/@core/components/icon";

interface PageHeaderTitleProps {
  /**
   * Optional custom title. If not provided, will use the title from header store.
   */
  title?: string;
  /**
   * Additional sx props for the container Box
   */
  sx?: any;
  /**
   * Show back arrow before title
   */
  showBackArrow?: boolean;
  /**
   * Callback when back arrow is clicked
   */
  onBackClick?: () => void;
}

const PageHeaderTitle = ({
  title,
  sx,
  showBackArrow,
  onBackClick,
}: PageHeaderTitleProps) => {
  // Get title and back arrow state from store if not provided as prop
  const {
    title: storeTitle,
    showBackArrow: storeShowBackArrow,
    onBackClick: storeOnBackClick,
  } = useHeaderStore();
  const displayTitle = title || storeTitle;
  const shouldShowArrow =
    showBackArrow !== undefined ? showBackArrow : storeShowBackArrow;
  const handleBackClick = onBackClick || storeOnBackClick;

  // Don't render if no title
  if (!displayTitle) {
    return null;
  }

  return (
    <Box
      sx={{
        mb: 4,
        display: { xs: "block", md: "none" }, // Show only on mobile/tablet, hide on desktop
        ...sx,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {shouldShowArrow && (
          <IconButton
            onClick={handleBackClick}
            sx={{
              color: "text.secondary",
              ml: -1,
              backgroundColor: "white",
              borderRadius: "6px",
              padding: "6px",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.04)",
              },
              width: "32px",
              height: "32px",
            }}
            aria-label="go back"
          >
            <Icon icon="tabler:chevron-left" fontSize="1.5rem" />
          </IconButton>
        )}
        <Typography variant="h5" sx={{ fontWeight: 500 }}>
          {displayTitle}
        </Typography>
      </Box>
    </Box>
  );
};

export default PageHeaderTitle;
