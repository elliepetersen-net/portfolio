import "./DeviceGallery.css";
import React, {
    createContext,
    useContext,
    useLayoutEffect,
    useRef,
    useState,
} from "react";
import { Image, PortfolioSegmentedControl } from "@ellie/ui";

import GalleryArrow from "../../components/GalleryArrow.jsx";
import { projects } from "../../data/projects.js";

const RefContext = createContext(null);

export function ReferenceProvider({ id, children }) {
    return <RefContext.Provider value={id}>{children}</RefContext.Provider>;
}

function screenDevice(src) {
    return /mobile/i.test(src) ? "phone" : "laptop";
}

export function DeviceComparison({
    label = "Compare designs",
    options = [],
    ...attributes
}) {
    const [selected, setSelected] = useState(0);
    const index = selected < options.length ? selected : 0;
    const screen = options[index];
    if (!screen) return null;
    return (
        <div
            {...attributes}
            className="device-comparison"
            data-name="Comparison"
        >
            {options.length > 1 && (
                <PortfolioSegmentedControl
                    className="reference-segment"
                    label={label}
                    options={options.map((option) => option.label)}
                    value={index}
                    onChange={setSelected}
                />
            )}
            <section
                className="comparison-preview"
                aria-label={label}
                aria-live="polite"
            >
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
            onClick={() => move(next ? 1 : -1)}
        />
    );
}

export function Gallery({
    name = "overview",
    frameClass = "ref-120",
    frameId,
    ...attrs
}) {
    const projectId = useContext(RefContext);
    const images = projects[projectId]?.galleries?.[name]?.images ?? [];
    const [{ selected, direction }, setSlide] = useState({
        selected: 0,
        direction: 1,
    });
    if (!images.length) return null;
    // A short list is repeated, so that both sides always show a neighbour and
    // more slides wait out of sight, even when someone clicks quickly.
    const repeat = images.length > 1 ? Math.ceil(6 / images.length) : 1;
    const slides = Array(repeat).fill(images).flat();
    const count = slides.length;
    const index = selected % count;
    const move = (delta) =>
        setSlide((slide) => ({
            selected: (slide.selected + count + delta) % count,
            direction: delta,
        }));
    return (
        <div
            {...attrs}
            className="ref-117"
            role="region"
            aria-label={name.replace(/[-_]/g, " ")}
            aria-roledescription="carousel"
        >
            {count > 1 && (
                <>
                    <ProjectArrow
                        direction="Previous"
                        className="ref-118"
                        move={move}
                    />
                    <ProjectArrow
                        direction="Next"
                        className="ref-119"
                        move={move}
                    />
                </>
            )}
            <div
                className={frameClass}
                data-node-id={frameId}
                data-name="Image gallery item"
            >
                <div className="ref-4">
                    <DeviceGallery
                        files={slides}
                        total={images.length}
                        index={index}
                        direction={direction}
                        move={move}
                    />
                </div>
            </div>
        </div>
    );
}

export function ProjectCover({
    project,
    alt,
    className = "",
    loading = "lazy",
}) {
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
    scrollable = false,
    src,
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
            style={slide ? { "--offset": position } : undefined}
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

// Where each slide sits around the current one: 0 is shown, -1 is on its left
// and 1 on its right. With an even count, the slide opposite the current one
// fits either side, so it goes where the slides are heading.
function slidePositions(count, index, direction) {
    return Array.from({ length: count }, (_, i) => {
        const offset = (i - index + count) % count;
        if (offset * 2 === count) return -direction * offset;
        return offset * 2 > count ? offset - count : offset;
    });
}

function DeviceGallery({ files, total, index, direction, move }) {
    const start = useRef(null);
    const gallery = useRef(null);
    const shown = useRef(null);
    const count = files.length;
    const positions = slidePositions(count, index, direction);

    // Every slide moves one step. A slide that changes sides first jumps, unseen,
    // to the side it enters from.
    useLayoutEffect(() => {
        const slides = gallery.current.querySelectorAll(".device-slide");
        const before = shown.current;
        shown.current = positions;
        if (before?.length !== count) return;
        const wrapped = [...slides].filter(
            (_, i) => Math.abs(positions[i] - before[i]) > 1,
        );
        if (!wrapped.length) return;
        const place = (shift, transition) =>
            slides.forEach((slide, i) => {
                if (!wrapped.includes(slide)) return;
                slide.style.transition = transition;
                slide.style.setProperty("--offset", positions[i] + shift);
            });
        place(direction, "none");
        gallery.current.getBoundingClientRect(); // apply the jump first
        place(0, "");
    }, [index, count]);

    return (
        <div
            ref={gallery}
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
                const name = file
                    .split("/")
                    .pop()
                    .replace(/\.[^.]+$/, "")
                    .replace(/[-_]+/g, " ");
                return (
                    <DeviceMockup
                        key={file + i}
                        src={file}
                        alt={name}
                        device={screenDevice(file)}
                        position={positions[i]}
                    />
                );
            })}
            <span
                className="device-status"
                aria-live="polite"
                aria-atomic="true"
            >
                Screen {(index % total) + 1} of {total}
            </span>
        </div>
    );
}
