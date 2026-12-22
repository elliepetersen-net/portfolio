import React from "react";
import Icon from "./Icon.jsx";
import { useStudio } from "../layouts/StudioContext.jsx";

export default function ModeSwitch() {
    const { settings, changeView } = useStudio();

    return (
        <div className="mode-switch" role="group" aria-label="Viewing mode">
            <button
                type="button"
                aria-pressed={settings.view === "design"}
                onClick={() => changeView("design")}
            >
                <Icon name="table-columns" size={16} />
                <span>Design</span>
            </button>

            <button
                type="button"
                aria-pressed={settings.view === "presentation"}
                onClick={() => changeView("presentation")}
            >
                <Icon name="play" size={16} />
                <span>Presentation</span>
            </button>
        </div>
    );
}
