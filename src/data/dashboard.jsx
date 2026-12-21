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
                        "Following the development of Lounge, Welliba needed an employer-facing experience that could transform employee data and psychometric insights into meaningful information for managers."
                    }
                </Text>
                <Text>
                    {
                        "When I took over as Product Owner and Lead Designer, the Dashboard provided a basic overview of the Welliba Index, Engagement, Boosters & Blockers, and demographic data, but lacked a clear information architecture. As new metrics and features were introduced, the complexity continued to grow."
                    }
                </Text>
                <Text>
                    {
                        "My focus was twofold: expanding the Dashboard’s analytical capabilities and building a flexible, scalable information architecture that helps managers navigate complex data and make informed decisions."
                    }
                </Text>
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
                        "The original Dashboard was a single-page overview without dedicated navigation or filtering. Through regular meetings with sales and consultants, I collected direct client feedback. The Dashboard was used less than expected; users found it overwhelming, difficult to navigate, and some metrics offered little value for decision-making."
                    }
                </Text>
                <Grid variant={"cards"} columns={3}>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Information overload"}</Heading>
                        <Text>
                            {"Too much unorganised information to process."}
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Limited relevance"}</Heading>
                        <Text>
                            {"Some metrics did not support decision-making."}
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Usability friction"}</Heading>
                        <Text>{"Poor UX contributed to disengagement."}</Text>
                    </Card>
                </Grid>
                <Figure>
                    <Image
                        src={"/assets/dashboard-initial.svg"}
                        alt={"Initial Dashboard design"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Initial Dashboard design"}</figcaption>
                </Figure>
                <Heading as={"h3"}>
                    {"Challenging the initial approach"}
                </Heading>
                <Text>
                    {
                        "I challenged the proposal to display all metrics on a single screen. Working with psychologists who defined the metric categories, we chose progressive disclosure: an overview for overall EX, supported by dedicated dashboards for deeper investigation."
                    }
                </Text>
            </>
        ),
    },
    {
        id: "section-2",
        title: "User journey",
        content: (
            <>
                <Text>
                    {
                        "I developed a representative manager persona based on a real Welliba client scenario. This helped me map the journey from noticing a workforce issue to understanding the data and taking informed action."
                    }
                </Text>
                <Steps>
                    <span>{"Identify issue"}</span>
                    <span>{"Explore metrics"}</span>
                    <span>{"Investigate drivers"}</span>
                    <span>{"Prioritise"}</span>
                    <span>{"Act"}</span>
                </Steps>
            </>
        ),
    },
    {
        id: "section-3",
        title: "From Lounge to Dashboard",
        content: (
            <>
                <Text>
                    <Link as={RouterLink} href={"/lounge/"}>
                        {"Lounge"}
                    </Link>
                    {
                        " helps employees understand their experience and take action. Dashboard translates aggregated employee and psychometric data into organisational insights for managers. The two products form a continuous feedback loop."
                    }
                </Text>
                <Steps>
                    <span>{"Employee experience"}</span>
                    <span>{"Aggregated data"}</span>
                    <span>{"Insight"}</span>
                    <span>{"Management action"}</span>
                </Steps>
                <Figure>
                    <Image
                        src={"/assets/dashboard-overview.webp"}
                        alt={"Dashboard overview"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Dashboard overview"}</figcaption>
                </Figure>
            </>
        ),
    },
    {
        id: "section-4",
        title: "Design process",
        content: (
            <>
                <Grid variant={"cards"} columns={3}>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Information hierarchy"}</Heading>
                        <Text>
                            {
                                "Move from high-level outcomes to underlying drivers and detailed insights."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>
                            {"Progressive investigation"}
                        </Heading>
                        <Text>
                            {
                                "Filtering and progressive disclosure help move from a broad overview into teams and factors."
                            }
                        </Text>
                    </Card>
                    <Card variant={"content"}>
                        <Heading as={"h3"}>{"Data visualisation"}</Heading>
                        <Text>
                            {
                                "Select visualisations based on user questions, using Nivo for consistency."
                            }
                        </Text>
                    </Card>
                </Grid>
                <Heading as={"h3"}>{"From insights to actions"}</Heading>
                <Text>
                    {
                        "Comparison, benchmarking and a manager toolkit give context to help managers prioritise issues and take action."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/dashboard-filter.webp"}
                        alt={"Filtering and deeper investigation"}
                        loading={"lazy"}
                    />
                    <figcaption>
                        {"Filtering and deeper investigation"}
                    </figcaption>
                </Figure>
                <Figure>
                    <Image
                        src={"/assets/dashboard-detail.webp"}
                        alt={"Detailed metrics and drivers"}
                        loading={"lazy"}
                    />
                    <figcaption>{"Detailed metrics and drivers"}</figcaption>
                </Figure>
            </>
        ),
    },
    {
        id: "section-5",
        title: "Feedback & iteration",
        content: (
            <>
                <Text>
                    {
                        "We worked closely with actual Dashboard users throughout development. Feedback on the live product helped identify usability issues, evolving requirements and opportunities for refinement."
                    }
                </Text>
                <Steps>
                    <span>{"Release"}</span>
                    <span>{"Real-world usage"}</span>
                    <span>{"User feedback"}</span>
                    <span>{"Prioritise"}</span>
                    <span>{"Iterate"}</span>
                </Steps>
                <Heading as={"h3"}>
                    {"Turning feedback into action: benchmarking"}
                </Heading>
                <Text>
                    {
                        "Managers could see scores but needed context to understand whether they were good, bad or cause for concern. In response, I introduced benchmarking to provide external reference points and support meaningful interpretation and decision-making."
                    }
                </Text>
                <Figure>
                    <Image
                        src={"/assets/dashboard-benchmark.webp"}
                        alt={"Benchmarking and contextual feedback"}
                        loading={"lazy"}
                    />
                    <figcaption>
                        {"Benchmarking and contextual feedback"}
                    </figcaption>
                </Figure>
            </>
        ),
    },
    {
        id: "section-6",
        title: "Impact",
        content: (
            <>
                <Text>
                    {
                        "Dashboard gave Welliba clients greater visibility into employee experience, helping managers identify patterns, investigate boosters and blockers, and make informed people decisions. Across the broader Welliba employee experience programme, measured outcomes included:"
                    }
                </Text>
                <Grid variant={"metrics"}>
                    <Metric>
                        <b>{"+35"}</b>
                        <span>{"eNPS"}</span>
                    </Metric>
                    <Metric>
                        <b>{"−73%"}</b>
                        <span>{"Absenteeism rate"}</span>
                    </Metric>
                    <Metric>
                        <b>{"−32%"}</b>
                        <span>{"Cost per employee"}</span>
                    </Metric>
                    <Metric>
                        <b>{"+30%"}</b>
                        <span>{"Engagement rate"}</span>
                    </Metric>
                </Grid>
                <Text>
                    <span className={"muted"}>
                        {
                            "These figures describe the broader programme, not an isolated causal effect of the Dashboard redesign."
                        }
                    </span>
                </Text>
            </>
        ),
    },
];
