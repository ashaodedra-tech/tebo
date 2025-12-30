declare module "@mui/material/styles" {
  // Extend PaletteColor to support numbered shades (like grey palette)
  interface PaletteColor {
    50?: string;
    100?: string;
    200?: string;
    300?: string;
    400?: string;
    500?: string;
    600?: string;
    700?: string;
    800?: string;
    900?: string;
  }

  // interface PaletteColorOptions {
  //   50?: string;
  //   100?: string;
  //   200?: string;
  //   300?: string;
  //   400?: string;
  //   500?: string;
  //   600?: string;
  //   700?: string;
  //   800?: string;
  //   900?: string;
  // }

  interface Palette {
    customColors: {
      dark: string;
      main: string;
      light: string;
      bodyBg: string;
      trackBg: string;
      avatarBg: string;
      darkPaperBg: string;
      lightPaperBg: string;
      tableHeaderBg: string;
      tableEvenRowBg: string;
      ModalCancelButton: string;
      stepperActiveTextColor: string;
      greyDark: string;
      greyOpacity8: string;
      greyOpacity16: string;
      greyOpacity24: string;
      greyOpacity32: string;
      greyOpacity40: string;
      greyOpacity48: string;
      // Primary color shades (alternative access via customColors)
      // primary300?: string;
      // primary400?: string;
      // primary500?: string;
      // primary600?: string;
      // primary700?: string;
    };
  }
  interface PaletteOptions {
    customColors?: {
      dark?: string;
      main?: string;
      light?: string;
      bodyBg?: string;
      trackBg?: string;
      avatarBg?: string;
      darkPaperBg?: string;
      lightPaperBg?: string;
      tableHeaderBg?: string;
      tableEvenRowBg?: string;
      ModalCancelButton?: string;
      stepperActiveTextColor?: string;
      greyDark?: string;
      greyOpacity8?: string;
      greyOpacity16?: string;
      greyOpacity24?: string;
      greyOpacity32?: string;
      greyOpacity40?: string;
      greyOpacity48?: string;
      // Primary color shades (alternative access via customColors)
      // primary300?: string;
      // primary400?: string;
      // primary500?: string;
      // primary600?: string;
      // primary700?: string;
    };
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    tonal: true;
  }
}

declare module "@mui/material/ButtonGroup" {
  interface ButtonGroupPropsVariantOverrides {
    tonal: true;
  }
}

export {};
