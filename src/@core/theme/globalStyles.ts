// ** MUI Imports
import { Theme } from "@mui/material/styles";

const GlobalStyles = (theme: Theme) => {
  return {
    ".demo-space-x > *": {
      marginTop: "1rem !important",
      marginRight: "1rem !important",
      'body[dir="rtl"] &': {
        marginRight: "0 !important",
        marginLeft: "1rem !important",
      },
    },
    ".demo-space-y > *:not(:last-of-type)": {
      marginBottom: "1rem",
    },
    ".MuiGrid-container.match-height .MuiCard-root": {
      height: "100%",
    },
    ".ps__rail-y": {
      zIndex: 1,
      right: "0 !important",
      left: "auto !important",
      "&:hover, &:focus, &.ps--clicking": {
        backgroundColor:
          theme.palette.mode === "light"
            ? "#F1F0F5 !important"
            : "#393D55 !important",
      },
      "& .ps__thumb-y": {
        right: "3px !important",
        left: "auto !important",
        backgroundColor:
          theme.palette.mode === "light"
            ? "rgba(93, 89, 108, 0.2) !important"
            : "rgba(207, 211, 236, 0.3) !important",
      },
      ".layout-vertical-nav &": {
        "& .ps__thumb-y": {
          width: 4,
        },
        "&:hover, &:focus, &.ps--clicking": {
          backgroundColor: "transparent !important",
          "& .ps__thumb-y": {
            width: 6,
          },
        },
      },
    },

    "#nprogress": {
      pointerEvents: "none",
      "& .bar": {
        left: 0,
        top: 0,
        height: 3,
        width: "100%",
        zIndex: 2000,
        position: "fixed",
        backgroundColor: theme.palette.primary.main,
      },
    },
    // Global icon stroke width override - applies to all iconify icons and SVG paths
    // This sets default stroke width to 1.5 for all icons (Tabler icons default to 2)
    'svg[data-icon] path, svg.iconify path, svg[class*="iconify"] path, svg[data-iconify] path':
      {
        strokeWidth: "1.5 !important",
      },
    // Override default stroke width of 2 for all SVG paths that have stroke-width="2"
    // 'svg path[stroke-width="2"]': {
    //   strokeWidth: '1.5 !important'
    // },
    // Additional rule for iconify inline SVG elements
    "svg[data-iconify]": {
      "& path": {
        strokeWidth: "1.5 !important",
      },
    },
    // Custom scrollbar styling for modern, minimal design
    // Webkit browsers (Chrome, Safari, Edge)
    "*::-webkit-scrollbar": {
      width: "8px",
      height: "8px",
    },
    "*::-webkit-scrollbar-track": {
      background: "transparent",
    },
    "*::-webkit-scrollbar-thumb": {
      backgroundColor:
        theme.palette.mode === "light"
          ? "rgba(0, 0, 0, 0.2)"
          : "rgba(255, 255, 255, 0.2)",
      borderRadius: "10px",
      border: "2px solid transparent",
      backgroundClip: "padding-box",
      transition: "background-color 0.2s ease",
    },
    "*::-webkit-scrollbar-thumb:hover": {
      backgroundColor:
        theme.palette.mode === "light"
          ? "rgba(0, 0, 0, 0.35)"
          : "rgba(255, 255, 255, 0.35)",
    },
    // Layout-specific scrollbar styling for main content area
    ".layout-content-wrapper, .layout-page-content": {
      "&::-webkit-scrollbar": {
        width: "6px",
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor:
          theme.palette.mode === "light"
            ? "rgba(0, 0, 0, 0.15)"
            : "rgba(255, 255, 255, 0.15)",
        borderRadius: "10px",
        border: "none",
      },
      "&::-webkit-scrollbar-thumb:hover": {
        backgroundColor:
          theme.palette.mode === "light"
            ? "rgba(0, 0, 0, 0.3)"
            : "rgba(255, 255, 255, 0.3)",
      },
    },
    // Firefox scrollbar styling
    "*": {
      scrollbarWidth: "thin",
      scrollbarColor:
        theme.palette.mode === "light"
          ? "rgba(0, 0, 0, 0.2) transparent"
          : "rgba(255, 255, 255, 0.2) transparent",
    },
    // '.layout-content-wrapper, .layout-page-content': {
    //   scrollbarWidth: 'thin',
    //   scrollbarColor: theme.palette.mode === 'light'
    //     ? 'rgba(0, 0, 0, 0.15) transparent'
    //     : 'rgba(255, 255, 255, 0.15) transparent'
    // }
  };
};

export default GlobalStyles;
