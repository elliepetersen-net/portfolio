import React from "react";
import { typeProps } from "../theme/typography.js";
import { cx } from "./utils.js";
import "./Text.css";

export function Text({
  as: Tag = "p",
  className,
  muted = false,
  variant,
  style,
  children,
  ...props
}) {
  return (
    <Tag
      className={cx("ellie-ui-text", className, muted && "muted") || undefined}
      {...typeProps(variant, style)}
      {...props}
    >
      {children}
    </Tag>
  );
}
