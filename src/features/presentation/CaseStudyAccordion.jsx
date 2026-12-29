import React, { useId, useState } from "react";
import { Heading, Text } from "@ellie/ui";
import "./CaseStudyAccordion.css";

function AccordionItem({ title, paragraphs, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);
    const id = useId();
    return (
        <li>
            <Heading as="h3" variant="heading-3">
                <button
                    type="button"
                    id={id + "-title"}
                    aria-expanded={open}
                    aria-controls={id + "-panel"}
                    onClick={() => setOpen(!open)}
                >
                    {title}
                    <span className="glyph-plus" aria-hidden="true" />
                </button>
            </Heading>
            <div
                className="case-accordion-panel"
                id={id + "-panel"}
                role="region"
                aria-labelledby={id + "-title"}
                data-open={open}
                inert={!open}
            >
                <div>
                    {paragraphs.map((text) => (
                        <Text key={text} variant="body-md">
                            {text}
                        </Text>
                    ))}
                </div>
            </div>
        </li>
    );
}

// Section heading on the left, expandable topics on the right. The first topic
// starts open. Panels open and close independently.
export function AccordionSection({ title, headingProps, items, ...props }) {
    return (
        <div {...props} data-case-layout="accordion">
            <Heading as="h2" variant="heading-2" {...headingProps}>
                {title}
            </Heading>
            <ul className="case-accordion" role="list">
                {items.map((item, i) => (
                    <AccordionItem
                        key={item.title}
                        defaultOpen={i === 0}
                        {...item}
                    />
                ))}
            </ul>
        </div>
    );
}
