import React from "react";

export function PortfolioField({
  id,
  name = id,
  label,
  placeholder,
  multiline = false,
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
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={name} placeholder={placeholder} {...props} />
    </div>
  );
}
