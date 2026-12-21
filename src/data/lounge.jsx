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
import { RouterLink } from "../components/RouterLink.jsx";
export default [
    {
        id: "section-0",
        title: "Overview & challenge",
        content: (
            <>
                <Text>
                    {
                        "At Welliba, I worked as Product Owner and Lead Designer on Lounge, an employee-facing experience hub designed to help people understand their employee experience and take meaningful steps towards wellbeing and development."
                    }
                </Text>
                <Text>
                    {
                        "An earlier version offered activities, insights and resources. The growing roadmap introduced assessments, personalised insights, polls and company communications. My focus was creating a connected employee journey and a modular homepage clients could configure around their priorities."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/lounge-before.webp"}
                        alt={"Before the redesign"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Before the redesign"}</figcaption>
                </Figure>
                <Figure>
                    <Image
                        src={"/assets/lounge-after.webp"}
                        alt={"Redesigned Lounge hub"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Redesigned Lounge hub"}</figcaption>
                </Figure>
            </>
        ),
    },
    {
        id: "section-1",
        title: "Discovery",
        content: (
            <>
                <Text>
                    {
                        "The product roadmap introduced new psychometric concepts. Regular Daily Mission participation was intended to make insights more relevant and provide employers with continuous, aggregated results. Employers could not access individual employee responses."
                    }
                </Text>
                <Grid variant={"cards"} columns={3}>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Configurability"}</Heading>
                        <Text>
                            {
                                "Accommodate growing features and different client priorities."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Information clarity"}</Heading>
                        <Text>
                            {
                                "Organise complex content without overwhelming employees."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Engagement"}</Heading>
                        <Text>
                            {
                                "Make participation meaningful, manageable and personally relevant."
                            }
                        </Text>
                    </Card>
                </Grid>
            </>
        ),
    },
    {
        id: "section-2",
        title: "Understanding the user",
        content: (
            <>
                <div className={"callout"}>
                    <Heading as={"h3"}>
                        {
                            "Don’t tell employees what to do. Give them meaningful ways to engage."
                        }
                    </Heading>
                </div>
                <Text>
                    {
                        "Using internal requirements from psychologists, I created a hypothetical employee persona and mapped a potential journey. Rather than treating features as isolated destinations, I designed a coherent flow from understanding the current situation to taking action."
                    }
                </Text>
                <Steps>
                    <span>{"Understand"}</span>
                    <span>{"Participate"}</span>
                    <span>{"Reflect"}</span>
                    <span>{"Take action"}</span>
                    <span>{"Explore"}</span>
                </Steps>
                <Text>
                    {
                        "The default section hierarchy starts with the Index, moves into activities and then personalised results, next steps and resources. The post-activity flow shows changes to the Index and recommends relevant resources, closing the feedback loop."
                    }
                </Text>
            </>
        ),
    },
    {
        id: "section-3",
        title: "UX strategy & design decisions",
        content: (
            <>
                <Heading as={"h3"}>
                    {"Balancing guidance with client flexibility"}
                </Heading>
                <Text>
                    {
                        "I designed a default configuration following an F-shaped scanning pattern, then a modular layout supporting one-third, half and full widths. Clients could reorder sections and adjust prominence without requiring separate designs."
                    }
                </Text>
                <Text>
                    {
                        "For every section I considered content arrangement, varying item counts, long content, error and empty states. Consultants could recommend layouts while clients made the final decision."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/lounge-layout.svg"}
                        alt={"Modular layout and configuration"}
                        loading={"lazy"}
                    />
                    <figcaption>
                        {"Modular layout and configuration"}
                    </figcaption>
                </Figure>
                <Heading as={"h3"}>{"One ecosystem, two audiences"}</Heading>
                <Text>
                    {"Lounge serves employees, while the "}
                    <Link as={RouterLink} href={"/dashboard/"}>
                        {"Dashboard"}
                    </Link>
                    {
                        " translates aggregated interactions into organisational insights."
                    }
                </Text>
                <Heading as={"h3"}>{"Designing for daily engagement"}</Heading>
                <Text>
                    {
                        "The Index and Activities are prominent in the default homepage. A Streak Days indicator uses positive reinforcement rather than penalties. Completing seven days triggered a playful celebration. After activities, users can review changed scores and recommended resources."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/lounge-activity.webp"}
                        alt={"Activity experience"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Activity experience"}</figcaption>
                </Figure>
                <Figure>
                    <Image
                        src={"/assets/lounge-insights.webp"}
                        alt={"Personalised insights"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Personalised insights"}</figcaption>
                </Figure>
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
                        <Heading as={"h3"}>{"Individual"}</Heading>
                        <Text>
                            {
                                "Engagement, self-awareness and more personalised wellbeing actions."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Organisation"}</Heading>
                        <Text>
                            {
                                "Visibility into employee wellbeing, trends and potential blockers."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Decision-making"}</Heading>
                        <Text>
                            {
                                "Data-informed people decisions and the ability to track changes over time."
                            }
                        </Text>
                    </Card>
                </Grid>
                <Grid variant={"metrics"}>
                    <Metric>
                        <b>{"80–93"}</b>
                        <span>{"Employee experience"}</span>
                    </Metric>
                    <Metric>
                        <b>{"+30%"}</b>
                        <span>{"Engagement rate"}</span>
                    </Metric>
                    <Metric>
                        <b>{"+14%"}</b>
                        <span>{"Retention rate"}</span>
                    </Metric>
                    <Metric>
                        <b>{"−60%"}</b>
                        <span>{"Flight risk"}</span>
                    </Metric>
                </Grid>
                <Text>
                    <span className={"muted"}>
                        {
                            "Programme outcomes presented in the original case study."
                        }
                    </span>
                </Text>
            </>
        ),
    },
];
