import WindowBar from "../../components/WindowBar.jsx";
import React, { useEffect, useRef, useState } from "react";
import {
    Frame,
    Heading,
    Text,
    PortfolioButton,
    PortfolioLinkedInButton,
    PortfolioSegmentedControl,
    liveGroups,
    serializeCSS,
    useTheme,
} from "@ellie/ui";
import { useStudio } from "../../layouts/StudioContext.jsx";
import { profile } from "../../data/profile.js";
import { showSystemPage } from "../../data/route-paths.js";
import { RouterLink } from "../../components/RouterLink.jsx";

const figures = {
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
function stylesheet(tokens) {
    const rows = [{ text: ":root {" }];
    liveGroups.forEach(([title, keys]) => {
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

function ThemeEditor({ tokens, isDesign }) {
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
            <WindowBar className="token-window" title="design-system / theme" />
            <div className="token-source">
                <div className="token-path">
                    <span className="token-breadcrumb" aria-hidden="true">
                        theme <Glyph name="divider" /> live-theme.css{" "}
                        <Glyph name="divider" /> <span>:root</span>
                    </span>
                    <PortfolioButton id="copy-live-css" onClick={copy}>
                        <Glyph name="copy" />
                        {status.startsWith("CSS copied")
                            ? "Copied"
                            : "Copy CSS"}
                    </PortfolioButton>
                </div>
                <pre aria-label="Current CSS custom properties">
                    <code ref={code} id="live-theme-code">
                        {rows.map(({ text, key, value, comment }, i) => (
                            <span
                                className="token-line"
                                key={key || i}
                                data-line={i + 1}
                                data-active={
                                    key === "--portfolio-action-primary" ||
                                    undefined
                                }
                            >
                                {key ? (
                                    <>
                                        {"  " + key + ": "}
                                        {key ===
                                            "--portfolio-action-primary" && (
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
                    {status ||
                        (isDesign ? "All changes are live" : "CSS preview")}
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
                            href={profile.linkedin}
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

export function LiveThemePanel() {
    const { tokens, settings } = useTheme();
    const { openTokenLab, isDesign } = useStudio();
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
                    <Heading as="h2" variant="heading-1">
                        Designed as a system. Built as a product.
                    </Heading>
                    <Text variant="body-lg">
                        Colour, shape, spacing and typography. One connected
                        system, not a collection of beautiful accidents.
                    </Text>
                    <div className="token-actions">
                        <PortfolioButton
                            id="open-token-lab"
                            onClick={openTokenLab}
                        >
                            Token Lab
                        </PortfolioButton>
                        {showSystemPage && (
                            <PortfolioButton as={RouterLink} href="/system/">
                                Explore
                            </PortfolioButton>
                        )}
                    </div>
                </div>
                <ThemeEditor tokens={tokens} isDesign={isDesign} />
            </div>
        </Frame>
    );
}
