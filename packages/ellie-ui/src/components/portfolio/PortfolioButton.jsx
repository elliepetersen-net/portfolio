import React from "react";
import { cx } from "../utils.js";

export function PortfolioButton({
  children,
  className,
  href,
  type = "button",
  as,
  ...props
}) {
  const Tag = as || (href ? "a" : "button");
  return (
    <Tag
      {...(href ? { href } : { type })}
      className={cx("figma-button", className)}
      data-token="button.primary"
      data-figma-node="3:646"
      {...props}
    >
      {children}
    </Tag>
  );
}
