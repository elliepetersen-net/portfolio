import "./DeviceGallery.css";
import React, { useContext, useState, createContext } from "react";
import {
    Image,
    PortfolioSegmentedControl,
    PortfolioGalleryArrow as GalleryArrow,
} from "@ellie/ui";

import { projects } from "../../data/projects.js";

const RefContext = createContext(null);

export function ReferenceProvider({ id, children }) {
    return <RefContext.Provider value={id}>{children}</RefContext.Provider>;
}

function screenDevice(src) {
    return /mobile/i.test(src) ? "phone" : "laptop";
}

export function DeviceComparison({ label = "Compare designs", options = [], ...attributes }) {
    const [selected, setSelected] = useState(0);
    const index = selected < options.length ? selected : 0;
    const screen = options[index];
    if (!screen) return null;
    return (
        <div {...attributes} className="device-comparison" data-name="Comparison">
            {options.length > 1 && (
                <PortfolioSegmentedControl
                    className="reference-segment"
                    label={label}
                    options={options.map((option) => option.label)}
                    value={index}
                    onChange={setSelected}
                />
            )}
            <section className="comparison-preview" aria-label={label} aria-live="polite">
                <DeviceMockup
                    key={screen.src}
                    src={screen.src}
                    alt={screen.alt || screen.label}
                    device={screen.device || screenDevice(screen.src)}
                    scrollable
                />
            </section>
        </div>
    );
}

function ProjectArrow({ direction, move, className }) {
    const next = direction === "Next";
    return (
        <GalleryArrow
            className={className + " reference-arrow"}
            direction={direction}
            icon={"/assets/figma/" + (next ? "648a0c54556d34dd.svg" : "80e6d816885ed1a9.svg")}
            onClick={() => move(next ? 1 : -1)}
        />
    );
}

export function Gallery({ name = "overview", children, frameClass = "ref-120", frameId, ...attrs }) {
    const projectId = useContext(RefContext);
    const config = projects[projectId]?.galleries?.[name];
    const [selected, setSelected] = useState(0);
    const images = config?.images ?? [];
    const device = config?.type === "device";
    const original = Boolean(!device && config?.includeOriginal && children);
    const count = images.length + Number(original);
    if (!count) return null;
    const index = selected % count;
    const move = (delta) => setSelected((i) => (i + count + delta) % count);
    const file = images[index - Number(original)];
    const label = config.label || name.replace(/[-_]/g, " ");
    return (
        <div {...attrs} className="ref-117" role="region" aria-label={label} aria-roledescription="carousel">
            {count > 1 && (
                <>
                    <ProjectArrow direction="Previous" className="ref-118" move={move} />
                    <ProjectArrow direction="Next" className="ref-119" move={move} />
                </>
            )}
            <div className={frameClass} data-node-id={frameId} data-name="Image gallery item">
                <div className="ref-4">
                    {device ? (
                        <DeviceGallery files={images} index={index} move={move} />
                    ) : original && index === 0 ? children : (
                        <Image
                            className="reference-alternate"
                            src={"/assets/" + file}
                            alt={file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")}
                        />
                    )}
                    {!device && <span className="device-status" aria-live="polite">
                        Image {index + 1} of {count}
                    </span>}
                </div>
            </div>
        </div>
    );
}

export function ProjectCover({ project, alt, className = "", loading = "lazy" }) {
    const { name, asset, mobileAsset } = project;
    return (
        <div className={("device-hero project-cover " + className).trim()}>
            <div className="project-devices">
                <DeviceMockup
                    src={asset}
                    alt={alt ?? name + " on desktop"}
                    loading={loading}
                />
                {mobileAsset && (
                    <DeviceMockup
                        src={mobileAsset}
                        alt={name + " on mobile"}
                        device="phone"
                        loading={loading}
                    />
                )}
            </div>
        </div>
    );
}

export function DeviceMockup({
    scrollable = false, src,
    alt,
    device = "laptop",
    position,
    loading = "lazy",
}) {
    const slide = position !== undefined;
    const hidden = slide && position !== 0;
    return (
        <div
            className={slide ? "device-frame device-slide" : "device-frame"}
            data-device={device}
            aria-hidden={hidden || undefined}
            style={
                slide
                    ? {
                          "--offset": position,
                          transitionDuration:
                              Math.abs(position) > 1 ? "0s" : undefined,
                      }
                    : undefined
            }
        >
            <div
                className="device-display"
                tabIndex={slide || scrollable ? (hidden ? -1 : 0) : undefined}
                aria-label={slide || scrollable ? alt : undefined}
                role={slide || scrollable ? "group" : undefined}
            >
                <Image
                    src={src}
                    alt={alt}
                    loading={loading}
                    draggable={false}
                />
            </div>
        </div>
    );
}

function DeviceGallery({ files, index, move }) {
    const start = React.useRef(null);
    const count = files.length;
    return (
        <div
            className="device-gallery"
            role="region"
            aria-label="Project screens"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                move(e.key === "ArrowRight" ? 1 : -1);
            }}
            onTouchStart={(e) => {
                start.current = e.touches.length === 1 ? e.touches[0] : null;
            }}
            onTouchCancel={() => {
                start.current = null;
            }}
            onTouchEnd={(e) => {
                if (!start.current) return;
                const dx = e.changedTouches[0].clientX - start.current.clientX;
                const dy = e.changedTouches[0].clientY - start.current.clientY;
                start.current = null;
                if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.4))
                    move(dx < 0 ? 1 : -1);
            }}
        >
            {files.map((file, i) => {
                const offset = (i - index + count) % count;
                const position = offset > count / 2 ? offset - count : offset;
                const name = file
                    .replace(/\.[^.]+$/, "")
                    .replace(/[-_]+/g, " ");
                return (
                    <DeviceMockup
                        key={file + i}
                        src={"/assets/" + file}
                        alt={name}
                        device={screenDevice(file)}
                        position={position}
                    />
                );
            })}
            <span
                className="device-status"
                aria-live="polite"
                aria-atomic="true"
            >
                Screen {index + 1} of {count}
            </span>
        </div>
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
