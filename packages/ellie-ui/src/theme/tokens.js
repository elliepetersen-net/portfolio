import {
    portfolioColourRoles,
    portfolioCSSName,
    portfolioColourKeys,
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
    radius: "6",
    density: "comfortable",
    inspect: false,
    font: "editorial",
    scale: "100",
    width: "standard",
    shadow: "off",
    motion: "system",
    view: "design",
    grid: false,
    measure: true,
    panel: "properties",
    intensity: "balanced",
    layout: "editorial",
    images: "immersive",
    sections: "bands",
    borders: "subtle",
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

export function resolveTokens(settings = {}) {
    const s = { ...defaults, ...settings };
    const p = palettes[s.accent] || palettes.blue,
        dark = s.mode !== "light",
        hc = s.mode === "contrast";
    const font = {
        editorial: ['"Clash Display", Arial, sans-serif', "Georgia, serif"],
        sans: ["Arial, Helvetica, sans-serif", "Arial, Helvetica, sans-serif"],
        serif: ["Georgia, serif", "Georgia, serif"],
        mono: [
            "ui-monospace, Consolas, monospace",
            "ui-monospace, Consolas, monospace",
        ],
    }[s.font] || ['"Clash Display", Arial, sans-serif', "Georgia, serif"];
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
            ({ compact: 12, comfortable: 24, spacious: 36 }[s.density] || 24) +
            "px",
        "--space":
            ({ compact: 20, comfortable: 32, spacious: 48 }[s.density] || 32) +
            "px",
        "--scale": String((Number(s.scale) || 100) / 100),
        "--canvas-width":
            ({ narrow: 800, standard: 1160, wide: 1440 }[s.width] || 1160) +
            "px",
        "--shadow": s.shadow === "on" ? "0 8px 24px #00000020" : "none",
        "--display": font[0],
        "--body": font[0],
        "--serif": font[1],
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
        "--presentation-paper": dark ? vars["--paper"] : "#f5ebe3",
        "--presentation-ink": dark ? vars["--ink"] : "#3d312a",
        "--presentation-muted": dark ? vars["--muted"] : "#6a5145",
        "--presentation-line": dark ? vars["--line"] : "#c5b4a8",
        "--brand-surface": brandSurface,
        "--brand-text": brandText,
        "--brand-heading-accent": hc
            ? "#ffde59"
            : intensity === "bold"
              ? "#ffffff"
              : intensity === "minimal"
                ? vars["--accent"]
                : dark
                  ? p[1]
                  : s.accent === "peach"
                    ? p[3]
                    : p[0],
        "--subtle-surface":
            intensity === "minimal"
                ? vars["--paper"]
                : hc
                  ? "#282500"
                  : dark
                    ? p[3]
                    : p[2],
        "--inverse-surface": hc
            ? "#000000"
            : intensity === "minimal"
              ? vars["--ink"]
              : p[3],
        "--inverse-text": intensity === "minimal" ? vars["--paper"] : "#ffffff",
        "--inverse-accent": intensity === "minimal" ? vars["--paper"] : p[1],
        "--brand-action": intensity === "bold" ? "#ffffff" : vars["--accent"],
        "--brand-on-action": intensity === "bold" ? p[0] : vars["--on-accent"],
        "--project-border":
            s.borders === "none"
                ? "0px"
                : s.borders === "strong"
                  ? "2px"
                  : "1px",
        "--gallery-gap":
            ({ compact: 24, comfortable: 45, spacious: 70 }[s.density] || 45) +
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
    // Retain legacy reference aliases for existing case-study markup.
    for (const [alias, role] of Object.entries({
        page: "background/page",
        card: "surface/card",
        heading: "text/heading",
        body: "text/body",
        action: "action/primary",
        "action-text": "text/on-action",
        border: "border/field",
    }))
        vars["--reference-" + alias] = portfolio[portfolioCSSName(role)];
    return vars;
}
export const liveKeys = [
    "--accent",
    "--on-accent",
    ...portfolioColourKeys,
    "--presentation-paper",
    "--presentation-ink",
    "--brand-surface",
    "--subtle-surface",
    "--inverse-surface",
    "--radius",
    "--gap",
    "--space",
    "--scale",
    "--display",
];
export function serializeCSS(tokens, keys = liveKeys) {
    return (
        ":root {\n" +
        keys.map((k) => "  " + k + ": " + tokens[k] + ";").join("\n") +
        "\n}"
    );
}
