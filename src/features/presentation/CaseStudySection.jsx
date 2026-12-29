import React from "react";
import { Heading, Text } from "@ellie/ui";
import "./CaseStudySection.css";

// The section header sits above everything else in its section. Spacing around
// headers and subsections is set in CaseStudySection.css.
function SectionTitle({ title, headingProps }) {
    return title ? (
        <Heading as="h2" variant="heading-2" {...headingProps}>
            {title}
        </Heading>
    ) : null;
}

// Text with nothing beside it. Its width is --text-columns in src/styles/grid.css.
export function ReadingSection({ title, headingProps, children, ...props }) {
    return (
        <div {...props} data-case-layout="reading">
            <SectionTitle title={title} headingProps={headingProps} />
            {children}
        </div>
    );
}

// Text on the left and artwork on the right, level at the top.
// With `mediaLeft` the artwork moves to the left, the title joins the text, and
// both are centred vertically. The split is set in src/styles/grid.css.
export function SplitSection({
    title,
    headingProps,
    artwork,
    caption,
    mediaLeft = false,
    children,
    ...props
}) {
    if (mediaLeft) {
        return (
            <div {...props} data-case-layout="split" data-media="left">
                {artwork}
                <div className="case-copy">
                    <SectionTitle title={title} headingProps={headingProps} />
                    {children}
                </div>
            </div>
        );
    }
    return (
        <div {...props} data-case-layout="split">
            <SectionTitle title={title} headingProps={headingProps} />
            <div className="case-copy">{children}</div>
            {artwork}
            {caption}
        </div>
    );
}

export function FullWidthSection(props) {
    return <div {...props} data-case-layout="wide" />;
}

// An image as tall as its own proportions. Width and height are the size of the
// file, so the page can reserve the space before the image loads.
export function CaseArtwork({
    src,
    alt,
    width,
    height,
    loading = "lazy",
    ...props
}) {
    return (
        <div {...props} className="case-artwork">
            <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading={loading}
            />
        </div>
    );
}

// The story on the left, with role, team and timeline from src/data/projects.js
// on the right.
export function OverviewSection({
    title,
    headingProps,
    project,
    children,
    ...props
}) {
    return (
        <div {...props} data-case-layout="overview">
            <SectionTitle title={title} headingProps={headingProps} />
            <div className="overview-story">{children}</div>
            <CaseStudyFacts project={project} />
        </div>
    );
}

function CaseStudyFacts({ project }) {
    return (
        <div className="overview-facts">
            {["role", "team", "timeline"].map((fact) => (
                <React.Fragment key={fact}>
                    <Heading as="h3" variant="heading-3">
                        {fact[0].toUpperCase() + fact.slice(1)}
                    </Heading>
                    <Text variant="body-md">{project[fact]}</Text>
                </React.Fragment>
            ))}
        </div>
    );
}
