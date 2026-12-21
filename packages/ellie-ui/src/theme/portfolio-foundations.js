// Canonical Figma role names, from Ellie Petersen · Portfolio foundations (3:564).
export const portfolioColourRoles = Object.freeze({
  "background/page": "#e8ddd6",
  "surface/card": "#cdc1bb",
  "border/field": "#cdc1bb",
  "text/heading": "#3d312a",
  "text/body": "#786053",
  "text/on-action": "#e8ddd6",
  "text/field-label": "#7c7069",
  "text/placeholder": "#7c706999",
  "action/primary": "#3d312a",
  "control/gallery-surface": "#ffffffb2",
  "control/gallery-icon": "#353738",
  "surface/comparison-overlay": "#0000001a",
});
export const portfolioCSSName = role => "--portfolio-" + role.replaceAll("/", "-");
export const portfolioColourKeys = Object.keys(portfolioColourRoles).map(portfolioCSSName);
export function portfolioVariables(overrides = {}) {
  return Object.fromEntries(Object.entries({...portfolioColourRoles,...overrides}).map(([role,value])=>[portfolioCSSName(role),value]));
}
