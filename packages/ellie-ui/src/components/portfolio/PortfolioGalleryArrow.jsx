import React from "react";
import { cx } from "../utils.js";

export function PortfolioGalleryArrow({
  direction = "Previous",
  icon,
  onClick,
  className,
}) {
  return (
    <button
      type="button"
      className={cx("figma-gallery-arrow", className)}
      data-token="component.portfolio-gallery-arrow"
      data-figma-node={direction === "Next" ? "3:672" : "3:668"}
      aria-label={direction + " image"}
      onClick={onClick}
    >
      <span
        aria-hidden="true"
        className="portfolio-gallery-icon"
        style={{ maskImage: `url("${icon}")` }}
      />
    </button>
  );
}
