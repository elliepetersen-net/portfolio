import React from "react";
import { useTheme } from "@ellie/ui";
import Dashboard from "./reference/Dashboard.jsx";
import DesignSystem from "./reference/DesignSystem.jsx";
import Lounge from "./reference/Lounge.jsx";
import { ReferenceProvider } from "./ReferenceControls.jsx";
import "./responsive-cases.css";

const frames = {
    dashboard: Dashboard,
    "design-system": DesignSystem,
    lounge: Lounge,
};

export default function ReferenceCase({ id }) {
    const Frame = frames[id];
    const { settings } = useTheme();
    const ref = React.useRef(null);
    const customType = settings.font !== "editorial" || Number(settings.scale) !== 100;

    // Measure the actual page, including changes when workspace panels close.
    // The exported frames have fixed text boxes. Use flowing text at smaller
    // widths or whenever the user changes the font metrics.
    React.useLayoutEffect(() => {
        const node = ref.current;
        function measure() {
            node.toggleAttribute("data-flow", customType || node.clientWidth < 1200);
        }
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, [customType]);

    return (
        <div ref={ref} className="reference-case">
            <ReferenceProvider key={id} id={id}>
                <Frame />
            </ReferenceProvider>
        </div>
    );
}
