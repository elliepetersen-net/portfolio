import {
    CaseArtwork,
    ReadingSection,
    SplitSection,
    FullWidthSection,
    OverviewSection,
} from "../CaseStudySection.jsx";
import CaseStudyBlocks from "../CaseStudyBlocks.jsx";
import React from "react";
import { Heading, Text } from "@ellie/ui";
import { projects } from "../../../data/projects.js";
import { PresentationRelated } from "../PresentationPages.jsx";
import {
    DeviceComparison,
    Gallery,
    ProjectCover,
} from "../ReferenceControls.jsx";

export default function DashboardWellibaGmbH() {
    return (
        <div className="ref-1 reference-case-frame">
            <FullWidthSection
                className="ref-2"
                data-node-id="1:8130"
                data-name="Dashboard @ Welliba GmbH"
            >
                <div
                    className="ref-3"
                    data-node-id="1:8131"
                    data-name="Image gallery item"
                >
                    <ProjectCover
                        project={projects.dashboard}
                        className="ref-4"
                        alt="Employee experience dashboard with a score chart and key metrics"
                        loading="eager"
                    />
                </div>
                <Heading as="h1" variant="heading-1" data-node-id="1:8132">
                    Dashboard @ Welliba GmbH
                </Heading>
                <Text variant="body-lg" data-node-id="1:8133">
                    {projects.dashboard.intro}
                </Text>
            </FullWidthSection>
            <OverviewSection
                className="ref-8"
                data-node-id="1:8134"
                data-name="01 - Overview & Challenge"
                title="01 - Overview & Challenge"
                headingProps={{ "data-node-id": "1:8135" }}
                project={projects.dashboard}
            >
                <Text variant="body-md" data-node-id="1:8138">
                    Following the development of Lounge, Welliba needed an
                    employer-facing experience that could transform employee
                    data and psychometric insights into meaningful information
                    for managers.
                </Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8140"
                >{`When I took over as Product Owner and Lead Designer, the Dashboard provided a basic overview of the Welliba Index, Engagement, Boosters & Blockers, and demographic data, but lacked a clear information architecture. As Welliba introduced new EX metrics and features, the amount and complexity of information continued to grow.`}</Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8143"
                >{`My focus was twofold: expanding the Dashboard's analytical capabilities and building a flexible, scalable information architecture that could accommodate an evolving range of metrics while helping managers navigate complex data and make informed decisions.`}</Text>
                <Text variant="body-md" data-node-id="1:8145">
                    Together, Lounge and Dashboard formed a connected product
                    ecosystem:
                </Text>
            </OverviewSection>
            <FullWidthSection
                className="ref-20"
                data-node-id="1:8146"
                data-name="Project artwork"
            >
                <CaseArtwork
                    src="/assets/Connected_Product_Ecosystem 2.svg"
                    alt="Connected product ecosystem from employee experience to actionable insights"
                    width={1490}
                    height={474}
                    data-node-id="1:8147"
                    data-name="Project artwork · Artwork"
                />
            </FullWidthSection>
            <SplitSection
                className="ref-23"
                data-node-id="1:8148"
                data-name="02 - Discovery"
                caption={
                    <Text
                        variant="body-sm"
                        className="ref-35"
                        data-node-id="1:8157"
                    >
                        Initial Dashboard Design
                    </Text>
                }
                artwork={
                    <CaseArtwork
                        src="/assets/Frame 2713.svg"
                        alt="Initial Dashboard design"
                        width={1366}
                        height={1616}
                        data-node-id="1:8149"
                        data-name="02 - Discovery · Artwork"
                    />
                }
                title="02 - Discovery"
                headingProps={{ "data-node-id": "1:8150" }}
            >
                <Text variant="body-md" data-node-id="1:8151">
                    When I took over, the Dashboard was a single-page overview
                    with no dedicated navigation or filtering. With a relatively
                    small client base and a limited set of metrics, this
                    structure had been sufficient for the initial product scope.
                </Text>
                <Text variant="body-md" data-node-id="1:8152">
                    Through regular meetings with the sales and consultant team,
                    I gathered feedback they received directly from clients to
                    understand how the Dashboard was used and where users
                    struggled.
                </Text>
                <Text variant="body-md" data-node-id="1:8153">
                    The feedback revealed that clients used the Dashboard less
                    than expected. Users found it overwhelming and hard to
                    navigate, and some metrics offered little value for
                    decision-making. These frustrations sometimes led users to
                    disengage from the product.
                </Text>
                <Text variant="body-md" data-node-id="1:8154">
                    These findings, combined with the growing complexity of the
                    product, highlighted two fundamental challenges:
                </Text>
                <Text variant="body-md" data-node-id="1:8155">
                    <strong>Scalability</strong>
                    <span>
                        : How could the Dashboard accommodate an expanding range
                        of metrics and features without becoming overwhelming or
                        difficult to navigate?
                    </span>
                </Text>
                <Text variant="body-md" data-node-id="1:8156">
                    <strong>Data Interpretation</strong>
                    <span>
                        : How could we move beyond displaying numbers to helping
                        managers understand what the data means from a business
                        perspective and where action might be needed?
                    </span>
                </Text>
            </SplitSection>
            <ReadingSection
                className="ref-36"
                data-node-id="1:8158"
                data-name="Challenging the Initial Approach"
            >
                <Heading as="h3" variant="heading-3" data-node-id="1:8159">
                    Challenging the Initial Approach
                </Heading>
                <Text variant="body-md" data-node-id="1:8160">
                    As more new metrics were introduced, the psychologists
                    initially proposed displaying all metrics on one screen. I
                    questioned whether this approach would remain manageable as
                    the product continued to grow and suggested exploring how
                    related metrics could be organized into dedicated
                    dashboards.
                </Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8161"
                >{`Working with the psychologist, who defined the metric categories based on their expertise, we chose a progressive disclosure approach: a high-level Overview Dashboard to understand the organization's overall EX, supported by dedicated dashboards for deeper investigation.`}</Text>
                <Text variant="body-md" data-node-id="1:8162">
                    This set the direction for a more flexible, sustainable
                    information architecture that better supports
                    decision-making.
                </Text>
            </ReadingSection>
            <CaseStudyBlocks
                data-node-id="1:8163"
                layout="cards"
                items={[
                    {
                        id: "1:8164",
                        titleId: "1:8167",
                        title: "Information Overload",
                        paragraphs: [
                            {
                                id: "1:8170",
                                text: "Too much unorganized information to process",
                            },
                        ],
                    },
                    {
                        id: "1:8165",
                        titleId: "1:8168",
                        title: "Limited Relevance",
                        paragraphs: [
                            {
                                id: "1:8171",
                                text: "Some metrics didn't support decision-making",
                            },
                        ],
                    },
                    {
                        id: "1:8166",
                        titleId: "1:8169",
                        title: "Usability Friction",
                        paragraphs: [
                            {
                                id: "1:8172",
                                text: "Bad UX contributed to disengagement",
                            },
                        ],
                    },
                ]}
            />
            <ReadingSection
                className="ref-51"
                data-node-id="1:8173"
                data-name="03 - User Journey"
            >
                <Heading as="h2" variant="heading-2" data-node-id="1:8174">
                    03 - User Journey
                </Heading>
                <Text variant="body-md" data-node-id="1:8175">
                    To better understand how managers interact with EX data, I
                    developed a representative user persona based on a real
                    Welliba client scenario.
                </Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8176"
                >{`The persona helped me explore managers' goals, challenges, and decision-making needs, providing a foundation for mapping their journey from identifying workforce issues to taking informed action.`}</Text>
            </ReadingSection>

            <FullWidthSection
                className="ref-56"
                data-node-id="1:8179"
                data-name="Project artwork"
            >
                <CaseArtwork
                    src="/assets/Torsten_UP.svg"
                    alt="User profile of Torsten, a regional lead, with goals, frustrations and needs"
                    width={1132}
                    height={866}
                    data-node-id="1:8180"
                    data-name="Project artwork · Artwork"
                />
            </FullWidthSection>
            <FullWidthSection
                className="ref-53"
                data-node-id="1:8177"
                data-name="Project artwork"
            >
                <CaseArtwork
                    src="/assets/Torsten_UJ.svg"
                    alt="User journey of Torsten in five stages: orient, focus, investigate, interpret and decide"
                    width={1924}
                    height={1016}
                    data-node-id="1:8178"
                    data-name="Project artwork · Artwork"
                />
            </FullWidthSection>
            <ReadingSection
                title="04 - From Lounge to Dashboard"
                headingProps={{ "data-node-id": "1:8182" }}
                data-node-id="1:8181"
                data-name="04 - From Lounge to Dashboard"
            >
                <Heading as="h3" variant="heading-3" data-node-id="1:8183">
                    Two sides of the same employee experience ecosystem
                </Heading>
                <Text variant="body-md" data-node-id="1:8184">
                    <span style={{ color: "var(--figma-heading)" }}>
                        Lounge
                    </span>{" "}
                    helps employees understand their individual experience and
                    take actions toward their desired outcomes.
                </Text>
                <Text variant="body-md" data-node-id="1:8185">
                    Dashboard transforms aggregated employee and psychometric
                    data into organizational insights for managers.
                </Text>
                <Text variant="body-md" data-node-id="1:8186">
                    Together, they create a continuous feedback loop:
                </Text>
                <Text variant="body-md" data-node-id="1:8187">
                    <strong>
                        Employee experience → Data → Insight → Management action
                        → Employee experience
                    </strong>
                </Text>
                <Text variant="body-md" data-node-id="1:8188">
                    Dashboard therefore wasn't designed simply to display more
                    data. Its purpose was to help managers understand what the
                    data means and decide where to focus their attention.
                </Text>
            </ReadingSection>
            <DeviceComparison
                data-node-id="1:8189"
                label="Lounge and Dashboard"
                options={[
                    {
                        label: "Lounge",
                        src: "/assets/Lounge/mood.svg",
                        alt: "Employee experience questions in Lounge",
                    },
                    {
                        label: "Dashboard",
                        src: "/assets/dashboard-overview.webp",
                        alt: "Employer dashboard overview",
                    },
                ]}
            />
            <FullWidthSection
                className="ref-74"
                data-node-id="1:8195"
                data-name="05 - Design Process"
            >
                <Heading as="h2" variant="heading-2" data-node-id="1:8196">
                    05 - Design Process
                </Heading>
            </FullWidthSection>
            <CaseStudyBlocks
                data-node-id="1:8197"
                layout="columns"
                items={[
                    {
                        titleId: "1:8198",
                        title: "Information Hierarchy",
                        paragraphs: [
                            {
                                id: "1:8203",
                                text: "With large amounts of employees and psychometric data, not everything could have equal prominence. We structured information from high-level outcomes to underlying drivers and detailed insights, helping managers quickly identify what requires attention.",
                            },
                        ],
                    },
                    {
                        titleId: "1:8199",
                        title: "Progressive Investigation",
                        paragraphs: [
                            {
                                id: "1:8204",
                                text: "Managers often know something is wrong before they know why. Filtering and progressive disclosure allow them to move from an organizational overview into specific teams, datasets, and factors without being overwhelmed.",
                            },
                        ],
                    },
                    {
                        titleId: "1:8200",
                        title: "Data Visualization",
                        paragraphs: [
                            {
                                id: "1:8202",
                                text: "Visualizations were selected based on the questions users need to answer, not the type of data available. We chose Nivo as the technical foundation for reusable and consistent charts.",
                            },
                        ],
                    },
                    {
                        titleId: "1:8201",
                        title: "From Insights to Actions",
                        paragraphs: [
                            {
                                id: "1:8205",
                                text: "Understanding data alone isn't enough. Features such as comparison, benchmarking, and the manager toolkit provide context to help managers prioritize issues and turn insights into management actions.",
                            },
                        ],
                    },
                ]}
            />
            <ReadingSection
                className="ref-85"
                data-node-id="1:8206"
                data-name="06 - Feedback & Iteration"
            >
                <Heading
                    as="h2"
                    variant="heading-2"
                    data-node-id="1:8207"
                >{`06 - Feedback & Iteration`}</Heading>
                <Text
                    variant="body-md"
                    data-node-id="1:8208"
                >{`Rather than conducting formal usability testing sessions, we worked closely with actual Dashboard users throughout the product's development. Their feedback on the live product helped us identify usability issues, understand evolving requirements, and continuously refine the experience.`}</Text>
                <Text variant="body-md" data-node-id="1:8209">
                    <strong>
                        Release → Real-world usage → User feedback → Identify
                        problems → Prioritize → Iterate → Release
                    </strong>
                </Text>
            </ReadingSection>
            <SplitSection
                className="ref-88"
                data-node-id="1:8210"
                data-name="User Feedback"
                artwork={
                    <CaseArtwork
                        src="/assets/Frame 2712.svg"
                        alt="Dashboard benchmarking example"
                        width={1366}
                        height={1792}
                        data-node-id="1:8211"
                        data-name="User Feedback · Artwork"
                    />
                }
            >
                <Heading as="h3" variant="heading-3" data-node-id="1:8212">
                    User Feedback
                </Heading>
                <Text
                    variant="body-md"
                    data-node-id="1:8213"
                >{`Managers could see their organization's scores, but wanted more context to understand what those numbers actually meant. Questions users needed to answer:`}</Text>
                <Text variant="body-md" data-node-id="1:8214">
                    Is Welliba Index score of 71 good or bad?
                </Text>
                <Text variant="body-md" data-node-id="1:8215">
                    I would like to see how other companies are doing.
                </Text>
                <Text variant="body-md" data-node-id="1:8216">
                    Is there something I should be concerned about?
                </Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8217">
                    Problem Identified
                </Heading>
                <Text variant="body-md" data-node-id="1:8218">
                    Data without context made interpretation difficult and hence
                    hindered the decision-making process.
                </Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8219">
                    Design Process
                </Heading>
                <Text
                    variant="body-md"
                    data-node-id="1:8220"
                >{`Based on feedback from actual users, we introduced benchmarking to provide meaningful external context and help managers evaluate their organization's performance.`}</Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8221">
                    Turning Customer Feedback into Action: Benchmarking
                </Heading>
                <Text variant="body-md" data-node-id="1:8222">
                    During usability testing and interviews with enterprise
                    users, we identified a need for more context when
                    interpreting employee-experience metrics. While the
                    dashboard provided visibility into engagement, satisfaction,
                    and other KPIs, individual scores alone did not always tell
                    users how to evaluate their performance.
                </Text>
                <Text variant="body-md" data-node-id="1:8223">
                    In response, I introduced a benchmarking function to help
                    employers compare results against relevant reference points
                    and better understand where improvements might be needed.
                </Text>
                <Text variant="body-md" data-node-id="1:8224">
                    This iteration shifted the dashboard beyond simply
                    presenting data towards supporting more meaningful
                    interpretation and decision-making.
                </Text>
            </SplitSection>
            <ReadingSection
                className="ref-104"
                data-node-id="1:8225"
                data-name="07 - Impact"
            >
                <Heading as="h2" variant="heading-2" data-node-id="1:8226">
                    07 - Impact
                </Heading>
                <Text
                    variant="body-md"
                    data-node-id="1:8227"
                >{`Dashboard gave Welliba's clients greater visibility into employee experience, helping managers identify organizational patterns, investigate potential boosters and blockers, and make more informed people decisions.`}</Text>
                <Text variant="body-md" data-node-id="1:8228">
                    Across the broader Welliba employee-experience program,
                    measured outcomes included:
                </Text>
            </ReadingSection>
            <CaseStudyBlocks
                data-node-id="1:8229"
                layout="metrics"
                items={[
                    {
                        titleId: "1:8230",
                        title: "+35",
                        paragraphs: [{ id: "1:8234", text: "eNPS" }],
                    },
                    {
                        titleId: "1:8231",
                        title: "↓73%",
                        paragraphs: [
                            { id: "1:8235", text: "Absenteeism Rate" },
                        ],
                    },
                    {
                        titleId: "1:8232",
                        title: "↓32%",
                        paragraphs: [
                            { id: "1:8236", text: "Cost per Employee" },
                        ],
                    },
                    {
                        titleId: "1:8233",
                        title: "↑30%",
                        paragraphs: [{ id: "1:8237", text: "Engagement Rate" }],
                    },
                ]}
            />
            <Gallery
                name="overview"
                data-node-id="1:8238"
                data-name="Explore more"
                frameClass="ref-120"
                frameId="1:8241"
            />
            <PresentationRelated id="dashboard" />
        </div>
    );
}
