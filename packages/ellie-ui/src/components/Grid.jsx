import React from "react";
import { cx } from "./utils.js";
import "./Grid.css";

export function Grid({
  as: Tag = "div",
  variant = "cards",
  columns = 3,
  className,
  children,
  ...props
}) {
  const presets = {
    cards: `grid${columns}`,
    metrics: "stats",
    foundations: "system-grid",
    swatches: "swatch-grid",
    photography: "photo-grid",
    projects: "projects",
  };
  return (
    <Tag
      className={cx("ellie-ui-grid", presets[variant], className)}
      data-token={`layout.${variant}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
