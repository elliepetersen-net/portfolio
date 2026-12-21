import React from "react";

import { cx } from "./utils.js";
import "./Steps.css";

export function Steps({ children, className, ...props }) {
  return (
    <div className={cx("ellie-ui-steps", "steps", className)} data-token="group.process" {...props}>
      {children}
    </div>
  );
}
