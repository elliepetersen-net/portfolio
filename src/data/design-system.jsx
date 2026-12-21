import React from "react";
import {
    Button,
    Link,
    Heading,
    Text,
    Card,
    Grid,
    Metric,
    Steps,
    Image,
    Figure,
    Frame,
    TokenValue,
} from "@ellie/ui";
export default [
    {
        id: "section-0",
        title: "Overview & challenge",
        content: (
            <>
                <Text>
                    {
                        "At Welliba, I worked as Product Owner and Lead Designer, leading three designers across Lounge, Dashboard and Admin. Without a shared design system, UI elements were repeatedly created from scratch, resulting in inconsistent user experiences, duplicated frontend components and increased maintenance efforts."
                    }
                </Text>
                <Text>
                    {
                        "Each product had distinct user needs and interaction patterns. I initiated and led the development of a company-wide design system from audit through implementation and adoption, balancing shared standards with the flexibility each product required."
                    }
                </Text>
                <Text>
                    {
                        "My goal was a shared foundation of reusable components, design tokens and clear documentation that streamlined collaboration between designers, developers and psychologists."
                    }
                </Text>
            </>
        ),
    },
    {
        id: "section-1",
        title: "Discovery & audit",
        content: (
            <>
                <Text>
                    {
                        "I manually audited screens across all three products, captured screenshots of existing components and consolidated them into a Figma file. Categorising components revealed variations and duplication, including 11 visually different button styles without meaningful functional distinctions."
                    }
                </Text>
                <Grid variant={"cards"} columns={3}>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Inconsistency"}</Heading>
                        <Text>
                            {"Duplicated patterns and unnecessary variations."}
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Maintenance"}</Heading>
                        <Text>
                            {
                                "Different interpretations across design and development."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Flexibility"}</Heading>
                        <Text>
                            {
                                "Product-specific requirements needed to coexist with shared UI."
                            }
                        </Text>
                    </Card>
                </Grid>
                <Figure>
                    <Image
                        src={"/assets/ds-audit.svg"}
                        alt={"Audit of existing components"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Audit of existing components"}</figcaption>
                </Figure>
            </>
        ),
    },
    {
        id: "section-2",
        title: "Strategy & architecture",
        content: (
            <>
                <Heading as={"h3"}>
                    {"Benchmarking & guiding principles"}
                </Heading>
                <Text>
                    {
                        "I benchmarked Carbon, Primer and Spotify for component architecture, accessibility, token structure, documentation and theming. Rather than copying a system, I selected principles that met Welliba’s requirements."
                    }
                </Text>
                <Heading as={"h3"}>
                    {
                        "Standardise what can be shared. Specialise only when necessary."
                    }
                </Heading>
                <Text>
                    {
                        "I structured the system into common foundations, global components and product-specific libraries for Lounge, Dashboard and Admin. A product-specific component can be promoted to the global library when it becomes relevant elsewhere."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/ds-architecture.svg"}
                        alt={"Design system architecture"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Design system architecture"}</figcaption>
                </Figure>
                <Heading as={"h3"}>
                    {"Design token architecture & theming"}
                </Heading>
                <Text>
                    {
                        "Primitive tokens define systematic scales; semantic tokens describe intended roles. Separate brand and status palettes preserve functional feedback while supporting client branding. A non-configurable accent palette supports psychometric content and data visualisations, with colour priority based on distinguishability."
                    }
                </Text>
                <Text>
                    {
                        "Colour scales were evaluated in light and dark contexts, and shades adjusted where necessary for readability."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/ds-tokens.svg"}
                        alt={"Token architecture and theming"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Token architecture and theming"}</figcaption>
                </Figure>
            </>
        ),
    },
    {
        id: "section-3",
        title: "Building the system",
        content: (
            <>
                <Heading as={"h3"}>{"Component development"}</Heading>
                <Text>
                    {
                        "I consolidated inconsistent patterns into reusable components with defined variants, properties and interaction states. The button family uses primary, secondary and tertiary action hierarchy, with default, hover, pressed, highlighted, disabled and error states."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/ds-frame1.webp"}
                        alt={"Component library"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Component library"}</figcaption>
                </Figure>
                <Heading as={"h3"}>{"Typography & accessibility"}</Heading>
                <Text>
                    {
                        "Shared typography uses the same family across web and native applications, with platform-specific sizes and weights. I targeted WCAG AAA contrast for text and AA contrast for essential graphics and icons, evaluating combinations across light and dark themes."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/ds-frame2.webp"}
                        alt={"Typography and design foundations"}
                        loading={"lazy"}
                    />
                    <figcaption>
                        {"Typography and design foundations"}
                    </figcaption>
                </Figure>
                <Heading as={"h3"}>{"Component documentation"}</Heading>
                <Text>
                    {
                        "I established a Figma documentation template covering purpose, usage, properties, anatomy, behaviour, edge cases and examples, adapting the depth to component complexity."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/ds-frame3.webp"}
                        alt={"Documentation and component references"}
                        loading={"lazy"}
                    />
                    <figcaption>
                        {"Documentation and component references"}
                    </figcaption>
                </Figure>
                <Heading as={"h3"}>{"Governance & collaboration"}</Heading>
                <Text>
                    {
                        "I owned component review, approval and prioritisation based on frequency, practical value and team capacity. I introduced status tracking in Figma, prepared refinement tickets and reviewed responsive implementation in Widgetbook."
                    }
                </Text>
                <Steps>
                    <span>{"Request"}</span>
                    <span>{"Prioritise"}</span>
                    <span>{"Design & document"}</span>
                    <span>{"Review"}</span>
                    <span>{"Implement"}</span>
                    <span>{"QA"}</span>
                </Steps>
            </>
        ),
    },
    {
        id: "section-4",
        title: "Impact",
        content: (
            <>
                <Grid variant={"cards"} columns={3}>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Design"}</Heading>
                        <Text>
                            {
                                "Reusable components freed designers to focus on product-specific problems."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Development"}</Heading>
                        <Text>
                            {
                                "Detailed specs and Widgetbook review reduced repeated clarification and improved alignment."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Organisation"}</Heading>
                        <Text>
                            {
                                "Psychologists could prototype concepts using existing components more independently."
                            }
                        </Text>
                    </Card>
                </Grid>
                <Figure>
                    <Image
                        src={"/assets/ds-frame4.webp"}
                        alt={"Design system in practice"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Design system in practice"}</figcaption>
                </Figure>
            </>
        ),
    },
    {
        id: "section-5",
        title: "Reflection",
        content: (
            <>
                <Text>
                    {
                        "Introducing a design system into live products required navigating dependencies and limited design and development capacity. For example, I prioritised updating dropdowns because they were used more frequently than inputs, even though the input temporarily retained its old style."
                    }
                </Text>
                <Text>
                    {
                        "I learned that evolving a live product does not always mean achieving consistency immediately. It means making deliberate decisions about which improvements deliver the greatest value while managing the transition toward a unified system."
                    }
                </Text>
            </>
        ),
    },
];
