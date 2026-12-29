import React from "react";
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
    return (
        <div className="reference-case" data-flow="">
            <ReferenceProvider key={id} id={id}>
                <Frame />
            </ReferenceProvider>
        </div>
    );
}
