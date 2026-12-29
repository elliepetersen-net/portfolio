import React, { useLayoutEffect, useRef } from "react";
import { typeProps } from "../../theme/typography.js";
import { cx } from "../utils.js";

export function PortfolioSegmentedControl({
  options,
  value,
  onChange,
  className,
  label = "Compare designs",
}) {
  const control = useRef(null);
  const thumb = useRef(null);
  const previous = useRef(value);

  // Pin the thumb to the selected option. Its left and right edges are set
  // separately so CSS can move the leading edge faster than the trailing one.
  function place(direction) {
    const button = control.current?.querySelector('[aria-pressed="true"]');
    if (!button) return;
    const box = control.current.getBoundingClientRect();
    const target = button.getBoundingClientRect();
    Object.assign(thumb.current.style, {
      left: target.left - box.left + "px",
      right: box.right - target.right + "px",
      top: target.top - box.top + "px",
      height: target.height + "px",
    });
    thumb.current.dataset.direction = direction;
    control.current.dataset.ready = "";
  }

  useLayoutEffect(() => {
    if (value === previous.current) return;
    place(value > previous.current ? "forward" : "back");
    previous.current = value;
  }, [value]);

  // Follow size changes (fonts, text scale, wrapping) without animating.
  useLayoutEffect(() => {
    place("none");
    if (typeof ResizeObserver !== "function") return;
    const observer = new ResizeObserver(() => place("none"));
    observer.observe(control.current);
    for (const button of control.current.querySelectorAll("button"))
      observer.observe(button);
    return () => observer.disconnect();
  }, [options.length]);

  return (
    <div
      ref={control}
      className={cx("portfolio-segmented", className)}
      data-token="component.portfolio-segmented"
      data-figma-node="5:626"
      role="group"
      aria-label={label}
    >
      <span
        ref={thumb}
        className="portfolio-segmented-thumb"
        aria-hidden="true"
      />
      {options.map((option, index) => (
        <button
          type="button"
          {...typeProps("label")}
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
