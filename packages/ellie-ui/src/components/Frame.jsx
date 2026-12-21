import React from "react";
import { cx } from "./utils.js";

export function Frame({
  as: Tag = "div",
  name = "section",
  className,
  children,
  ...props
}) {
  return (
    <Tag data-token={`frame.${name}`} className={cx("ellie-ui-frame", className)} {...props}>
      {children}
    </Tag>
  );
}
