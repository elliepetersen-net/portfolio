import React from "react";
import "./PaletteSwatch.css";

export function PaletteSwatch({ label, value, colour, selected, onClick }) {
  return (
    <button
      type="button"
      className="ellie-ui-swatch swatch"
      aria-label={label}
      title={label}
      data-setting="accent"
      data-value={value}
      style={{ "--swatch": colour }}
      aria-pressed={selected}
      onClick={onClick}
    />
  );
}
