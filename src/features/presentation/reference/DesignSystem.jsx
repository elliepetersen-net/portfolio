import {
    CaseArtwork,
    ReadingSection,
    SplitSection,
    FullWidthSection,
    OverviewSection,
} from "../CaseStudySection.jsx";
import CaseStudyBlocks from "../CaseStudyBlocks.jsx";
import { Heading, Text } from "@ellie/ui";
import React from "react";
import { projects } from "../../../data/projects.js";
import { PresentationRelated } from "../PresentationPages.jsx";
import { Gallery } from "../ReferenceControls.jsx";
import { AccordionSection } from "../CaseStudyAccordion.jsx";

const imgPortfolioLogo = "/assets/figma/048cd3f74fd0b004.png";
const buildingTopics = [
    {
        title: "Component Development",
        paragraphs: [
            "Following the UI audit, I consolidated inconsistent UI patterns into reusable components with clearly defined variants, properties, and interaction states.",
            "For example, I identified 11 visually different button styles serving the same purpose. Instead of maintaining these variations, I established a standardized button family with primary, secondary, and tertiary variants, along with defined interaction states.",
            "Each variant served a distinct level of action hierarchy: Primary for the main action, Secondary for supporting actions, and Tertiary for lower-emphasis interactions. I also defined Default, Hover, Pressed, Highlighted, Disabled, and Error states to ensure consistent behavior across different use cases.",
            "This approach reduced unnecessary variation while allowing components to remain flexible enough to support different product requirements.",
        ],
    },
    {
        title: "Typography & Accessibility",
        paragraphs: [
            "To maintain a consistent visual language across Welliba's web and native applications, I established a shared typography system using the same font family, while adapting font sizes and weights to accommodate smaller screens.",
            "Rather than applying identical styles across platforms, I created separate web and native typography styles to maintain clear visual hierarchy and readability.",
            "Accessibility was a key consideration throughout the Design System. I followed WCAG AAA contrast requirements for text and WCAG AA requirements for essential graphics and icons, evaluating color contrast across light and dark themes.",
            "These standards helped balance readability, accessibility, and visual consistency across Welliba's products.",
        ],
    },
    {
        title: "Component Documentation",
        paragraphs: [
            "To ensure consistent usage and implementation, I established a standardized documentation template within the Figma Design System library, covering component purpose, usage guidelines, properties, anatomy, behavior, edge cases, and real-life examples.",
            "Rather than applying the same level of documentation to every component, I adapted the template based on its complexity. For example, animation and interaction specifications were included only when relevant, keeping simpler components concise while providing sufficient detail for more complex interactions.",
            "By keeping components and their documentation together in Figma, I created a centralized reference for designers and developers, helping reduce ambiguity during implementation and making the system easier to maintain as it evolved.",
        ],
    },
    {
        title: "Governance & Collaboration",
        paragraphs: [
            "As Product Owner and Lead Designer, I led a team of three designers and took ownership of component governance, including reviewing, approving, and prioritizing new component requests and updates.",
            "I prioritized components based on their frequency of use, practical value, and the available capacity of designers and developers, balancing product needs with implementation feasibility.",
            "To coordinate development, I introduced color-coded status indicators in Figma to track completed components, ongoing work, and components yet to be started.",
            "Once a component and its documentation were completed, I reviewed and approved the design before handing it over to the project manager. I then prepared a refinement ticket containing the requirements, supporting materials, and implementation priority.",
            "After development, components were made available in Widgetbook, where I reviewed their functionality and tested their behavior across different screen sizes to ensure the implementation aligned with the intended design.",
            "This process helped maintain quality and consistency from design through implementation while supporting the ongoing evolution of the Design System.",
        ],
    },
];

