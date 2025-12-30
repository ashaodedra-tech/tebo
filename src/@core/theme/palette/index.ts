// ** Type Imports
import { Palette } from "@mui/material";
import { Skin } from "src/@core/layouts/types";

const DefaultPalette = (mode: Palette["mode"], skin: Skin): Palette => {
  // ** Vars
  const whiteColor = "#FFF";
  const lightColor = "47, 43, 61";
  const darkColor = "208, 212, 241";
  const darkPaperBgColor = "#2F3349";
  const mainColor = mode === "light" ? lightColor : darkColor;

  const defaultBgColor = () => {
    if (skin === "bordered" && mode === "light") {
      return whiteColor;
    } else if (skin === "bordered" && mode === "dark") {
      return darkPaperBgColor;
    } else if (mode === "light") {
      return "#F8F7FA";
    } else return "#25293C";
  };

  return {
    customColors: {
      dark: `rgb(${darkColor})`,
      main: `rgb(${mainColor})`,
      light: `rgb(${lightColor})`,
      lightPaperBg: whiteColor,
      darkPaperBg: darkPaperBgColor,
      bodyBg: mode === "light" ? "#F8F7FA" : "#25293C", // Same as palette.background.default but doesn't consider bordered skin
      trackBg: mode === "light" ? "#F1F0F2" : "#363B54",
      avatarBg: mode === "light" ? "#DBDADE" : "#4A5072",
      tableHeaderBg: mode === "light" ? "#F6F6F7" : "#4A5072",
      tableEvenRowBg: mode === "light" ? "#A8AAAE" : "#4A5072",
      ModalCancelButton: mode === "light" ? "#4B4B4B" : "#FFFFFF", // Base hex color, opacity applied in component
      greyDark: "#4B4B4B",
      // Opacity variants of #4B465C (RGB: 75, 70, 92)

      greyOpacity8:
        mode === "light"
          ? "rgba(75, 70, 92, 0.08)"
          : "rgba(134, 146, 208, 0.08)",
      greyOpacity16:
        mode === "light"
          ? "rgba(75, 70, 92, 0.16)"
          : "rgba(134, 146, 208, 0.16)",
      greyOpacity24:
        mode === "light"
          ? "rgba(75, 70, 92, 0.24)"
          : "rgba(134, 146, 208, 0.24)",
      greyOpacity32:
        mode === "light"
          ? "rgba(75, 70, 92, 0.32)"
          : "rgba(134, 146, 208, 0.32)",
      greyOpacity40:
        mode === "light"
          ? "rgba(75, 70, 92, 0.40)"
          : "rgba(134, 146, 208, 0.40)",
      greyOpacity48:
        mode === "light"
          ? "rgba(75, 70, 92, 0.48)"
          : "rgba(134, 146, 208, 0.48)",

      primaryOpacity8: "rgba(8, 102, 255, 0.08)",

      // Primary color shades (alternative access method)
      // These mirror the primary[300] etc. for convenience
      // primary300: "#6BA3FF",
      // primary400: "#3A85FF",
      // primary500: "#0866FF",
      // primary600: "#075CE5",
      // primary700: "#0649CC",
    },
    mode: mode,
    common: {
      black: "#000",
      white: whiteColor,
    },
    primary: {
      // Standard Material-UI shades
      light: "#CEE0FF",
      main: "#0866FF",
      dark: "#075CE5",
      contrastText: whiteColor,
      // Numbered shades for consistent design system (like grey palette)
      // Lower numbers = lighter, higher numbers = darker

      300: "#6BA3FF", // Medium-light
    },
    secondary: {
      // light: "#B2B4B8",
      light: "#F6F6F7",
      // main: "rgba(75, 75, 75, 0.16)",
      main: "#A5A2AD",
      // dark: "#949699",
      dark: "#93909D",
      contrastText: whiteColor,
    },
    error: {
      light: "#ED6F70",
      main: "#EA5455",
      dark: "#CE4A4B",
      contrastText: whiteColor,
    },
    warning: {
      light: "#FFAB5A",
      main: "#FF9F43",
      dark: "#E08C3B",
      contrastText: whiteColor,
    },
    info: {
      light: "#1FD5EB",
      main: "#00CFE8",
      dark: "#00B6CC",
      contrastText: whiteColor,
    },
    success: {
      light: "#42CE80",
      main: "#28C76F",
      dark: "#23AF62",
      contrastText: whiteColor,
    },
    grey: {
      50: "#FAFAFA",
      100: mode === "light" ? "#F6F6F7" : "rgba(208, 212, 241, 0.12)",
      200: mode === "light" ? "#DBDADE" : `rgba(208, 212, 241, 0.16)`,
      300: mode === "light" ? "#C9C7CE" : "#B6BEE3",
      400: mode == "light" ? "#B7B5BE" : "#AAB3DE",
      500: mode == "light" ? "#A5A2AD" : "#8692D0",
      600: mode == "light" ? "#93909D" : "#7983BB",
      700: mode == "light" ? "#817E8D" : "#5E6692",
      800: mode == "light" ? "#5D596C" : "#4A5072",
      900: mode == "light" ? "#5D596C" : "#2F3349",
      A100: "#F5F5F5",
      A200: "#EEEEEE",
      A400: "#BDBDBD",
      A700: "#616161",
    },
    text: {
      // primary: `rgba(${mainColor}, 0.78)`,
      // secondary: `rgba(${mainColor}, 0.68)`,
      // disabled: `rgba(${mainColor}, 0.42)`,
      // stepperActiveTextColor: mode === "light" ? "#444050" : `${whiteColor}`,
      primary: mode === "light" ? "#444050" : "#CFD3EC",
      secondary: mode === "light" ? "#6D6B77" : "#B6BEE3",
      disabled: mode === "light" ? "#4B465C" : "#7983BB",
      muted: mode === "light" ? "#A5A2AD" : "#7983BB",
      placeholder: mode === "light" ? "#B4B3B9" : "#5E6692",
    },
    divider: mode === "light" ? "#DBDADE" : "rgba(208, 212, 241, 0.16)",
    background: {
      paper: mode === "light" ? whiteColor : darkPaperBgColor,
      default: defaultBgColor(),
    },
    action: {
      active: `rgba(${mainColor}, 0.54)`,
      hover: `rgba(${mainColor}, 0.04)`,
      selected: `rgba(${mainColor}, 0.06)`,
      selectedOpacity: 0.06,
      disabled: `rgba(${mainColor}, 0.26)`,
      disabledBackground: `rgba(${mainColor}, 0.12)`,
      focus: `rgba(${mainColor}, 0.12)`,
    },
  } as unknown as Palette;
};

export default DefaultPalette;
