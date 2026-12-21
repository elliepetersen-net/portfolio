import React from "react";
import { cx } from "./utils.js";
import "./Image.css";

export function Image({ alt = "", loading = "lazy", className, ...props }) {
  return <img alt={alt} loading={loading} className={cx("ellie-ui-image", className)} {...props} />;
}
