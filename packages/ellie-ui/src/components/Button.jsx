import React from "react";
import { cx } from "./utils.js";
import "./Button.css";

export function Button({
  as,
  href,
  variant = "secondary",
  className,
  children,
  type = "button",
  ...props
}) {
  const Tag = as || (href ? "a" : "button");
  const attributes = Tag === "button" ? { type } : href ? { href } : {};
  return (
    <Tag
      {...attributes}
      className={cx("ellie-ui-button", "btn", variant === "primary" && "primary", className)}
      data-token={`button.${variant}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
