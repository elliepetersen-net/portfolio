import React, { useLayoutEffect, useRef, useState } from "react";
import { Text } from "@ellie/ui";
import "./CaseStudyMetrics.css";

// Numbers with their labels. When the reader scrolls to them, they roll in one
// metric after another, character by character. Speed is set in
// CaseStudyMetrics.css.
export default function CaseStudyMetrics({ items, styles, ...props }) {
    const list = useRef(null);
    // Without JavaScript there is no motion state, so the metrics just show.
    const [motion, setMotion] = useState();

    useLayoutEffect(() => {
        if (!window.IntersectionObserver) return;
        setMotion("waiting");
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;
                setMotion("play");
                observer.disconnect();
            },
            // Wait until the first metric is clear of the bottom 30% of the
            // screen, so the reader is looking at it when it starts.
            { rootMargin: "0px 0px -30% 0px", threshold: 1 },
        );
        observer.observe(list.current.firstElementChild);
        return () => observer.disconnect();
    }, []);

    return (
        <ul {...props} ref={list} data-motion={motion}>
            {items.map(({ id, titleId, title, paragraphs }, metric) => (
                <li
                    key={titleId}
                    data-node-id={id}
                    style={{ "--metric": metric }}
                >
                    <Text
                        variant={styles.title}
                        className="metric-value"
                        data-node-id={titleId}
                    >
                        <span className="metric-spoken">{title}</span>
                        {[...title].map((character, i) => (
                            <span
                                key={i}
                                className="metric-character"
                                aria-hidden="true"
                                style={{ "--character": i }}
                            >
                                {character}
                            </span>
                        ))}
                    </Text>
                    {paragraphs.map(({ id, text }) => (
                        <Text
                            key={id}
                            variant={styles.text}
                            className="metric-label"
                            data-node-id={id}
                        >
                            {text}
                        </Text>
                    ))}
                </li>
            ))}
        </ul>
    );
}
