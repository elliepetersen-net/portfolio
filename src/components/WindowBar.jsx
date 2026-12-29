import React from "react";
import "./WindowBar.css";

export default function WindowBar({ title, className = "" }) {
    return (
        <div className={`window-bar ${className}`}>
            <span className="window-lights" aria-hidden="true" />
            <span>{title}</span>
            <span aria-hidden="true">⌘</span>
        </div>
    );
}
