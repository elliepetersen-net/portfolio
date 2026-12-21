import React from "react";

import { cx } from "./utils.js";
import "./Heading.css";

export function Heading({ as: Tag = "h2", children, className, ...props }) {
  return (
    <Tag
      data-token={
        Tag === "h1" ? "typography.heading.hero" : "typography.heading.section"
      }
      className={cx("ellie-ui-heading", className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
