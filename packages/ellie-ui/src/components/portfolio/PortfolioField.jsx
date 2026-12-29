import React from "react";
import { typeProps } from "../../theme/typography.js";

export function PortfolioField({
  id,
  name = id,
  label,
  placeholder,
  multiline = false,
  style,
  ...props
}) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <div
      className="figma-field"
      data-token={
        multiline ? "component.portfolio-textarea" : "component.portfolio-field"
      }
      data-figma-node={multiline ? "3:662" : "3:657"}
    >
      <label htmlFor={id} {...typeProps("body-md")}>{label}</label>
      <Tag
        id={id}
        name={name}
        placeholder={placeholder}
        {...typeProps("body-md", style)}
        {...props}
      />
    </div>
  );
}
