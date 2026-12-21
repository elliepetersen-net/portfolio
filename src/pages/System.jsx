import React, { useState } from "react";
import {
    Frame,
    Heading,
    Text,
    useTheme,
    portfolioColourRoles,
    portfolioCSSName,
    PortfolioNavigation,
    PortfolioButton,
    PortfolioLinkedInButton,
    PortfolioProjectCard,
    PortfolioField,
    PortfolioGalleryArrow,
    PortfolioSegmentedControl,
} from "@ellie/ui";
import { RouterLink } from "../components/RouterLink.jsx";
const assets = "/assets/figma/";
const links = [
    { id: "home", label: "Home", href: "/" },
    { id: "about", label: "About", href: "/about/" },
    { id: "contact", label: "Contact", href: "/contact/" },
];
const desc =
    "An employer-facing dashboard that collects complex employee experience and psychometric data generated through Lounge and turns it into actionable insights for managers.";
export default function System() {
    const { tokens, settings } = useTheme();
    const [first, setFirst] = useState(0),
        [second, setSecond] = useState(1),
        [gallery, setGallery] = useState(0);
    return (
        <Frame
            as="section"
            id="foundations"
            name="portfolio-foundations"
            className="portfolio-foundations"
            data-font={settings.font}
            data-figma-node="3:564"
        >
            <div className="foundation-intro">
                <p className="foundation-label">
                    ELLIE PETERSEN / PORTFOLIO SYSTEM
                </p>
                <Heading as="h1">Portfolio foundations</Heading>
                <Text>
                    Reusable components and color roles drawn from the
                    portfolio. The Welliba product visuals keep their own
                    palette.
                </Text>
            </div>
            <section
                data-token="group.portfolio-colour-variables"
                className="foundation-section"
            >
                <Heading>Color variables</Heading>
                <Text className="foundation-guidance">
                    Use the role names below when styling new portfolio screens.
                </Text>
                <div className="foundation-swatches">
                    {Object.keys(portfolioColourRoles).map((role) => {
                        const name = portfolioCSSName(role);
                        const value = tokens[name];
                        return (
                            <div
                                key={role}
                                data-token={role}
                                className="foundation-swatch"
                            >
                                <div
                                    className="foundation-swatch-color"
                                    style={{ background: `var(${name})` }}
                                />
                                <span>{role}</span>
                                <code>
                                    {value.startsWith("#")
                                        ? value.toUpperCase()
                                        : value}
                                </code>
                            </div>
                        );
                    })}
                </div>
            </section>
            <section
                className="foundation-section"
                data-token="group.portfolio-components"
            >
                <Heading>Components</Heading>
                <Text className="foundation-guidance">
                    Local components with editable labels, copy, and field
                    prompts.
                </Text>
                <div className="foundation-navigation">
                    <Heading as="h3">Navigation</Heading>
                    <div className="foundation-nav-boundary">
                        <PortfolioNavigation
                            logo={assets + "logo.png"}
                            links={links}
                            linkComponent={RouterLink}
                        />
                    </div>
                </div>
                <div className="foundation-examples">
                    <div className="foundation-example">
                        <Heading as="h3">Project card</Heading>
                        <PortfolioProjectCard
                            title="Dashboard @ Welliba GmbH"
                            description={desc}
                            artwork={assets + "c4cca20896c803f3.png"}
                            href="/dashboard/"
                            linkComponent={RouterLink}
                        />
                    </div>
                    <div className="foundation-controls">
                        <div className="foundation-example">
                            <Heading as="h3">Primary actions</Heading>
                            <div className="foundation-inline">
                                <PortfolioButton
                                    as={RouterLink}
                                    href="/dashboard/"
                                >
                                    View project
                                </PortfolioButton>
                                <PortfolioLinkedInButton
                                    href="https://www.linkedin.com/in/petersenellie/"
                                    icon={assets + "52270475a2b467f1.svg"}
                                />
                            </div>
                        </div>
                        <div className="foundation-example">
                            <Heading as="h3">Contact fields</Heading>
                            <PortfolioField
                                id="sample-email"
                                label="Email"
                                placeholder="Your email"
                                type="email"
                            />
                            <PortfolioField
                                id="sample-message"
                                label="Message"
                                placeholder="Write your message here..."
                                multiline
                            />
                        </div>
                        <div className="foundation-control-row">
                            <div className="foundation-example">
                                <Heading as="h3">Gallery arrows</Heading>
                                <div className="foundation-inline">
                                    <PortfolioGalleryArrow
                                        direction="Previous"
                                        icon={assets + "80e6d816885ed1a9.svg"}
                                        onClick={() =>
                                            setGallery((i) => (i + 2) % 3)
                                        }
                                    />
                                    <PortfolioGalleryArrow
                                        direction="Next"
                                        icon={assets + "648a0c54556d34dd.svg"}
                                        onClick={() =>
                                            setGallery((i) => (i + 1) % 3)
                                        }
                                    />
                                </div>
                                <Text
                                    className="foundation-guidance"
                                    as="span"
                                    aria-live="polite"
                                >
                                    Slide {gallery + 1} of 3
                                </Text>
                            </div>
                            <div className="foundation-example">
                                <Heading as="h3">Segmented control</Heading>
                                <div className="foundation-inline foundation-segments">
                                    <PortfolioSegmentedControl
                                        options={["Lounge", "Dashboard"]}
                                        value={first}
                                        onChange={setFirst}
                                        label="First comparison example"
                                    />
                                    <PortfolioSegmentedControl
                                        options={["Lounge", "Dashboard"]}
                                        value={second}
                                        onChange={setSecond}
                                        label="Second comparison example"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="foundation-usage">
                            <Heading as="h3">Using the components</Heading>
                            <Text>
                                Edit the React props to change labels, copy,
                                artwork or the gallery direction. The same
                                components and semantic variables are used
                                throughout Presentation Mode.
                            </Text>
                        </div>
                    </div>
                </div>
            </section>
        </Frame>
    );
}
