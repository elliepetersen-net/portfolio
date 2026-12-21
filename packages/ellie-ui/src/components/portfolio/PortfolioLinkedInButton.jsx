import React from "react";
import { PortfolioButton } from "./PortfolioButton.jsx";
import { cx } from "../utils.js";

export function PortfolioLinkedInButton({ icon, href, className }) {
  return (
    <PortfolioButton
      href={href}
      className={cx("figma-linkedin", className)}
      aria-label="LinkedIn"
      data-figma-node="3:650"
    >
      <span
        aria-hidden="true"
        className="portfolio-linked-icon"
        style={{ maskImage: `url("${icon}")` }}
      />
    </PortfolioButton>
  );
}
