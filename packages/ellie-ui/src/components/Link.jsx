import React from "react";
import { cx } from "./utils.js";
import "./Link.css";

export function Link({ as: Tag = "a", className, children, ...props }) {
  return (
    <Tag className={cx("ellie-ui-link", "link-label", className)} {...props}>
      {children}
    </Tag>
  );
}
