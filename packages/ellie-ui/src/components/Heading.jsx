import React from "react";
import { typeProps } from "../theme/typography.js";

import { cx } from "./utils.js";
import "./Heading.css";

export function Heading({ as: Tag = "h2", children, className, variant, style, ...props }) {
  return (
    <Tag
      data-token={
        Tag === "h1" ? "typography.heading.hero" : "typography.heading.section"
      }
      className={cx("ellie-ui-heading", className)}
      {...typeProps(variant, style)}
      {...props}
    >
      {children}
    </Tag>
  );
}
