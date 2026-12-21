import React from "react";

import { cx } from "./utils.js";
import "./Metric.css";

export function Metric({ children, className, ...props }) {
  return (
    <div className={cx("ellie-ui-metric", "stat", className)} data-token="card.metric" {...props}>
      {children}
    </div>
  );
}
