import React, { useContext, useState, createContext } from "react";
import {
    Image,
    PortfolioSegmentedControl,
    PortfolioGalleryArrow as GalleryArrow,
} from "@ellie/ui";
const RefContext = createContext(null);
const galleryAssets = {
    dashboard: [
        "dashboard-overview.webp",
        "dashboard-detail.webp",
        "dashboard-filter.webp",
        "dashboard-benchmark.webp",
        "dashboard-mobile.webp",
    ],
    "design-system": [
        "ds-frame1.webp",
        "ds-frame2.webp",
        "ds-frame3.webp",
        "ds-frame4.webp",
    ],
    lounge: [
        "lounge-hub.webp",
        "lounge-activity.webp",
        "lounge-insights.webp",
        "lounge-mobile.webp",
    ],
};
const alternateAssets = {
    dashboard: ["dashboard-overview.webp"],
    lounge: ["lounge-after.webp", "lounge-hub.webp"],
};
export function ReferenceProvider({ id, children }) {
    const [selected, setSelected] = useState({});
    const update = (group, value) =>
        setSelected((prev) => ({
            ...prev,
            [group]:
                typeof value === "function" ? value(prev[group] || 0) : value,
        }));
    return (
        <RefContext.Provider value={{ id, selected, update }}>
            {children}
        </RefContext.Provider>
    );
}
export function SegmentedControl({
    className,
    firstLabel = "Lounge",
    secondLabel = "Dashboard",
    group,
}) {
    const { selected, update } = useContext(RefContext);
    return (
        <PortfolioSegmentedControl
            className={className + " reference-segment"}
            options={[
                firstLabel,
                secondLabel.replace("High-fiedelity", "High-fidelity"),
            ]}
            value={selected[group] || 0}
            onChange={(i) => update(group, i)}
        />
    );
}
export function PortfolioGalleryArrow({ className, direction = "Previous" }) {
    const { id, selected, update } = useContext(RefContext),
        count = galleryAssets[id].length + 1;
    return (
        <GalleryArrow
            className={className + " reference-arrow"}
            direction={direction}
            icon={
                "/assets/figma/" +
                (direction === "Next"
                    ? "648a0c54556d34dd.svg"
                    : "80e6d816885ed1a9.svg")
            }
            onClick={() =>
                update(
                    "gallery",
                    (i) =>
                        (i + (direction === "Next" ? 1 : -1) + count) % count,
                )
            }
        />
    );
}
export function InteractiveArtwork({ group, ...props }) {
    const { id, selected } = useContext(RefContext);
    const index = selected[group] || 0;
    if (!index) return <Image {...props} alt="Original project artwork" />;
    const file =
        group === "gallery"
            ? galleryAssets[id][index - 1]
            : alternateAssets[id]?.[Number(group)];
    return file ? (
        <Image
            src={"/assets/" + file}
            alt="Alternate project design"
            className="reference-alternate"
        />
    ) : (
        <Image {...props} alt="Original project artwork" />
    );
}
const details = {
    "Typography & Accessibility":
        "Shared typography uses the same family across web and native applications, with platform-specific sizes and weights. I targeted WCAG AAA contrast for text and AA contrast for essential graphics and icons, evaluating combinations across light and dark themes.",
    "Component Documentation":
        "I established a Figma documentation template covering purpose, usage, properties, anatomy, behaviour, edge cases and examples, adapting the depth to component complexity.",
    "Governance & Collaboration":
        "I owned component review, approval and prioritisation based on frequency, practical value and team capacity. I introduced status tracking in Figma, prepared refinement tickets and reviewed responsive implementation in Widgetbook.",
};
export function Accordion({ className, title, showDivider = true }) {
    return (
        <details className={className + " reference-accordion"}>
            <summary>
                {title}
                <span aria-hidden="true">+</span>
            </summary>
            <p>{details[title]}</p>
        </details>
    );
}
