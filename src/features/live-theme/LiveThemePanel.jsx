import React, { useEffect, useRef, useState } from "react";
import {
    Frame,
    Heading,
    PaletteSwatch,
    PortfolioButton,
    PortfolioLinkedInButton,
    PortfolioSegmentedControl,
    palettes,
    serializeCSS,
    useTheme,
} from "@ellie/ui";
import { useStudio } from "../../layouts/StudioContext.jsx";
import { RouterLink } from "../../components/RouterLink.jsx";

const figures = {
    file: "c1730a723ac933b9",
    dot: "dbcee686e75404ea",
    copy: "f1ed6e15d15da929",
    divider: "7548ea3ac9e84f34",
    live: "52856f4a148e469d",
    ok: "7f831a2691304bae",
};
function Glyph({ name }) {
    return (
        <span
            aria-hidden="true"
            className={"token-glyph glyph-" + name}
            style={{
                maskImage: "url(/assets/figma/" + figures[name] + ".svg)",
            }}
        />
    );
}

// The preview and clipboard share the same ordered declarations.
const groups = [
    [
        "The foundation",
        ["--accent", "--on-accent", "--paper", "--surface", "--ink", "--muted"],
    ],
    ["Space & shape", ["--radius", "--gap", "--space", "--scale"]],
    ["A little personality", ["--display", "--body"]],
];
function stylesheet(tokens) {
    const rows = [{ text: ":root {" }];
    groups.forEach(([title, keys], i) => {
        if (i) rows.push({ text: "" });
        rows.push({ text: "  /* " + title + " */", comment: true });
        const declarations = serializeCSS(tokens, keys)
            .split("\n")
            .slice(1, -1);
        keys.forEach((key, index) =>
            rows.push({ key, value: tokens[key], text: declarations[index] }),
        );
    });
    rows.push({ text: "}" });
    return rows;
}

function ThemeEditor({ tokens, active }) {
    const [status, setStatus] = useState("");
    const [comparison, setComparison] = useState(0);
    const code = useRef(null);
    const rows = stylesheet(tokens);
    const css = rows.map((row) => row.text).join("\n");
    useEffect(() => {
        setStatus("");
    }, [css]);
    useEffect(() => {
        if (!status) return;
        const timer = setTimeout(() => setStatus(""), 3500);
        return () => clearTimeout(timer);
    }, [status]);
    async function copy() {
        try {
            await navigator.clipboard.writeText(css);
            setStatus("CSS copied to clipboard");
        } catch {
            const range = document.createRange();
            range.selectNodeContents(code.current);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            setStatus("Code selected. Press Ctrl+C or ⌘C to copy.");
        }
    }
    return (
        <div
            className="token-editor"
            data-token="component.live-theme"
            data-figma-node="73:3904"
        >
            <div className="token-window">
                <span className="glyph-controls" aria-hidden="true" />
                <span>design-system / theme</span>
                <span aria-hidden="true">⌘</span>
            </div>
            <div className="token-toolbar">
                <div className="token-tab">
                    <Glyph name="file" />
                    live-theme.css
                    <Glyph name="dot" />
                </div>
                <PortfolioButton id="copy-live-css" onClick={copy}>
                    <Glyph name="copy" />
                    {status.startsWith("CSS copied") ? "Copied" : "Copy CSS"}
                </PortfolioButton>
            </div>
            <div className="token-source">
                <div className="token-path" aria-hidden="true">
                    theme <Glyph name="divider" /> live-theme.css{" "}
                    <Glyph name="divider" /> <span>:root</span>
                </div>
                <pre aria-label="Current CSS custom properties">
                    <code ref={code} id="live-theme-code">
                        {rows.map(({ text, key, value, comment }, i) => (
                            <span
                                className="token-line"
                                key={key || i}
                                data-line={i + 1}
                                data-active={key === active || undefined}
                            >
                                {key ? (
                                    <>
                                        {"  " + key + ": "}
                                        {key === "--accent" && (
                                            <i aria-hidden="true" />
                                        )}
                                        <b>{value}</b>;
                                    </>
                                ) : comment ? (
                                    <em>{text}</em>
                                ) : i === 0 ? (
                                    <>
                                        <strong>:root</strong>
                                        {" {"}
                                    </>
                                ) : (
                                    text
                                )}
                                {i < rows.length - 1 ? "\n" : ""}
                            </span>
                        ))}
                    </code>
                </pre>
            </div>
            <div className="token-status">
                <span role="status">
                    <Glyph name="live" />
                    {status || "All changes are live"}
                </span>
                <span aria-hidden="true">
                    UTF-8 / CSS <Glyph name="ok" />
                </span>
            </div>
            <div className="token-demo">
                <h3>Component preview</h3>
                <div className="token-examples">
                    <div className="token-actions">
                        <PortfolioButton as={RouterLink} href="/dashboard/">
                            View project
                        </PortfolioButton>
                        <PortfolioLinkedInButton
                            href="https://www.linkedin.com/in/petersenellie/"
                            icon="/assets/figma/52270475a2b467f1.svg"
                        />
                    </div>
                    <PortfolioSegmentedControl
                        options={["Lounge", "Dashboard"]}
                        value={comparison}
                        onChange={setComparison}
                        label="Preview segmented control"
                    />
                </div>
            </div>
        </div>
    );
}

