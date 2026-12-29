import React from "react";
import { PortfolioGalleryArrow } from "@ellie/ui";

const icons = {
    Previous: "/assets/figma/80e6d816885ed1a9.svg",
    Next: "/assets/figma/648a0c54556d34dd.svg",
};

export default function GalleryArrow({ direction, ...props }) {
    return (
        <PortfolioGalleryArrow
            direction={direction}
            icon={icons[direction]}
            {...props}
        />
    );
}
