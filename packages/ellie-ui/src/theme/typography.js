// Every text style in the portfolio. Change a value, save, and the page updates.
//
// size        px at 100% text scale
// weight      400, 500, 600 or 700 (the Clash Display files in the project)
// lineHeight  multiple of size, rounded to the nearest 4px to stay on the grid
//
// Large styles also shrink with the page:
// min         smallest size in px
// fullAt      container width in px at which the text reaches its full size
export const typography = {
    display: {
        size: 72,
        min: 36,
        fullAt: 1696,
        weight: 600,
        lineHeight: 1.05,
    },
    "heading-1": {
        size: 48,
        min: 32,
        fullAt: 1200,
        weight: 600,
        lineHeight: 1.15,
    },
    "heading-2": { size: 28, weight: 600, lineHeight: 1.3 },
    "heading-3": { size: 22, weight: 600, lineHeight: 1.25 },
    "body-lg": {
        size: 20,
        min: 18,
        fullAt: 1112,
        weight: 400,
        lineHeight: 1.4,
    },
    "body-md": { size: 16, weight: 400, lineHeight: 1.5 },
    "body-sm": { size: 14, weight: 400, lineHeight: 1.4 },
    caption: { size: 12, weight: 400, lineHeight: 1.3 },
    label: { size: 14, weight: 500, lineHeight: 1.4 },
};

// Bold words inside a paragraph, such as "Data Interpretation:".
export const strongWeight = 600;

export const lineHeightPx = ({ size, lineHeight }) =>
    Math.max(4, Math.round((size * lineHeight) / 4) * 4);

export function typeProps(variant, style) {
    if (!Object.prototype.hasOwnProperty.call(typography, variant))
        return { style };
    const token = typography[variant];
    const { size, min, fullAt, weight } = token;
    const base = fullAt
        ? `clamp(${Math.min(min, size) / 16}rem, ${+((size / fullAt) * 100).toFixed(3)}cqw, ${size / 16}rem)`
        : `${size / 16}rem`;
    return {
        "data-variant": variant,
        style: {
            fontFamily: "var(--figma-font, var(--body, inherit))",
            fontSize: `calc(${base} * var(--scale, 1))`,
            fontWeight: weight,
            lineHeight: lineHeightPx(token) / size,
            ...style,
        },
    };
}
