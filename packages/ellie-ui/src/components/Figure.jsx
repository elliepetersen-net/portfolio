import React from "react";
import { cx } from "./utils.js";
import "./Figure.css";

export function Figure({ children, className, ...props }) {
  return (
    <figure className={cx("ellie-ui-figure", className)} data-token="media.figure" {...props}>
      {children}
    </figure>
  );
}
