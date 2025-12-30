import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import { alpha } from "@mui/system";
import { Button } from "@tebo-frontend/tebo-ui-components";

interface FormFooterProps {
  onDiscard: () => void;
  onPrimaryAction: () => void;
  primaryButtonText: string;
  isPrimaryEnabled: boolean;
  showSaveButton?: boolean;
  onSave?: () => void;
  isSaveEnabled?: boolean;
}

function FormFooter({
  onDiscard,
  onPrimaryAction,
  primaryButtonText,
  isPrimaryEnabled,
  showSaveButton = false,
  onSave,
  isSaveEnabled = true,
}: FormFooterProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 2,
      }}
    >
      <Button
        variant="contained"
        onClick={onDiscard}
        sx={{
          backgroundColor: alpha(theme.palette.customColors.greyDark, 0.16),
          color: theme.palette.customColors.greyDark,
          "&:hover": {
            backgroundColor: alpha(theme.palette.customColors.greyDark, 0.24),
          },
        }}
      >
        Discard
      </Button>

      {showSaveButton && onSave && (
        <Button
          variant="outlined"
          color="primary"
          onClick={onSave}
          disabled={!isSaveEnabled}
          sx={{
            borderColor: "primary.main",
            color: "primary.main",
          }}
        >
          Save
        </Button>
      )}

      <Button
        variant="contained"
        color="primary"
        onClick={onPrimaryAction}
        disabled={!isPrimaryEnabled}
        sx={{
          backgroundColor: "primary.main",
          color: "primary.contrastText",
          "&:hover": {
            backgroundColor: "primary.dark",
          },
          "&:disabled": {
            backgroundColor: alpha(theme.palette.primary.main, 0.5),
            color: "primary.contrastText",
          },
        }}
      >
        {primaryButtonText}
      </Button>
    </Box>
  );
}

export default FormFooter;

