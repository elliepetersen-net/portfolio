import React from "react";
import { cx } from "./utils.js";
import "./SelectField.css";

export function SelectField({ id, label, options, value, onChange, className }) {
  return (
    <>
      <label className="ellie-ui-select-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className={cx("ellie-ui-select", className)}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>
    </>
  );
}
