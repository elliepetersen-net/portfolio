import React from "react";
import { Heading, Text } from "@ellie/ui";
import CaseStudyMetrics from "./CaseStudyMetrics.jsx";
import "./CaseStudyBlocks.css";

// Text styles of each layout, by name from the package's typography.js.
const textStyles = {
    columns: { title: "heading-3", text: "body-md" },
    cards: { title: "heading-3", text: "body-md" },
    metrics: { title: "display", text: "heading-3" },
};

export default function CaseStudyBlocks({
    layout = "columns",
    items,
    ...props
}) {
    const styles = textStyles[layout];
    const list = {
        ...props,
        className: "case-blocks",
        "data-layout": layout,
        "data-count": items.length,
        role: "list",
    };
    if (layout === "metrics")
        return <CaseStudyMetrics {...list} items={items} styles={styles} />;
    return (
        <ul {...list}>
            {items.map(({ id, titleId, title, paragraphs }) => (
                <li key={titleId} data-node-id={id}>
                    <Heading
                        as="h3"
                        variant={styles.title}
                        data-node-id={titleId}
                    >
                        {title}
                    </Heading>
                    {paragraphs.map(({ id, text }) => (
                        <Text key={id} variant={styles.text} data-node-id={id}>
                            {text}
                        </Text>
                    ))}
                </li>
            ))}
        </ul>
    );
}
