import React, { useState } from "react";
import {
  Frame,
  Heading,
  Text,
  useTheme,
  typography,
  lineHeightPx,
  spacing,
  portfolioColourRoles,
  portfolioCSSName,
  PortfolioNavigation,
  PortfolioButton,
  PortfolioLinkedInButton,
  PortfolioProjectCard,
  PortfolioField,
  PortfolioSegmentedControl,
} from "@ellie/ui";
import GalleryArrow from "../components/GalleryArrow.jsx";
import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { portfolioLinks } from "../data/route-paths.js";
import { RouterLink } from "../components/RouterLink.jsx";
const assets = "/assets/figma/";
const examples = {
  display: "Selected work",
  "heading-1": "Dashboard",
  "heading-2": "Overview and challenge",
  "heading-3": "Key findings",
  "body-lg": "I design tools that help people make decisions.",
  "body-md": "Managers can compare results across their teams.",
  "body-sm": "Results include the last 30 days.",
  caption: "Updated yesterday",
  label: "View project",
};

function TypeScale() {
  return (
    <section className="foundation-section" id="typography" data-token="group.typography">
      <Heading variant="heading-2">Typography</Heading>
      <Text variant="body-sm">
        Sizes below are in pixels at 100% scale. Ranges adapt to the available width.
        Change Typeface or Text scale in Design mode to preview each style.
      </Text>
      <dl className="type-specimens">
        {Object.entries(typography).map(([name, token]) => {
          const Sample = name === "display" || name.startsWith("heading-") ? Heading : Text;
          return (
            <div key={name}>
              <dt>
                <Text as="code" variant="body-md">{name}</Text>
                <Text as="span" variant="caption">
                  {token.min && `${token.min}–`}{token.size}px · {token.weight} weight · {lineHeightPx(token)}px line height
                </Text>
              </dt>
              <dd>
                <Sample as="span" variant={name} data-token={`typography.${name}`}>
                  {examples[name] || name}
                </Sample>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

function SpacingScale() {
  return (
    <section className="foundation-section" id="spacing" data-token="group.spacing">
      <Heading variant="heading-2">Spacing</Heading>
      <Text variant="body-sm" className="foundation-guidance">
        An 8-point grid. Use 4px only for tight gaps inside a control.
      </Text>
      <dl className="spacing-steps">
        {spacing.map((step) => (
          <div key={step}>
            <dt>
              <Text as="code" variant="body-md">--space-{step}</Text>
            </dt>
            <dd style={{ width: `var(--space-${step})` }} />
          </div>
        ))}
      </dl>
    </section>
  );
}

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
        <Text variant="label" className="foundation-label">ELLIE PETERSEN / PORTFOLIO SYSTEM</Text>
        <Heading as="h1" variant="heading-1">Portfolio foundations</Heading>
        <Text variant="body-md">
          Reusable components and color roles drawn from the portfolio. The
          Welliba product visuals keep their own palette.
        </Text>
      </div>
      <TypeScale />
      <SpacingScale />
      <section
        data-token="group.portfolio-colour-variables"
        className="foundation-section"
      >
        <Heading variant="heading-2">Color variables</Heading>
        <Text variant="body-sm" className="foundation-guidance">
          Use the role names below when styling new portfolio screens.
        </Text>
        <div className="foundation-swatches">
          {Object.keys(portfolioColourRoles).map((role) => {
            const name = portfolioCSSName(role);
            const value = tokens[name];
            return (
              <div key={role} data-token={role} className="foundation-swatch">
                <div
                  className="foundation-swatch-color"
                  style={{ background: `var(${name})` }}
                />
                <Text as="span" variant="label">{role}</Text>
                <Text as="code" variant="caption">
                  {value.startsWith("#") ? value.toUpperCase() : value}
                </Text>
              </div>
            );
          })}
        </div>
      </section>
      <section
        className="foundation-section"
        data-token="group.portfolio-components"
      >
        <Heading variant="heading-2">Components</Heading>
        <Text variant="body-sm" className="foundation-guidance">
          Local components with editable labels, copy, and field prompts.
        </Text>
        <div className="foundation-navigation">
          <Heading as="h3" variant="heading-3">Navigation</Heading>
          <div className="foundation-nav-boundary">
            <PortfolioNavigation
              logo="/assets/brand/logo.png"
              links={portfolioLinks}
              linkComponent={RouterLink}
            />
          </div>
        </div>
        <div className="foundation-examples">
          <div className="foundation-example">
            <Heading as="h3" variant="heading-3">Project card</Heading>
            <PortfolioProjectCard
              title="Dashboard @ Welliba GmbH"
              description={projects.dashboard.intro}
              artwork={assets + "c4cca20896c803f3.png"}
              href="/dashboard/"
              linkComponent={RouterLink}
            />
          </div>
          <div className="foundation-controls">
            <div className="foundation-example">
              <Heading as="h3" variant="heading-3">Primary actions</Heading>
              <div className="foundation-inline">
                <PortfolioButton as={RouterLink} href="/dashboard/">
                  View project
                </PortfolioButton>
                <PortfolioLinkedInButton
                  href={profile.linkedin}
                  icon={assets + "52270475a2b467f1.svg"}
                />
              </div>
            </div>
            <div className="foundation-example">
              <Heading as="h3" variant="heading-3">Contact fields</Heading>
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
                <Heading as="h3" variant="heading-3">Gallery arrows</Heading>
                <div className="foundation-inline">
                  <GalleryArrow
                    direction="Previous"
                    onClick={() => setGallery((i) => (i + 2) % 3)}
                  />
                  <GalleryArrow
                    direction="Next"
                    onClick={() => setGallery((i) => (i + 1) % 3)}
                  />
                </div>
                <Text
                  variant="body-sm"
                  className="foundation-guidance"
                  as="span"
                  aria-live="polite"
                >
                  Slide {gallery + 1} of 3
                </Text>
              </div>
              <div className="foundation-example">
                <Heading as="h3" variant="heading-3">Segmented control</Heading>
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
              <Heading as="h3" variant="heading-3">Using the components</Heading>
              <Text variant="body-md">
                Edit the React props to change labels, copy, artwork or the
                gallery direction. The same components and semantic variables
                are used in both modes.
              </Text>
            </div>
          </div>
        </div>
      </section>
    </Frame>
  );
}
