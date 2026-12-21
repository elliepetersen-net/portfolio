import React from "react";
import { useTheme } from "@ellie/ui";
import Dashboard from "./reference/Dashboard.jsx";
import DesignSystem from "./reference/DesignSystem.jsx";
import Lounge from "./reference/Lounge.jsx";
import { ReferenceProvider } from "./ReferenceControls.jsx";
import CaseStudy from "../../pages/CaseStudy.jsx";
const frames = {
    dashboard: Dashboard,
    "design-system": DesignSystem,
    lounge: Lounge,
};
export default function ReferenceCase({ id, sections }) {
    const Frame = frames[id];
    const { settings } = useTheme();
    const fixed = settings.font === "editorial" && settings.scale === "100";
    return (
        <>
            {fixed && (
                <div className="reference-case">
                    <ReferenceProvider id={id}>
                        <Frame />
                    </ReferenceProvider>
                </div>
            )}
            <div
                className={
                    "figma-case-responsive" + (fixed ? " reference-mobile" : "")
                }
            >
                <CaseStudy id={id} sections={sections} />
            </div>
        </>
    );
}
