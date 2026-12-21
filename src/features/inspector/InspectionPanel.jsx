import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, useTheme } from "@ellie/ui";
import { useStudio } from "../../layouts/StudioContext.jsx";
import { useMeasuredLayout } from "./useMeasuredLayout.js";
function MeasurementSection({ title, fields }) {
    return (
        <>
            <h3 className="inspect-section-title">{title}</h3>
            <dl className="inspection-list">
                {fields.map(([k, v]) => (
                    <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                    </div>
                ))}
            </dl>
        </>
    );
}
export function InspectionPanel() {
    const result = useMeasuredLayout(),
        selection = result?.selection,
        [copied, setCopied] = useState("");
    useEffect(() => setCopied(""), [selection?.name]);
    async function copy() {
        try {
            await navigator.clipboard.writeText(
                selection.name +
                    "\n" +
                    [
                        ...selection.dimensions,
                        ...selection.layout,
                        ...selection.appearance,
                    ]
                        .map(([k, v]) => k + ": " + v)
                        .join("\n"),
            );
            setCopied("Copied");
        } catch {
            setCopied("Copy unavailable");
        }
    }
    return (
        <div id="inspection" aria-live="polite">
            {result && (
                <MeasurementSection
                    title="Canvas layout"
                    fields={result.canvas}
                />
            )}
            {!selection ? (
                <p className="panel-help">
                    Select a component or frame on the canvas.
                </p>
            ) : (
                <>
                    <p className="inspection-name">{selection.name}</p>
                    <MeasurementSection
                        title="Dimensions"
                        fields={selection.dimensions}
                    />
                    <MeasurementSection
                        title="Layout & spacing"
                        fields={selection.layout}
                    />
                    <MeasurementSection
                        title="Visual styles"
                        fields={selection.appearance}
                    />
                    <Button className="reset" onClick={copy}>
                        {copied || "Copy measured values"}
                    </Button>
                </>
            )}
        </div>
    );
}
export function GridGuide() {
    const result = useMeasuredLayout();
    return (
        <div className="grid-guide" aria-hidden="true" style={result?.guides}>
            {Array.from({ length: 12 }, (_, i) => (
                <i key={i} />
            ))}
        </div>
    );
}
export function MeasurementOverlay() {
    const result = useMeasuredLayout(),
        { settings } = useTheme(),
        { inspect } = useStudio(),
        overlay = result?.overlay;
    if (!inspect || !settings.measure || !overlay) return null;
    return createPortal(
        <div
            className="measure-overlay"
            aria-hidden="true"
            style={overlay.style}
        >
            {overlay.segments.map((seg, i) => (
                <div
                    className={"measure-segment " + seg.kind}
                    key={i}
                    style={seg.style}
                >
                    <span>{seg.label}</span>
                </div>
            ))}
            <span className="measure-dimension">{overlay.dimension}</span>
        </div>,
        document.body,
    );
}
