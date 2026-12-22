import React from "react";

export default function Icon({ name, size = 16, className = "" }) {
    const url = `url("/assets/icons/${name}.svg")`;

    return (
        <span
            className={`workspace-icon ${className}`}
            aria-hidden="true"
            style={{
                width: size,
                height: size,
                backgroundColor: "currentColor",
                maskImage: url,
                WebkitMaskImage: url,
            }}
        />
    );
}
