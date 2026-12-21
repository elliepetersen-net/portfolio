import React from "react";
import { cx } from "./utils.js";
import "./Field.css";

export function Field({ id, label, as: Tag = "input", className, ...props }) {
  return (
    <>
      <label className="ellie-ui-field-label" htmlFor={id}>
        {label}
      </label>
      <Tag
        className={cx("ellie-ui-field-control", className)}
        id={id}
        name={id}
        {...props}
      />
    </>
  );
}
