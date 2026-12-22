import React from "react";
import { PresentationRelated } from "../PresentationPages.jsx";
import {
    PortfolioGalleryArrow,
    InteractiveArtwork,
    Accordion,
} from "../ReferenceControls.jsx";
const imgArrowLeft = "/assets/figma/80e6d816885ed1a9.svg";
const imgArrowRight = "/assets/figma/648a0c54556d34dd.svg";
const imgPortfolioLogo = "/assets/figma/048cd3f74fd0b004.png";
export default function DesignSystemWellibaGmbH() {
    return (
        <div className="ref-1 reference-case-frame">
            <div
                className="ref-2"
                data-node-id="1:8259"
                data-name="Design System @ Welliba GmbH"
            >
                <div
                    className="ref-122"
                    data-node-id="1:8260"
                    data-name="Design System @ Welliba GmbH · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Welliba Design System components"
                            loading="eager"
                            className="case-hero-artwork"
                            src="/assets/DS2.png"
                        />
                    </div>
                </div>
                <h1 className="ref-124" data-node-id="1:8261">
                    Design System @ Welliba GmbH
                </h1>
                <p className="ref-125" data-node-id="1:8262">
                    A scalable design system built for everyone at Welliba, from
                    psychologists translating psychometric concepts into
                    interfaces, to designers creating experiences and developers
                    bringing them to production.
                </p>
            </div>
            <div
                className="ref-126"
                data-node-id="1:8263"
                data-name="01 - Overview & Challenge"
            >
                <h2
                    className="ref-127"
                    data-node-id="1:8264"
                >{`01 - Overview & Challenge`}</h2>
                <p className="ref-10" data-node-id="1:8265">
                    Role
                </p>
                <p
                    className="ref-11"
                    data-node-id="1:8266"
                >{`Product Owner & Lead Designer`}</p>
                <p className="ref-128" data-node-id="1:8267">
                    At Welliba, I worked as Product Owner and Lead Designer,
                    leading a team of three designers across Lounge, Dashboard,
                    and Admin. As the products evolved, I identified a growing
                    challenge: without a shared design system, UI elements were
                    repeatedly created from scratch, resulting in inconsistent
                    user experiences, duplicated frontend components, and
                    increasing maintenance efforts.
                </p>
                <p className="ref-13" data-node-id="1:8268">
                    Team
                </p>
                <p className="ref-15" data-node-id="1:8269">
                    3 UX/UI Designers, 5 Frontend Developers
                </p>
                <p className="ref-129" data-node-id="1:8270">
                    However, each product served different users and purposes,
                    with distinct UI requirements and interactions. The
                    challenge went beyond achieving visual consistency. We
                    needed a scalable system that balanced shared design
                    standards with the flexibility each product required.
                </p>
                <p className="ref-130" data-node-id="1:8271">
                    Timeline
                </p>
                <p className="ref-131" data-node-id="1:8272">
                    06/2024 - ongoing
                </p>
                <p className="ref-132" data-node-id="1:8273">
                    Recognizing the long-term impact of these challenges, I took
                    the initiative to establish and lead the development of a
                    company-wide design system, from the initial audit through
                    implementation and adoption.
                </p>
                <p
                    className="ref-133"
                    data-node-id="1:8274"
                >{`My goal was to create a shared foundation of reusable components, design tokens, and clear documentation to streamline collaboration between designers, developers, and psychologists, improve consistency, and support the continued growth of Welliba's products.`}</p>
            </div>
            <div
                className="ref-134"
                data-node-id="1:8275"
                data-name="02 - Discovery & Audit"
            >
                <div
                    className="ref-135"
                    data-node-id="1:8276"
                    data-name="02 - Discovery & Audit · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Design audit process: Collect, Categorize and Compare"
                            loading="lazy"
                            className="case-hero-artwork"
                            src="/assets/ds-audit.svg"
                        />
                    </div>
                </div>
                <h2
                    className="ref-137"
                    data-node-id="1:8277"
                >{`02 - Discovery & Audit`}</h2>
                <p className="ref-138" data-node-id="1:8278">
                    Auditing the Existing Interfaces
                </p>
                <p className="ref-139" data-node-id="1:8279">
                    To understand the extent of UI inconsistencies, I manually
                    reviewed pages across Lounge, Dashboard, and Admin,
                    capturing screenshots of existing components and
                    consolidating them into a single Figma file.
                </p>
                <p className="ref-140" data-node-id="1:8280">
                    I then categorized the collected elements by component type,
                    such as buttons, dropdowns, and input fields, to compare
                    variations, identify duplicated patterns, and uncover
                    opportunities for standardization.
                </p>
            </div>
            <div
                className="ref-141"
                data-node-id="1:8281"
                data-name="Project detail"
            >
                <p className="ref-142" data-node-id="1:8282">
                    Key Findings
                </p>
                <p className="ref-143" data-node-id="1:8283">
                    The audit revealed three main challenges:
                </p>
            </div>
            <div
                className="ref-144"
                data-node-id="1:8284"
                data-name="Inconsistency & Duplication"
            >
                <div
                    className="ref-145"
                    data-node-id="1:8285"
                    data-name="Section surface"
                />
                <div
                    className="ref-146"
                    data-node-id="1:8286"
                    data-name="Section surface"
                />
                <div
                    className="ref-147"
                    data-node-id="1:8287"
                    data-name="Section surface"
                />
                <h2
                    className="ref-148"
                    data-node-id="1:8288"
                >{`Inconsistency & Duplication`}</h2>
                <h2
                    className="ref-149"
                    data-node-id="1:8289"
                >{`Maintenance & Collaboration`}</h2>
                <h2 className="ref-150" data-node-id="1:8290">
                    Consistency vs Flexibility
                </h2>
                <p className="ref-151" data-node-id="1:8291">
                    Similar UI components were recreated across products,
                    creating unnecessary variations and repeated implementation
                    work. For example, I identified 11 visually different button
                    styles with no meaningful functional distinction,
                    highlighting unnecessary variation that could be
                    standardized
                </p>
                <p className="ref-152" data-node-id="1:8292">
                    Without shared components and specifications, desginers and
                    dvelopers interpreted patterns differently, making changes
                    difficult to maintain consistently
                </p>
                <p className="ref-153" data-node-id="1:8293">
                    While many components could be standardized, Lounge,
                    Dashboard, and Admin had distinct functional requirements.
                    The Design System needed to support these differences
                    without introducing unnecessary duplication.
                </p>
            </div>
            <div
                className="ref-154"
                data-node-id="1:8294"
                data-name="03 - Design System Strategy & Architecture"
            >
                <h2
                    className="ref-155"
                    data-node-id="1:8295"
                >{`03 - Design System Strategy & Architecture`}</h2>
                <p
                    className="ref-156"
                    data-node-id="1:8296"
                >{`Benchmarking & Guiding Principles`}</p>
                <p className="ref-157" data-node-id="1:8297">
                    Before defining the Design System architecture, I
                    benchmarked established design systems, including Carbon,
                    Primer, and Spotify, focusing on component architecture,
                    accessibility, token structures, documentation, and theming.
                </p>
                <p
                    className="ref-158"
                    data-node-id="1:8298"
                >{`Rather than adopting one system wholesale, I selected principles that addressed Welliba's specific needs.`}</p>
                <p className="ref-159" data-node-id="1:8299">
                    Carbon Design System
                </p>
                <p className="ref-160" data-node-id="1:8300">
                    Component architecture and interaction patterns
                </p>
                <p className="ref-161" data-node-id="1:8301">
                    Component documentation and usage guidelines
                </p>
                <p className="ref-162" data-node-id="1:8302">
                    Primer Design System
                </p>
                <p className="ref-163" data-node-id="1:8303">
                    Color scales and semantic token relationships
                </p>
                <p className="ref-164" data-node-id="1:8304">
                    Token architecture supporting light and dark themes
                </p>
                <p className="ref-165" data-node-id="1:8305">
                    Spotify Design System
                </p>
                <p className="ref-166" data-node-id="1:8306">
                    Figma file organization and presentation format
                </p>
                <p
                    className="ref-167"
                    data-node-id="1:8307"
                >{`These references informed a design system tailored to Welliba's requirements, including psychometric interactions, client branding, data-heavy dashboards, and different product workflows.`}</p>
            </div>
            <div
                className="ref-168"
                data-node-id="1:8308"
                data-name="Project detail"
            >
                <p className="ref-169" data-node-id="1:8309">
                    Balancing Consistency and Flexibility
                </p>
                <p
                    className="ref-170"
                    data-node-id="1:8310"
                >{`Welliba's products served different purposes, so a single, rigid component library couldn't accommodate every use case. At the same time, maintaining completely separate libraries would introduce duplication and inconsistency.`}</p>
                <p className="ref-171" data-node-id="1:8311">
                    My guiding principle was to standardize what could be shared
                    and specialize only where necessary.
                </p>
                <p className="ref-172" data-node-id="1:8312">
                    I structured the Design System into shared foundations,
                    global components, and product-specific libraries for
                    Lounge, Dashboard, and Admin.
                </p>
                <p className="ref-173" data-node-id="1:8313">
                    Common design tokens, including spacing, typography, and
                    semantic colors, provided a consistent foundation across all
                    products. Reusable UI patterns, such as buttons, dropdowns,
                    and checkboxes, belonged in the global library, while
                    specialized components remained within their respective
                    product libraries.
                </p>
                <p className="ref-174" data-node-id="1:8314">
                    The architecture was designed to evolve: when a
                    product-specific component became relevant to other
                    products, it could be promoted to the global library rather
                    than duplicated.
                </p>
                <p className="ref-175" data-node-id="1:8315">
                    This approach balanced product-specific flexibility with
                    consistency and maintainability, allowing each product to
                    evolve while sharing a common design language.
                </p>
            </div>
            <div
                className="ref-176"
                data-node-id="1:8316"
                data-name="Project artwork"
            >
                <div
                    className="ref-177"
                    data-node-id="1:8317"
                    data-name="Project artwork · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Design system architecture"
                            loading="lazy"
                            className="case-hero-artwork"
                            src="/assets/ds-architecture.svg"
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-179"
                data-node-id="1:8318"
                data-name="Project detail"
            >
                <p
                    className="ref-180"
                    data-node-id="1:8319"
                >{`Design Token Architecture & Theming`}</p>
                <p className="ref-181" data-node-id="1:8320">
                    To support different client brands, light and dark themes,
                    and consistent UI behavior, I structured the color system
                    into primitive and semantic tokens.
                </p>
                <p className="ref-182" data-node-id="1:8321">
                    Primitive tokens defined systematic color scales, while
                    semantic tokens described their intended UI roles. This
                    separation created a shared language for designers and
                    developers, making colors easier to maintain and adapt
                    without changing their functional meaning.
                </p>
                <p className="ref-183" data-node-id="1:8322">
                    This decision was driven by three considerations:
                </p>
                <p className="ref-184" data-node-id="1:8323">
                    <span className="ref-32">{`Bridging Design & Status Colors:`}</span>
                    <span className="ref-33">{` I developed three configurable color palettes for branding, alongside dedicated palettes for success, warning, and error states. Separating brand colors from status signals allowed us to support different visual identities while maintaining consistent feedback patterns.`}</span>
                </p>
                <p className="ref-185" data-node-id="1:8324">
                    <span className="ref-32">{`Non-configurable Accent Colors & Data Visualization:`}</span>
                    <span className="ref-33">{` Psychometric activities and data-heavy dashboards required a broader range of colors than standard UI components. I therefore established a separate, non-configurable accent palette.`}</span>
                </p>
                <p className="ref-186" data-node-id="1:8325">
                    For data visualizations, I defined a color priority order
                    based on contrast and distinguishability. Colors that were
                    easier to differentiate were prioritized, while visually
                    similar combinations, such as yellow and orange, were
                    avoided where they could cause confusion.
                </p>
                <p className="ref-187" data-node-id="1:8326">
                    When additional data series required more colors, designers
                    could extend the palette using alternative shades from
                    existing color families.
                </p>
                <p className="ref-188" data-node-id="1:8327">
                    <span className="ref-32">{`Light & Dark Modes:`}</span>
                    <span className="ref-33">{` Each color scale was evaluated in both light and dark contexts, with contrast ratios checked against different foreground and background combinations. Rather than relying entirely on a fixed formula, I adjusted shades where necessary to maintain readability and accessibility.`}</span>
                </p>
                <p
                    className="ref-189"
                    data-node-id="1:8328"
                >{`These decisions established a flexible and scalable color system that balanced client customization, functional consistency, and the diverse visual requirements of Welliba's products.`}</p>
            </div>
            <div
                className="ref-190"
                data-node-id="1:8329"
                data-name="Project artwork"
            >
                <div
                    className="ref-191"
                    data-node-id="1:8330"
                    data-name="Design Token Architecture"
                >
                    <div className="ref-4">
                        <img
                            alt="Design Tokens"
                            loading="lazy"
                            className="case-hero-artwork"
                            src="/assets/ds-tokens.svg"
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-193"
                data-node-id="1:8331"
                data-name="04 - Building the System"
            >
                <h2 className="ref-26" data-node-id="1:8332">
                    04 - Building the System
                </h2>
                <div
                    className="ref-194"
                    data-node-id="5:666"
                    data-name="Building the System · Accordions"
                >
                    <div
                        className="ref-195"
                        data-node-id="5:667"
                        data-name="Component Development"
                    >
                        <div
                            className="ref-196"
                            data-node-id="I5:667;5:656"
                            data-name="Accordion content"
                        >
                            <div
                                className="ref-197"
                                data-node-id="I5:667;5:657"
                                data-name="Accordion header"
                            >
                                <h2
                                    className="ref-198"
                                    data-node-id="I5:667;5:658"
                                >
                                    Component Development
                                </h2>
                                <div
                                    className="ref-199"
                                    data-node-id="I5:667;5:659"
                                    data-name="Expand or collapse icon"
                                >
                                    <div
                                        className="ref-200"
                                        data-node-id="I5:667;5:660"
                                        data-name="Horizontal bar"
                                    />
                                </div>
                            </div>
                            <div
                                className="ref-201"
                                data-node-id="I5:667;5:662"
                                data-name="Accordion body"
                            >
                                <div
                                    className="ref-202"
                                    data-node-id="I5:667;5:663"
                                >
                                    <p className="ref-203">
                                        Following the UI audit, I consolidated
                                        inconsistent UI patterns into reusable
                                        components with clearly defined
                                        variants, properties, and interaction
                                        states.
                                    </p>
                                    <p className="ref-203">
                                        For example, I identified 11 visually
                                        different button styles serving the same
                                        purpose. Instead of maintaining these
                                        variations, I established a standardized
                                        button family with primary, secondary,
                                        and tertiary variants, along with
                                        defined interaction states.
                                    </p>
                                    <p className="ref-203">
                                        Each variant served a distinct level of
                                        action hierarchy: Primary for the main
                                        action, Secondary for supporting
                                        actions, and Tertiary for lower-emphasis
                                        interactions. I also defined Default,
                                        Hover, Pressed, Highlighted, Disabled,
                                        and Error states to ensure consistent
                                        behavior across different use cases.
                                    </p>
                                    <p className="ref-32">
                                        This approach reduced unnecessary
                                        variation while allowing components to
                                        remain flexible enough to support
                                        different product requirements.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div
                            className="ref-204"
                            data-node-id="I5:667;5:664"
                            data-name="Divider"
                        />
                    </div>
                    <Accordion
                        className="ref-195"
                        title="Typography & Accessibility"
                    />
                    <Accordion
                        className="ref-195"
                        title="Component Documentation"
                    />
                    <Accordion
                        className="ref-195"
                        showDivider={false}
                        title="Governance & Collaboration"
                    />
                </div>
            </div>
            <div
                className="ref-205"
                data-node-id="1:8341"
                data-name="05 - Impact"
            >
                <h2 className="ref-105" data-node-id="1:8342">
                    05 - Impact
                </h2>
                <p
                    className="ref-106"
                    data-node-id="1:8343"
                >{`The impact of the design system was way beyond everyone's expectations. Not only has the product development process become much faster, but the consistency of the components has also helped Welliba’s brand stand out among other competitors.`}</p>
            </div>
            <div className="ref-206" data-node-id="1:8344" data-name="Design">
                <h2 className="ref-207" data-node-id="1:8345">
                    Design
                </h2>
                <h2 className="ref-208" data-node-id="1:8346">
                    Development
                </h2>
                <h2 className="ref-209" data-node-id="1:8347">
                    Organization
                </h2>
                <p className="ref-210" data-node-id="1:8348">
                    Designers could reuse standardized components instead of
                    repeatedly recreating UI elements. Shared patterns and
                    documentation helped maintain consistency while allowing the
                    team to focus more on solving product-specific problems
                </p>
                <p className="ref-211" data-node-id="1:8349">
                    Reusable components and detailed specifications reduced the
                    need for repeated clarification between designers and
                    developers. Reviewing implementations in Widgetbook also
                    helped maintain alignment between Figma and production
                </p>
                <p className="ref-212" data-node-id="1:8350">
                    The Design System extended beyond the product team.
                    Psychologists could use existing components to prototype
                    psychometric concepts more independently, reducing their
                    reliance on designers during early exploration
                </p>
            </div>
            <div
                className="ref-213"
                data-node-id="1:8351"
                data-name="Project detail"
            >
                <div
                    className="ref-214"
                    data-node-id="1:8352"
                    data-name="Project detail · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-215"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
                <p className="ref-216" data-node-id="1:8353">
                    Illustrative portraits. Testimonials reflect feedback from
                    Welliba team members
                </p>
            </div>
            <div
                className="ref-217"
                data-node-id="1:8354"
                data-name="06 - Reflection"
            >
                <h2 className="ref-37" data-node-id="1:8355">
                    06 - Reflection
                </h2>
                <p className="ref-38" data-node-id="1:8356">
                    One of the biggest challenges was introducing a Design
                    System into live products where components had accumulated
                    over time without a shared structure or consistent
                    standards.
                </p>
                <p
                    className="ref-39"
                    data-node-id="1:8357"
                >{`Many components were interconnected, so improving one could affect other parts of the interface. Updating everything simultaneously wasn't feasible given our design and development capacity.`}</p>
                <p className="ref-40" data-node-id="1:8358">
                    For example, I prioritized redesigning the dropdown
                    component because it was used more frequently than the input
                    field. Although both shared similar visual patterns, this
                    meant the input field temporarily retained its original
                    styling until it could also be updated.
                </p>
                <p
                    className="ref-218"
                    data-node-id="1:8359"
                >{`This required balancing consistency with practical implementation priorities. I learned that evolving a live product doesn't always mean achieving consistency immediately, but making deliberate decisions about which improvements deliver the greatest value while managing the transition toward a more unified system.`}</p>
            </div>
            <div
                className="ref-117"
                data-node-id="1:8360"
                data-name="Explore more"
            >
                <PortfolioGalleryArrow className="ref-118" />
                <PortfolioGalleryArrow className="ref-119" direction="Next" />
                <div
                    className="ref-219"
                    data-node-id="1:8363"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <InteractiveArtwork
                            alt=""
                            className="ref-220"
                            src={imgPortfolioLogo}
                            group="gallery"
                        />
                    </div>
                </div>
            </div>
            <PresentationRelated id="design-system" />
        </div>
    );
}
