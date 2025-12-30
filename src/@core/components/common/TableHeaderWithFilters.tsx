import { ReactNode } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import { alpha, useTheme } from "@mui/material/styles";
import { TextField, Button, Badge } from "@tebo-frontend/tebo-ui-components";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ClearAllIcon from "./ClearAllIcon";

interface TableHeaderWithFiltersProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  createButtonText: string;
  onCreateClick: () => void;
  activeFiltersCount?: number;
  onClearFilters?: () => void;
  showMoreOptions?: boolean;
  onMoreOptionsClick?: () => void;
  rightActions?: ReactNode;
}

const TableHeaderWithFilters = (props: TableHeaderWithFiltersProps) => {
  const {
    searchValue,
    onSearchChange,
    searchPlaceholder = "Search by permission name",
    createButtonText,
    onCreateClick,
    activeFiltersCount = 0,
    onClearFilters,
    showMoreOptions = false,
    onMoreOptionsClick,
    rightActions,
  } = props;

  const theme = useTheme();
  const hasActiveFilters = activeFiltersCount > 0;
  const hasSearchValue = searchValue.trim().length > 0;

  const handleClearSearch = () => {
    onSearchChange("");
  };

  return (
    <Box
      sx={{
        p: 4, // 24px padding
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        flexWrap: "wrap",
        alignItems: { xs: "stretch", sm: "center" },
        gap: 2,
        justifyContent: "space-between",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          flex: 1,
          minWidth: 0,
          width: { xs: "100%", sm: "auto" },
        }}
      >
        {/* Search Field */}
        <TextField
          value={searchValue}
          placeholder={searchPlaceholder}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{
            minWidth: { xs: "100%", sm: 300 },
            flex: "0 1 auto",
            width: { xs: "100%", sm: "auto" },
            "& .MuiInputBase-root": {
              borderRadius: "4px",
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                {hasSearchValue ? (
                  <IconButton
                    onClick={handleClearSearch}
                    size="small"
                    sx={{
                      width: 20,
                      height: 20,
                      "&:hover": {
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    <CloseIcon
                      sx={{
                        width: 20,
                        height: 20,
                        color: alpha(theme.palette.text.disabled, 0.4),
                      }}
                    />
                  </IconButton>
                ) : (
                  <SearchIcon
                    sx={{
                      width: 20,
                      height: 20,
                      color: alpha(theme.palette.text.disabled, 0.4),
                    }}
                  />
                )}
              </InputAdornment>
            ),
          }}
        />

        {/* Clear Filters Button - Only visible when filters are active */}
        {hasActiveFilters && onClearFilters && (
          <Badge
            badgeContent={activeFiltersCount}
            color="error"
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            sx={{
              "& .MuiBadge-badge": {
                right: -20,
                top: "50%",
                // transform: 'translateY(-50%)',
              },
            }}
          >
            <Button
              variant="text"
              onClick={onClearFilters}
              sx={{
                color: theme.palette.error.main,
                textTransform: "none",
                minWidth: "auto",
                px: 2,
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
              startIcon={<ClearAllIcon />}
            >
              Clear Filters
            </Button>
          </Badge>
        )}
      </Box>

      {/* Right Side Actions */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          width: { xs: "100%", sm: "auto" },
          justifyContent: { xs: "flex-start", sm: "flex-end" },
        }}
      >
        {rightActions}
        <Button
          variant="contained"
          onClick={onCreateClick}
          sx={{
            textTransform: "none",
            whiteSpace: "nowrap",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          {createButtonText}
        </Button>
        {showMoreOptions && (
          <IconButton onClick={onMoreOptionsClick} size="small" sx={{ ml: 1 }}>
            <MoreVertIcon />
          </IconButton>
        )}
      </Box>
    </Box>
  );
};

export default TableHeaderWithFilters;











