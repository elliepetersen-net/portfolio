import React from "react";
import {
    Button,
    ToggleGroup,
    PaletteSwatch,
    SelectField,
    TokenValue,
    palettes,
    colourRatio,
    useTheme,
    cx,
} from "@ellie/ui";
import { useStudio } from "../../layouts/StudioContext.jsx";
import { InspectionPanel } from "../inspector/InspectionPanel.jsx";
function Group({ title, children }) {
    return (
        <div className="setting">
            <h3>{title}</h3>
            {children}
        </div>
    );
}
function Toggle({ name, options, label }) {
    const { settings, update } = useTheme();
    return (
        <>
            {label && <label>{label}</label>}
            <ToggleGroup
                name={name}
                options={options}
                value={settings[name]}
                onChange={(value) => update({ [name]: value })}
            />
        </>
    );
}
function Select({ name, id = name, label, options }) {
    const { settings, update } = useTheme();
    return (
        <SelectField
            id={id}
            label={label}
            options={options}
            value={settings[name]}
            onChange={(value) => update({ [name]: value })}
        />
    );
}
const accents = [
    ["signature", "Signature / Warm earth"],
    ["blue", "Cobalt"],
    ["lavender", "Violet"],
    ["sage", "Forest"],
    ["peach", "Coral"],
    ["teal", "Teal"],
    ["rose", "Berry"],
];
export function PropertiesPanel() {
    const { settings, tokens, update, reset } = useTheme();
    const [radiusInput, setRadiusInput] = React.useState(null);
    const { propertiesDrawer, closeProperties, changePanel, changeView } =
        useStudio();
    return (
        <aside
            className={cx("properties", propertiesDrawer && "drawer-open")}
            id="properties"
            aria-label="Design properties"
        >
            <div className="panel-top">
                <span>Inspector</span>
                <button
                    className="panel-close"
                    id="close-properties"
                    aria-label="Close properties"
                    onClick={closeProperties}
                >
                    ×
                </button>
            </div>
            <div
                className="panel-tabs"
                role="group"
                aria-label="Inspector tabs"
            >
                <button
                    type="button"
                    data-panel="properties"
                    aria-pressed={settings.panel === "properties"}
                    onClick={() => changePanel("properties")}
                >
                    Design
                </button>
                <button
                    type="button"
                    data-panel="inspect"
                    aria-pressed={settings.panel === "inspect"}
                    onClick={() => changePanel("inspect")}
                >
                    Inspect
                </button>
            </div>
            <div className="panel-scroll">
                <div id="design-controls" hidden={settings.panel === "inspect"}>
                    <div className="panel-intro">
                        <strong>Make it yours</strong>
                        <p>Change the live design tokens.</p>
                    </div>
                    <Group title="Appearance">
                        <Toggle
                            name="mode"
                            options={[
                                ["light", "Light"],
                                ["dark", "Dark"],
                                ["contrast", "High contrast"],
                            ]}
                        />
                    </Group>
                    <Group title="Accent colour">
                        <div className="swatches">
                            {accents.map(([value, label]) => (
                                <PaletteSwatch
                                    key={value}
                                    value={value}
                                    label={label}
                                    colour={palettes[value][0]}
                                    selected={settings.accent === value}
                                    onClick={() => update({ accent: value })}
                                />
                            ))}
                        </div>
                        <div className="property-value">
                            <span>action.primary</span>
                            <code>{tokens["--accent"]}</code>
                        </div>
                    </Group>
                    <Group title="Presentation style">
                        <Toggle
                            name="intensity"
                            label="Colour intensity"
                            options={[
                                ["minimal", "Minimal"],
                                ["balanced", "Balanced"],
                                ["bold", "Bold"],
                            ]}
                        />
                        <Select
                            name="layout"
                            id="presentation-layout"
                            label="Project layout"
                            options={[
                                ["editorial", "Portfolio grid"],
                                ["gallery", "Featured gallery"],
                                ["modular", "Modular grid"],
                            ]}
                        />
                        <Select
                            name="images"
                            id="image-treatment"
                            label="Image treatment"
                            options={[
                                ["immersive", "Full bleed"],
                                ["framed", "Framed"],
                                ["floating", "Floating"],
                            ]}
                        />
                        <Toggle
                            name="sections"
                            label="Section style"
                            options={[
                                ["bands", "Bands"],
                                ["continuous", "Continuous"],
                            ]}
                        />
                        <Toggle
                            name="borders"
                            label="Borders"
                            options={[
                                ["none", "None"],
                                ["subtle", "Subtle"],
                                ["strong", "Strong"],
                            ]}
                        />
                        <Button
                            className="presentation-preview"
                            data-view="presentation"
                            onClick={() => changeView("presentation")}
                        >
                            Preview presentation
                        </Button>
                    </Group>
                    <Group title="Typography">
                        <Select
                            name="font"
                            label="Typeface"
                            options={[
                                ["editorial", "Editorial"],
                                ["sans", "Modern sans"],
                                ["serif", "Classic serif"],
                                ["mono", "Monospace"],
                            ]}
                        />
                        <Select
                            name="scale"
                            label="Text scale"
                            options={[
                                ["100", "100%"],
                                ["112", "112%"],
                                ["125", "125%"],
                            ]}
                        />
                    </Group>
                    <Group title="Layout">
                        <Toggle
                            name="density"
                            label="Spacing"
                            options={[
                                ["compact", "Compact"],
                                ["comfortable", "Balanced"],
                                ["spacious", "Airy"],
                            ]}
                        />
                        <Select
                            name="width"
                            label="Canvas width"
                            options={[
                                ["standard", "Standard"],
                                ["wide", "Wide"],
                                ["narrow", "Narrow"],
                            ]}
                        />
                        <label htmlFor="corner-radius">Corner radius</label>
                        <div className="radius-field">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <path d="M2 5V4Q2 2 4 2H5" />
                                <path d="M11 2H12Q14 2 14 4V5" />
                                <path d="M14 11V12Q14 14 12 14H11" />
                                <path d="M5 14H4Q2 14 2 12V11" />
                            </svg>
                            <input
                                id="corner-radius"
                                type="number"
                                min="0"
                                max="64"
                                step="1"
                                value={radiusInput ?? settings.radius}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setRadiusInput(value);

                                    if (value !== "") {
                                        const radius = Math.min(
                                            64,
                                            Math.max(0, Number(value)),
                                        );
                                        update({ radius: String(radius) });
                                    }
                                }}
                                onBlur={(e) => {
                                    const radius = Math.min(
                                        64,
                                        Math.max(
                                            0,
                                            Number(e.target.value) || 0,
                                        ),
                                    );
                                    update({ radius: String(radius) });
                                    setRadiusInput(null);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.currentTarget.blur();
                                    }
                                }}
                            />
                        </div>
                        <Toggle
                            name="shadow"
                            label="Shadows"
                            options={[
                                ["off", "Off"],
                                ["on", "On"],
                            ]}
                        />
                    </Group>
                    <Group title="Layout grid">
                        <Toggle
                            name="grid"
                            options={[
                                [false, "Hide grid"],
                                [true, "Show grid"],
                            ]}
                        />
                    </Group>
                    <Group title="Accessibility">
                        <Toggle
                            name="motion"
                            label="Motion"
                            options={[
                                ["system", "System"],
                                ["reduce", "Reduce"],
                            ]}
                        />
                        <div className="contrast-readout">
                            <span>Text / surface</span>
                            <strong id="contrast-ratio">
                                {colourRatio(
                                    tokens["--ink"],
                                    tokens["--paper"],
                                )}
                            </strong>
                        </div>
                        <div className="contrast-readout">
                            <span>Button text</span>
                            <strong id="button-ratio">
                                {colourRatio(
                                    tokens["--on-accent"],
                                    tokens["--accent"],
                                )}
                            </strong>
                        </div>
                    </Group>
                    <Button id="reset" className="reset" onClick={reset}>
                        Reset appearance
                    </Button>
                </div>
                <div
                    id="inspect-controls"
                    hidden={settings.panel !== "inspect"}
                >
                    <Group title="Selection">
                        <Toggle
                            name="inspect"
                            options={[
                                [false, "Off"],
                                [true, "On"],
                            ]}
                        />
                        <p className="panel-help">
                            Select any outlined frame, component or heading to
                            inspect its actual layout.
                        </p>
                    </Group>
                    <Group title="Canvas guides">
                        <Toggle
                            name="grid"
                            options={[
                                [false, "Hide grid"],
                                [true, "Show grid"],
                            ]}
                        />
                        <Toggle
                            name="measure"
                            options={[
                                [false, "Hide spacing"],
                                [true, "Show spacing"],
                            ]}
                        />
                        <p className="panel-help">
                            The canvas uses 12 columns. Selected elements show
                            measured padding and gutters.
                        </p>
                    </Group>
                    <InspectionPanel />
                </div>
            </div>
        </aside>
    );
}
