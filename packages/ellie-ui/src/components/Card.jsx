import React from "react";
import { cx } from "./utils.js";
import "./Card.css";

export function Card({
  as: Tag = "div",
  variant = "content",
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cx(
        "ellie-ui-card",
        variant === "foundation" ? "system-module" : "mini",
        className,
      )}
      data-token={`card.${variant}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
