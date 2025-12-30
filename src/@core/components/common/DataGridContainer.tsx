import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";

export interface DataGridContainerProps {
  children: ReactNode;
  /**
   * Fixed height for the grid container.
   * Use this when you want pagination/footer to stay visible
   * and only the rows area to scroll.
   */
  height?: number | string;
  /** Optional max-height cap. Defaults to height when provided. */
  maxHeight?: number | string;
  /** Additional MUI sx overrides. */
  sx?: SxProps<Theme>;
}

export default function DataGridContainer({
  children,
  height = 660,
  maxHeight,
  sx,
}: DataGridContainerProps) {
  const resolvedMaxHeight = maxHeight ?? height;

  return (
    <Box
      sx={{
        height,
        maxHeight: resolvedMaxHeight,
        display: "flex",
        flexDirection: "column",
        ...(Array.isArray(sx) ? Object.assign({}, ...sx) : sx),
      }}
    >
      {children}
    </Box>
  );
}














