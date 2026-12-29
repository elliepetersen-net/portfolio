import { strongWeight } from "./typography.js";
import {
    portfolioCSSName,
    portfolioVariables,
} from "./portfolio-foundations.js";
export const palettes = {
    signature: ["#594136", "#e7bfa8", "#e8dcd4", "#3d312a"],
    sage: ["#08774c", "#6de3a5", "#d7f4e4", "#133c2c"],
    lavender: ["#713bd4", "#c5a6ff", "#ece1ff", "#36235a"],
    blue: ["#1459d4", "#92bfff", "#dce9ff", "#183666"],
    peach: ["#b94330", "#ffb29c", "#ffe2d9", "#552b24"],
    teal: ["#007681", "#75e0ea", "#d5f4f4", "#163d40"],
    rose: ["#b31c68", "#ffa2d1", "#fce0ef", "#52263f"],
};
export const defaults = {
    mode: "light",
    accent: "signature",
    radius: "8",
    density: "comfortable",
    inspect: false,
    font: "editorial",
    scale: "100",
    width: "standard",
    shadow: "off",
    motion: "system",
    view: "presentation",
    grid: false,
    measure: true,
    panel: "properties",
    intensity: "balanced",
    sections: "bands",
};
export function colourRatio(f, b) {
    const calc = (h) => {
        const rgb = h
            .match(/[0-9a-f]{2}/gi)
            .map((x) => parseInt(x, 16) / 255)
            .map((v) =>
                v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
            );
        return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    };
    const a = calc(f),
        c = calc(b);
    return (
        ((Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05)).toFixed(2) + ":1"
    );
}

function mix(a, b, weight) {
    const channel = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
    return (
        "#" +
        [0, 1, 2]
            .map((i) =>
                Math.round(
                    channel(a, i) * weight + channel(b, i) * (1 - weight),
                )
                    .toString(16)
                    .padStart(2, "0"),
            )
            .join("")
    );
}

// Tint the action by up to 20%, stopping while its label still meets AA.
export function hoverColour(action, text) {
    for (let percent = 80; percent < 100; percent += 2) {
        const colour = mix(action, text, percent / 100);
        if (parseFloat(colourRatio(text, colour)) >= 4.5) return colour;
    }
    return action;
}

export function resolveTokens(settings = {}) {
    const s = { ...defaults, ...settings };
    const p = palettes[s.accent] || palettes.blue,
        dark = s.mode !== "light",
        hc = s.mode === "contrast";
    const fonts = {
        editorial: '"Clash Display", Arial, sans-serif',
        sans: "Arial, Helvetica, sans-serif",
        serif: "Georgia, serif",
        mono: "ui-monospace, Consolas, monospace",
    };
    const font = fonts[s.font] || fonts.editorial;
    const vars = {
        "--surface": hc ? "#000000" : dark ? "#18191d" : "#e9eaee",
        "--paper": hc ? "#000000" : dark ? "#24252a" : "#ffffff",
        "--ink": hc ? "#ffffff" : dark ? "#f3f4f6" : "#17191f",
        "--muted": hc ? "#ffffff" : dark ? "#c3c6ce" : "#535764",
        "--line": hc ? "#ffffff" : dark ? "#555862" : "#d7d9e0",
        "--accent": hc ? "#ffde59" : dark ? p[1] : p[0],
        "--on-accent": dark ? "#15161b" : "#ffffff",
        "--tint": hc ? "#282500" : dark ? p[3] : p[2],
        "--chrome": hc ? "#000000" : dark ? "#202126" : "#fafbfc",
        "--chrome-text": hc ? "#ffffff" : dark ? "#f3f4f6" : "#20212a",
        "--chrome-muted": hc ? "#ffffff" : dark ? "#c3c6ce" : "#5f6370",
        "--chrome-line": hc ? "#ffffff" : dark ? "#41434b" : "#dfe1e7",
        "--radius": s.radius + "px",
        "--gap":
            ({ compact: 16, comfortable: 24, spacious: 40 }[s.density] || 24) +
            "px",
        "--space":
            ({ compact: 24, comfortable: 32, spacious: 48 }[s.density] || 32) +
            "px",
        "--weight-strong": String(strongWeight),
        "--scale": String((Number(s.scale) || 100) / 100),
        "--canvas-width":
            ({ narrow: 800, standard: 1160, wide: 1440 }[s.width] || 1160) +
            "px",
        "--shadow": s.shadow === "on" ? "0 8px 24px #00000020" : "none",
        "--display": font,
        "--body": font,
    };
    const intensity = ["minimal", "balanced", "bold"].includes(s.intensity)
        ? s.intensity
        : "balanced";
    const brandSurface = hc
        ? "#282500"
        : intensity === "minimal"
          ? vars["--paper"]
          : intensity === "bold"
            ? p[0]
            : dark
              ? p[3]
              : p[2];
    const brandText = hc
        ? "#ffffff"
        : intensity === "bold"
          ? "#ffffff"
          : intensity === "minimal"
            ? vars["--ink"]
            : dark
              ? "#f3f4f6"
              : p[3];
    Object.assign(vars, {
        "--gallery-gap":
            ({ compact: 24, comfortable: 48, spacious: 72 }[s.density] || 48) +
            "px",
    });

    const exact = s.accent === "signature" && !dark && intensity === "balanced";
    const portfolio = exact
        ? portfolioVariables()
        : portfolioVariables({
              "background/page": brandSurface,
              "surface/card": dark
                  ? hc
                      ? "#000000"
                      : p[3]
                  : intensity === "minimal"
                    ? vars["--paper"]
                    : intensity === "bold"
                      ? p[3]
                      : "color-mix(in srgb, " + p[0] + " 18%, " + p[2] + ")",
              "border/field": vars["--line"],
              "text/heading": brandText,
              "text/body": brandText,
              "text/on-action":
                  intensity === "bold" ? p[3] : vars["--on-accent"],
              "text/field-label": brandText,
              "text/placeholder": brandText,
              "action/primary": intensity === "bold" ? p[1] : vars["--accent"],
              "control/gallery-surface": dark ? vars["--paper"] : "#ffffffb2",
              "control/gallery-icon": dark ? vars["--ink"] : "#353738",
              "surface/comparison-overlay": dark ? "#ffffff26" : "#0000001a",
          });
    Object.assign(vars, portfolio);
    const action = portfolio[portfolioCSSName("action/primary")];
    const onAction = portfolio[portfolioCSSName("text/on-action")];
    Object.assign(vars, {
        "--motion-duration-fast": "200ms",
        "--motion-duration-slow": "320ms",
        "--motion-easing-standard": "cubic-bezier(.22,.61,.36,1)",
        "--action-primary-hover": hoverColour(action, onAction),
        "--text-on-action-hover": onAction,
    });
    return vars;
}
// Everything the shared action, surfaces and type need, in display order.
export const liveGroups = [
    [
        "Colour",
        [
            "background/page",
            "surface/card",
            "text/heading",
            "text/body",
            "action/primary",
            "text/on-action",
        ].map(portfolioCSSName),
    ],
    [
        "Interaction",
        [
            "--action-primary-hover",
            "--text-on-action-hover",
            "--motion-duration-fast",
            "--motion-easing-standard",
        ],
    ],
    ["Space & shape", ["--radius", "--gap", "--space", "--scale"]],
    ["Typography", ["--display"]],
];
const liveKeys = liveGroups.flatMap(([, keys]) => keys);
export function serializeCSS(tokens, keys = liveKeys) {
    return (
        ":root {\n" +
        keys.map((k) => "  " + k + ": " + tokens[k] + ";").join("\n") +
        "\n}"
    );
}