export default function DesignSystemWellibaGmbH() {
    return (
        <div className="ref-1 reference-case-frame">
            <FullWidthSection
                className="ref-2"
                data-node-id="1:8259"
                data-name="Design System @ Welliba GmbH"
            >
                <CaseArtwork
                    src="/assets/DS2.png"
                    alt="Welliba Design System components"
                    width={1339}
                    height={1339}
                    loading="eager"
                    data-node-id="1:8260"
                    data-name="Design System @ Welliba GmbH · Artwork"
                />
                <Heading
                    as="h1"
                    variant="heading-1"

                    data-node-id="1:8261"
                >
                    Design System @ Welliba GmbH
                </Heading>
                <Text
                    variant="body-lg"

                    data-node-id="1:8262"
                >
                    {projects["design-system"].intro}
                </Text>
            </FullWidthSection>
            <OverviewSection
                className="ref-126"
                data-node-id="1:8263"
                data-name="01 - Overview & Challenge"
                title="01 - Overview & Challenge"
                headingProps={{ "data-node-id": "1:8264" }}
                project={projects["design-system"]}
            >
                <Text
                    variant="body-md"

                    data-node-id="1:8267"
                >
                    At Welliba, I worked as Product Owner and Lead Designer,
                    leading a team of three designers across Lounge, Dashboard,
                    and Admin. As the products evolved, I identified a growing
                    challenge: without a shared design system, UI elements were
                    repeatedly created from scratch, resulting in inconsistent
                    user experiences, duplicated frontend components, and
                    increasing maintenance efforts.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8270"
                >
                    However, each product served different users and purposes,
                    with distinct UI requirements and interactions. The
                    challenge went beyond achieving visual consistency. We
                    needed a scalable system that balanced shared design
                    standards with the flexibility each product required.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8273"
                >
                    Recognizing the long-term impact of these challenges, I took
                    the initiative to establish and lead the development of a
                    company-wide design system, from the initial audit through
                    implementation and adoption.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8274"
                >{`My goal was to create a shared foundation of reusable components, design tokens, and clear documentation to streamline collaboration between designers, developers, and psychologists, improve consistency, and support the continued growth of Welliba's products.`}</Text>
            </OverviewSection>
            <SplitSection
                className="ref-134"
                data-node-id="1:8275"
                data-name="02 - Discovery & Audit"
                artwork={
                    <CaseArtwork
                        src="/assets/ds-audit.svg"
                        alt="Design audit process: Collect, Categorize and Compare"
                        width={733}
                        height={381}
                        data-node-id="1:8276"
                        data-name="02 - Discovery & Audit · Artwork"
                    />
                }
                title="02 - Discovery & Audit"
                headingProps={{ "data-node-id": "1:8277" }}
            >
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8278"
                >
                    Auditing the Existing Interfaces
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8279"
                >
                    To understand the extent of UI inconsistencies, I manually
                    reviewed pages across Lounge, Dashboard, and Admin,
                    capturing screenshots of existing components and
                    consolidating them into a single Figma file.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8280"
                >
                    I then categorized the collected elements by component type,
                    such as buttons, dropdowns, and input fields, to compare
                    variations, identify duplicated patterns, and uncover
                    opportunities for standardization.
                </Text>
            </SplitSection>
            <ReadingSection
                className="ref-141"
                data-node-id="1:8281"
                data-name="Project detail"
            >
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8282"
                >
                    Key Findings
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8283"
                >
                    The audit revealed three main challenges:
                </Text>
            </ReadingSection>
            <CaseStudyBlocks
                data-node-id="1:8284"
                layout="cards"
                items={[
                    {
                        id: "1:8285",
                        titleId: "1:8288",
                        title: "Inconsistency & Duplication",
                        paragraphs: [
                            {
                                id: "1:8291",
                                text: "Similar UI components were recreated across products, creating unnecessary variations and repeated implementation work. For example, I identified 11 visually different button styles with no meaningful functional distinction, highlighting unnecessary variation that could be standardized",
                            },
                        ],
                    },
                    {
                        id: "1:8286",
                        titleId: "1:8289",
                        title: "Maintenance & Collaboration",
                        paragraphs: [
                            {
                                id: "1:8292",
                                text: "Without shared components and specifications, designers and developers interpreted patterns differently, making changes difficult to maintain consistently",
                            },
                        ],
                    },
                    {
                        id: "1:8287",
                        titleId: "1:8290",
                        title: "Consistency vs Flexibility",
                        paragraphs: [
                            {
                                id: "1:8293",
                                text: "While many components could be standardized, Lounge, Dashboard, and Admin had distinct functional requirements. The Design System needed to support these differences without introducing unnecessary duplication.",
                            },
                        ],
                    },
                ]}
            />
            <ReadingSection
                className="ref-154"
                data-node-id="1:8294"
                data-name="03 - Design System Strategy & Architecture"
            >
                <Heading
                    as="h2"
                    variant="heading-2"

                    data-node-id="1:8295"
                >{`03 - Design System Strategy & Architecture`}</Heading>
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8296"
                >{`Benchmarking & Guiding Principles`}</Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8297"
                >
                    Before defining the Design System architecture, I
                    benchmarked established design systems, including Carbon,
                    Primer, and Spotify, focusing on component architecture,
                    accessibility, token structures, documentation, and theming.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8298"
                >{`Rather than adopting one system wholesale, I selected principles that addressed Welliba's specific needs.`}</Text>
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8299"
                >
                    Carbon Design System
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8300"
                >
                    Component architecture and interaction patterns
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8301"
                >
                    Component documentation and usage guidelines
                </Text>
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8302"
                >
                    Primer Design System
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8303"
                >
                    Color scales and semantic token relationships
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8304"
                >
                    Token architecture supporting light and dark themes
                </Text>
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8305"
                >
                    Spotify Design System
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8306"
                >
                    Figma file organization and presentation format
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8307"
                >{`These references informed a design system tailored to Welliba's requirements, including psychometric interactions, client branding, data-heavy dashboards, and different product workflows.`}</Text>
            </ReadingSection>
            <ReadingSection
                className="ref-168"
                data-node-id="1:8308"
                data-name="Project detail"
            >
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8309"
                >
                    Balancing Consistency and Flexibility
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8310"
                >{`Welliba's products served different purposes, so a single, rigid component library couldn't accommodate every use case. At the same time, maintaining completely separate libraries would introduce duplication and inconsistency.`}</Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8311"
                >
                    My guiding principle was to standardize what could be shared
                    and specialize only where necessary.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8312"
                >
                    I structured the Design System into shared foundations,
                    global components, and product-specific libraries for
                    Lounge, Dashboard, and Admin.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8313"
                >
                    Common design tokens, including spacing, typography, and
                    semantic colors, provided a consistent foundation across all
                    products. Reusable UI patterns, such as buttons, dropdowns,
                    and checkboxes, belonged in the global library, while
                    specialized components remained within their respective
                    product libraries.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8314"
                >
                    The architecture was designed to evolve: when a
                    product-specific component became relevant to other
                    products, it could be promoted to the global library rather
                    than duplicated.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8315"
                >
                    This approach balanced product-specific flexibility with
                    consistency and maintainability, allowing each product to
                    evolve while sharing a common design language.
                </Text>
            </ReadingSection>
            <FullWidthSection
                className="ref-176"
                data-node-id="1:8316"
                data-name="Project artwork"
            >
                <CaseArtwork
                    src="/assets/ds-architecture.svg"
                    alt="Design system architecture"
                    width={1488}
                    height={1038}
                    data-node-id="1:8317"
                    data-name="Project artwork · Artwork"
                />
            </FullWidthSection>
            <ReadingSection
                className="ref-179"
                data-node-id="1:8318"
                data-name="Project detail"
            >
                <Heading
                    as="h3"
                    variant="heading-3"

                    data-node-id="1:8319"
                >{`Design Token Architecture & Theming`}</Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8320"
                >
                    To support different client brands, light and dark themes,
                    and consistent UI behavior, I structured the color system
                    into primitive and semantic tokens.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8321"
                >
                    Primitive tokens defined systematic color scales, while
                    semantic tokens described their intended UI roles. This
                    separation created a shared language for designers and
                    developers, making colors easier to maintain and adapt
                    without changing their functional meaning.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8322"
                >
                    This decision was driven by three considerations:
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8323"
                >
                    <strong>{`Bridging Design & Status Colors:`}</strong>
                    <span>{` I developed three configurable color palettes for branding, alongside dedicated palettes for success, warning, and error states. Separating brand colors from status signals allowed us to support different visual identities while maintaining consistent feedback patterns.`}</span>
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8324"
                >
                    <strong>{`Non-configurable Accent Colors & Data Visualization:`}</strong>
                    <span>{` Psychometric activities and data-heavy dashboards required a broader range of colors than standard UI components. I therefore established a separate, non-configurable accent palette.`}</span>
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8325"
                >
                    For data visualizations, I defined a color priority order
                    based on contrast and distinguishability. Colors that were
                    easier to differentiate were prioritized, while visually
                    similar combinations, such as yellow and orange, were
                    avoided where they could cause confusion.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8326"
                >
                    When additional data series required more colors, designers
                    could extend the palette using alternative shades from
                    existing color families.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8327"
                >
                    <strong>{`Light & Dark Modes:`}</strong>
                    <span>{` Each color scale was evaluated in both light and dark contexts, with contrast ratios checked against different foreground and background combinations. Rather than relying entirely on a fixed formula, I adjusted shades where necessary to maintain readability and accessibility.`}</span>
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8328"
                >{`These decisions established a flexible and scalable color system that balanced client customization, functional consistency, and the diverse visual requirements of Welliba's products.`}</Text>
            </ReadingSection>
            <FullWidthSection
                className="ref-190"
                data-node-id="1:8329"
                data-name="Project artwork"
            >
                <CaseArtwork
                    src="/assets/ds-tokens.svg"
                    alt="Design Tokens"
                    width={1488}
                    height={384}
                    data-node-id="1:8330"
                    data-name="Design Token Architecture"
                />
            </FullWidthSection>
            <AccordionSection
                title="04 - Building the System"
                headingProps={{ "data-node-id": "1:8332" }}
                items={buildingTopics}
                data-node-id="1:8331"
                data-name="04 - Building the System"
            />
            <ReadingSection
                className="ref-205"
                data-node-id="1:8341"
                data-name="05 - Impact"
            >
                <Heading
                    as="h2"
                    variant="heading-2"

                    data-node-id="1:8342"
                >
                    05 - Impact
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8343"
                >{`The impact of the design system was way beyond everyone's expectations. Not only has the product development process become much faster, but the consistency of the components has also helped Welliba’s brand stand out among other competitors.`}</Text>
            </ReadingSection>
            <CaseStudyBlocks
                data-node-id="1:8344"
                layout="columns"
                items={[
                    {
                        titleId: "1:8345",
                        title: "Design",
                        paragraphs: [
                            {
                                id: "1:8348",
                                text: "Designers could reuse standardized components instead of repeatedly recreating UI elements. Shared patterns and documentation helped maintain consistency while allowing the team to focus more on solving product-specific problems",
                            },
                        ],
                    },
                    {
                        titleId: "1:8346",
                        title: "Development",
                        paragraphs: [
                            {
                                id: "1:8349",
                                text: "Reusable components and detailed specifications reduced the need for repeated clarification between designers and developers. Reviewing implementations in Widgetbook also helped maintain alignment between Figma and production",
                            },
                        ],
                    },
                    {
                        titleId: "1:8347",
                        title: "Organization",
                        paragraphs: [
                            {
                                id: "1:8350",
                                text: "The Design System extended beyond the product team. Psychologists could use existing components to prototype psychometric concepts more independently, reducing their reliance on designers during early exploration",
                            },
                        ],
                    },
                ]}
            />
            <FullWidthSection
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
                <Text
                    variant="body-sm"
                    className="ref-216"
                    data-node-id="1:8353"
                >
                    Illustrative portraits. Testimonials reflect feedback from
                    Welliba team members
                </Text>
            </FullWidthSection>
            <ReadingSection
                className="ref-217"
                data-node-id="1:8354"
                data-name="06 - Reflection"
            >
                <Heading
                    as="h2"
                    variant="heading-2"

                    data-node-id="1:8355"
                >
                    06 - Reflection
                </Heading>
                <Text
                    variant="body-md"

                    data-node-id="1:8356"
                >
                    One of the biggest challenges was introducing a Design
                    System into live products where components had accumulated
                    over time without a shared structure or consistent
                    standards.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8357"
                >{`Many components were interconnected, so improving one could affect other parts of the interface. Updating everything simultaneously wasn't feasible given our design and development capacity.`}</Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8358"
                >
                    For example, I prioritized redesigning the dropdown
                    component because it was used more frequently than the input
                    field. Although both shared similar visual patterns, this
                    meant the input field temporarily retained its original
                    styling until it could also be updated.
                </Text>
                <Text
                    variant="body-md"

                    data-node-id="1:8359"
                >{`This required balancing consistency with practical implementation priorities. I learned that evolving a live product doesn't always mean achieving consistency immediately, but making deliberate decisions about which improvements deliver the greatest value while managing the transition toward a more unified system.`}</Text>
            </ReadingSection>
            <Gallery name="overview" data-name="Explore more" />
            <PresentationRelated id="design-system" />
        </div>
    );
}