const accents = ["signature", "rose", "blue", "peach"];
const names = {
    signature: "Warm earth",
    rose: "Berry",
    blue: "Cobalt",
    peach: "Coral",
    sage: "Forest",
    lavender: "Violet",
    teal: "Teal",
};
const maxRadius = 40;

export function LiveThemePanel() {
    const { tokens, settings, update } = useTheme();
    const { openTokenLab } = useStudio();
    const [active, setActive] = useState("--accent");
    const options = accents.includes(settings.accent)
        ? accents
        : [settings.accent, ...accents.slice(1)];
    const radius = Math.max(0, Math.min(maxRadius, Number(settings.radius)));
    return (
        <Frame
            className="live-system portfolio-component-scope"
            data-font={settings.font}
            id="live-system"
            name="live-system"
            data-figma-node="73:3877"
        >
            <div className="token-main">
                <div className="token-intro">
                    <Heading>
                        Designed as <br />a system. <br />
                        Built as a <br />
                        product.
                    </Heading>
                    <p>
                        Colour, shape, spacing and typography. <br />
                        One connected system, not a collection <br />
                        of beautiful accidents.
                    </p>
                    <div className="token-actions">
                        <PortfolioButton
                            id="open-token-lab"
                            onClick={openTokenLab}
                        >
                            Token Lab
                        </PortfolioButton>
                        <PortfolioButton as={RouterLink} href="/system/">
                            Explore
                        </PortfolioButton>
                    </div>
                </div>
                <ThemeEditor tokens={tokens} active={active} />
            </div>
            <div className="token-controls">
                <div role="group" aria-labelledby="token-accent">
                    <div className="token-label" id="token-accent">
                        <span aria-hidden="true">01</span> Accent colour
                    </div>
                    <div className="token-swatches">
                        {options.map((value) => (
                            <PaletteSwatch
                                key={value}
                                label={names[value] || value}
                                value={value}
                                colour={
                                    palettes[value][
                                        settings.mode === "light" ? 0 : 1
                                    ]
                                }
                                selected={settings.accent === value}
                                onClick={() => {
                                    setActive("--accent");
                                    update({ accent: value });
                                }}
                            />
                        ))}
                    </div>
                </div>
                <div>
                    <label className="token-label" htmlFor="token-radius">
                        <span aria-hidden="true">02</span> Corner radius
                        <output htmlFor="token-radius">{radius}px</output>
                    </label>
                    <input
                        type="range"
                        id="token-radius"
                        min="0"
                        max={maxRadius}
                        value={radius}
                        aria-valuetext={radius + " pixels"}
                        style={{
                            "--progress": (radius / maxRadius) * 100 + "%",
                        }}
                        onChange={(e) => {
                            setActive("--radius");
                            update({ radius: e.target.value });
                        }}
                    />
                </div>
            </div>
        </Frame>
    );
}
