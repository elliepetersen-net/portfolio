import React from "react";
import { cx } from "./utils.js";
import "./Text.css";

export function Text({
  as: Tag = "p",
  className,
  muted = false,
  children,
  ...props
}) {
  return (
    <Tag
      className={cx("ellie-ui-text", className, muted && "muted") || undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
