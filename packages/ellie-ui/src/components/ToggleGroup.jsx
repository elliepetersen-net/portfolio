import React from "react";

import { cx } from "./utils.js";
import "./ToggleGroup.css";

export function ToggleGroup({ name, options, value, onChange, className }) {
  return (
    <div className={cx("ellie-ui-toggle-group", "options", className)} role="group" aria-label={name}>
      {options.map(([id, label]) => (
        <button
          type="button"
          key={id}
          data-setting={name}
          data-value={String(id)}
          aria-pressed={String(value) === String(id)}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
