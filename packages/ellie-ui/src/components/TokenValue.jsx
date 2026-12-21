import React from "react";
import { useTheme } from "../theme/ThemeProvider.jsx";

export function TokenValue({ name, ...props }) {
  const { tokens } = useTheme();
  return (
    <span className="ellie-ui-token-value" data-current={name} {...props}>
      {tokens[name]}
    </span>
  );
}
