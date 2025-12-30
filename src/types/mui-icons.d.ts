declare module "@mui/icons-material/*" {
  import * as React from "react";
  import { SvgIconProps } from "@mui/material/SvgIcon";

  /**
   * Minimal declaration to help TypeScript resolve individual icon modules
   * when using bundler-style module resolution.
   */
  const IconComponent: React.ComponentType<SvgIconProps>;
  export default IconComponent;
}

