import React from "react";
import { Image } from "../Image.jsx";
import { typeProps } from "../../theme/typography.js";
import { cx } from "../utils.js";

export function PortfolioNavigation({
  logo,
  links,
  current,
  children,
  className,
  linkComponent: LinkComponent = "a",
}) {
  return (
    <header
      className={cx("figma-navigation", className)}
      data-token="component.portfolio-navigation"
      data-figma-node="3:640"
    >
      <LinkComponent href="/" aria-label="Ellie Petersen home">
        <Image src={logo} alt="" loading="eager" />
      </LinkComponent>
      <nav aria-label="Portfolio navigation">
        {links.map(({ id, label, href }) => (
          <LinkComponent
            key={id}
            href={href}
            {...typeProps("body-md")}
            aria-current={current === id ? "page" : undefined}
          >
            {label}
          </LinkComponent>
        ))}
      </nav>
      {children}
    </header>
  );
}
