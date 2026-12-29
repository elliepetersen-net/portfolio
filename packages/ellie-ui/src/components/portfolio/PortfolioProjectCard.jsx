import React from "react";
import { Frame } from "../Frame.jsx";
import { Heading } from "../Heading.jsx";
import { Image } from "../Image.jsx";
import { Text } from "../Text.jsx";
import { PortfolioButton } from "./PortfolioButton.jsx";
import { cx } from "../utils.js";

export function PortfolioProjectCard({
  title,
  description,
  artwork,
  href,
  actionLabel = "View project",
  className,
  linkComponent: LinkComponent = "a",
}) {
  return (
    <Frame
      as="article"
      name="project-card"
      className={cx("figma-card", className)}
      data-token="component.portfolio-project-card"
      data-figma-node="3:683"
    >
      <LinkComponent href={href} aria-label={"View " + title + " project"}>
        {React.isValidElement(artwork) ? artwork : (
          <Image src={artwork} alt={title + " original project artwork"} />
        )}
      </LinkComponent>
      <div className="figma-card-copy">
        <Heading as="h3" variant="heading-3">{title}</Heading>
        <Text variant="body-md">{description}</Text>
      </div>
      <PortfolioButton as={LinkComponent} href={href}>
        {actionLabel}
      </PortfolioButton>
    </Frame>
  );
}
