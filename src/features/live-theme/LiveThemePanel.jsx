import React, { useEffect, useRef, useState } from "react";
import {
    PortfolioButton,
    PortfolioLinkedInButton,
    PortfolioSegmentedControl,
    Frame,
    Heading,
    useTheme,
    liveKeys,
    serializeCSS,
} from "@ellie/ui";
import { useStudio } from "../../layouts/StudioContext.jsx";
import { RouterLink } from "../../components/RouterLink.jsx";
export function LiveThemePanel() {
    const { tokens, settings } = useTheme(),
        { openTokenLab } = useStudio();
    const css = serializeCSS(tokens),
        [status, setStatus] = useState(""),
        [copied, setCopied] = useState(false),
        [comparison, setComparison] = useState(0),
        code = useRef(null);
    useEffect(() => {
        setStatus("");
        setCopied(false);
    }, [css]);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(css);
            setCopied(true);
            setStatus("CSS copied to clipboard.");
        } catch {
            const selection = window.getSelection(),
                range = document.createRange();
            range.selectNodeContents(code.current);
            selection.removeAllRanges();
            selection.addRange(range);
            setStatus("Code selected. Press Ctrl+C or Command+C to copy.");
        }
    };
    return (
        <Frame
            className="band live-system portfolio-component-scope"
            data-font={settings.font}
            id="live-system"
            name="live-system"
        >
            <div className="live-system-intro">
                <div className="eyebrow">The portfolio is the demo</div>
                <Heading>
                    Designed as a system.
                    <br />
                    Built as a product.
                </Heading>
                <p>
                    Colour, shape, spacing and typography are connected through
                    reusable design tokens. Change a variable and the entire
                    portfolio responds.
                </p>
                <div className="live-system-actions">
                    <PortfolioButton id="open-token-lab" onClick={openTokenLab}>
                        Open the token lab
                    </PortfolioButton>
                    <PortfolioButton as={RouterLink} href="/system/">
                        Explore the design system
                    </PortfolioButton>
                </div>
            </div>
            <div className="live-css" data-token="component.live-theme">
                <div className="live-css-header">
                    <div className="file-tab">
                        <span aria-hidden="true" className="css-file-icon">
                            {"{ }"}
                        </span>
                        <strong>live-theme.css</strong>
                    </div>
                    <PortfolioButton
                        type="button"
                        id="copy-live-css"
                        className="copy-css"
                        onClick={copy}
                    >
                        {copied ? "Copied" : "Copy CSS"}
                    </PortfolioButton>
                </div>
                <div
                    className="live-code"
                    role="region"
                    aria-label="Current CSS custom properties"
                >
                    <pre>
                        <code id="live-theme-code" ref={code}>
                            {":root {\n"}
                            {liveKeys.map((k) => (
                                <React.Fragment key={k}>
                                    <span className="css-name">{"  " + k}</span>
                                    {": "}
                                    <span className="css-value">
                                        {tokens[k]}
                                    </span>
                                    {";\n"}
                                </React.Fragment>
                            ))}
                            {"}"}
                        </code>
                    </pre>
                </div>
                <div className="component-demo">
                    <h3>Component preview</h3>
                    <div
                        className="preview-components"
                        aria-label="Portfolio component examples"
                    >
                        <PortfolioButton as={RouterLink} href="/dashboard/">
                            View project
                        </PortfolioButton>
                        <PortfolioLinkedInButton
                            href="https://www.linkedin.com/in/petersenellie/"
                            icon="/assets/figma/52270475a2b467f1.svg"
                        />
                        <PortfolioSegmentedControl
                            options={["Lounge", "Dashboard"]}
                            value={comparison}
                            onChange={setComparison}
                            label="Preview segmented control"
                        />
                    </div>
                </div>
                <p id="copy-css-status" className="copy-status" role="status">
                    {status}
                </p>
            </div>
        </Frame>
    );
}
