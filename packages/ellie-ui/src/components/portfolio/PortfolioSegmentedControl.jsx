import React from "react";
import { cx } from "../utils.js";

export function PortfolioSegmentedControl({
  options,
  value,
  onChange,
  className,
  label = "Compare designs",
}) {
  return (
    <div
      className={cx("portfolio-segmented", className)}
      data-token="component.portfolio-segmented"
      data-figma-node="5:626"
      role="group"
      aria-label={label}
    >
      {options.map((option, index) => (
        <button
          type="button"
          key={index}
          aria-pressed={value === index}
          onClick={() => onChange(index)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
