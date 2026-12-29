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
import { PresentationRelated } from "../PresentationPages.jsx";
import {
    DeviceComparison,
    DeviceMockup,
    Gallery,
    ProjectCover,
} from "../ReferenceControls.jsx";
import { projects } from "../../../data/projects.js";

export default function LoungeWellibaGmbH() {
    return (
        <div className="ref-1 reference-case-frame">
            <FullWidthSection
                className="ref-2"
                data-node-id="1:8382"
                data-name="Lounge @ Welliba GmbH"
            >
                <div
                    className="ref-3"
                    data-node-id="1:8383"
                    data-name="Image gallery item"
                >
                    <ProjectCover
                        project={projects.lounge}
                        className="ref-4"
                        alt="Lounge home screen with employee activities and insights"
                        loading="eager"
                    />
                </div>
                <Heading as="h1" variant="heading-1" data-node-id="1:8384">
                    Lounge @ Welliba GmbH
                </Heading>
                <Text variant="body-lg" data-node-id="1:8385">
                    {projects.lounge.intro}
                </Text>
            </FullWidthSection>
            <OverviewSection
                className="ref-222"
                data-node-id="1:8386"
                data-name="01 - Overview & Challenge"
                title="01 - Overview & Challenge"
                headingProps={{ "data-node-id": "1:8387" }}
                project={projects.lounge}
            >
                <Text variant="body-md" data-node-id="1:8390">
                    At Welliba, I worked as Product Owner and Lead Designer on
                    Lounge, an employee-facing experience hub designed to help
                    people better understand their employee experience and take
                    meaningful steps toward improving their wellbeing and
                    professional development.
                </Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8393"
                >{`When I took over, an earlier version of Lounge already existed, offering three core features: activities, insights, and resources. As Welliba's product roadmap expanded, the platform needed to accommodate additional features and create a more connected employee experience.`}</Text>
                <Text variant="body-md" data-node-id="1:8395">
                    The challenge was to integrate psychometric assessments,
                    personalized insights, activities, resources, polls, and
                    company communications into one intuitive experience.
                    Employees needed to understand what the information meant,
                    recognize what was relevant to them, and know how to take
                    the next step without feeling overwhelmed.
                </Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8397"
                >{`At the same time, different organizations had different priorities. A fixed homepage structure couldn't accommodate every client's needs, so the experience needed to balance a clear default information hierarchy with flexible configuration options.`}</Text>
                <Text variant="body-md" data-node-id="1:8398">
                    My focus was twofold: creating an engaging journey that
                    connected personal insights to meaningful actions, and
                    building a modular homepage that clients could tailor to
                    their business priorities.
                </Text>
            </OverviewSection>
            <DeviceComparison
                data-node-id="1:8399"
                label="Lounge redesign"
                options={[
                    {
                        label: "Old",
                        src: "/assets/Lounge/lounge-old.svg",
                        alt: "Original Lounge activities page",
                    },
                    {
                        label: "New",
                        src: "/assets/Lounge/lounge.svg",
                        alt: "Redesigned Lounge welcome screen",
                    },
                ]}
            />
            <ReadingSection
                className="ref-229"
                data-node-id="1:8405"
                data-name="02 - Discovery"
            >
                <Heading as="h2" variant="heading-2" data-node-id="1:8406">
                    02 - Discovery
                </Heading>
                <Text
                    variant="body-md"
                    data-node-id="1:8407"
                >{`As Welliba's product roadmap expanded, the psychologists introduced new psychometric concepts and functional requirements for Lounge.`}</Text>
                <Text variant="body-md" data-node-id="1:8408">
                    A key business objective was to encourage employees to
                    complete Daily Missions regularly. More frequent
                    participation was intended to improve the accuracy and
                    relevance of personalized insights while providing employers
                    with a more continuous, aggregated view of employee
                    experience.
                </Text>
                <Text variant="body-md" data-node-id="1:8409">
                    Importantly, employers could only access aggregated results,
                    not individual employee responses.
                </Text>
                <Text variant="body-md" data-node-id="1:8410">
                    Working with these requirements, I identified three main UX
                    challenges:
                </Text>
                <Text variant="body-md" data-node-id="1:8411">
                    <strong>Configurability:</strong>
                    <span>{` How could we accommodate an expanding range of features while allowing organizations to tailor Lounge to their priorities?`}</span>
                </Text>
                <Text variant="body-md" data-node-id="1:8412">
                    <strong>Information Clarity:</strong>
                    <span>{` How could we organize complex psychometric insights, activities, and text-heavy content without overwhelming employees?`}</span>
                </Text>
                <Text variant="body-md" data-node-id="1:8413">
                    <strong>{`Engagement & Motivation:`}</strong>
                    <span>{` How could we encourage employees to complete Daily Missions regularly by making participation meaningful, manageable, and personally relevant?`}</span>
                </Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8414"
                >{`These challenges shaped my approach to Lounge's information hierarchy, engagement strategy, and modular layout structure.`}</Text>
            </ReadingSection>
            <ReadingSection
                className="ref-236"
                data-node-id="1:8415"
                data-name="03 - Understanding the User"
            >
                <Heading as="h2" variant="heading-2" data-node-id="1:8416">
                    03 - Understanding the User
                </Heading>
                <Text
                    variant="body-md"
                    data-node-id="1:8417"
                >{`The principle should be: "Don't tell employees what to do. Give them meaningful ways to engage."`}</Text>
            </ReadingSection>
            <FullWidthSection
                className="ref-238"
                data-node-id="1:8418"
                data-name="Project artwork"
            >
                <CaseArtwork
                    src="/assets/Lounge/Laura_UP.svg"
                    alt="User profile of Laura, a manager trainee, with goals, frustrations and needs"
                    width={1132}
                    height={866}
                    data-node-id="1:8419"
                    data-name="Project artwork · Artwork"
                />
            </FullWidthSection>
            <ReadingSection
                className="ref-287"
                data-node-id="1:8530"
                data-name="Project detail"
            >
                <Text
                    variant="body-md"
                    data-node-id="1:8531"
                >{`Based on the internal requirements from Welliba's psychologists, I created a hypothetical employee persona and mapped a potential user journey to explore how employees might navigate Lounge.`}</Text>
                <Text variant="body-md" data-node-id="1:8532">
                    Rather than treating each feature as an isolated
                    destination, I wanted to create a connected experience that
                    helped employees understand their current situation,
                    participate in activities, and take meaningful next steps.
                </Text>
            </ReadingSection>
            <FullWidthSection
                className="ref-290"
                data-node-id="1:8533"
                data-name="Project artwork"
            >
                <CaseArtwork
                    src="/assets/Lounge/Laura_UJ.svg"
                    alt="User journey of Laura in five stages: need, discover, understand, act and continue"
                    width={1924}
                    height={1016}
                    data-node-id="1:8534"
                    data-name="Project artwork · Artwork"
                />
            </FullWidthSection>
            <ReadingSection
                className="ref-293"
                data-node-id="1:8535"
                data-name="Project detail"
            >
                <Text variant="body-md" data-node-id="1:8536">
                    The main opportunity I identified was to establish a clear
                    information hierarchy that helped employees understand where
                    they were, what to do next, and why it mattered.
                </Text>
                <Text variant="body-md" data-node-id="1:8537">
                    I structured the default Lounge experience around five
                    stages:
                </Text>
                <Text variant="body-md" data-node-id="1:8538">
                    <strong>Understand:</strong>
                    <span>{` See their current Index score and get an overview of their employee experience.`}</span>
                </Text>
                <Text variant="body-md" data-node-id="1:8539">
                    <strong>Participate:</strong>
                    <span>{` Discover activities and Daily Missions that encourage regular engagement.`}</span>
                </Text>
                <Text variant="body-md" data-node-id="1:8540">
                    <strong>Reflect:</strong>
                    <span>{` Explore personalized results and insights generated from their participation.`}</span>
                </Text>
                <Text variant="body-md" data-node-id="1:8541">
                    <strong>Take Action:</strong>
                    <span>{` Understand what they could do with those insights.`}</span>
                </Text>
                <Text variant="body-md" data-node-id="1:8542">
                    <strong>Explore:</strong>
                    <span>{` Access additional resources and content based on their interests.`}</span>
                </Text>
                <Text
                    variant="body-md"
                    data-node-id="1:8543"
                >{`This progression informed the homepage's default section order and visual hierarchy. By giving each feature its own section, I aimed to make the experience easier to navigate while connecting the features into a coherent journey.`}</Text>
                <Text variant="body-md" data-node-id="1:8544">
                    The default configuration provided a recommended starting
                    point, while the modular layout allowed client organizations
                    to adjust section order and prominence to reflect their own
                    priorities.
                </Text>
                <Text variant="body-md" data-node-id="1:8545">
                    I also designed the post-activity experience to provide
                    immediate context and a clear next step. After completing an
                    activity, employees could review changes to their Index,
                    followed by recommended resources related to their
                    experience. This created a feedback loop between
                    participation, personal insights, and further exploration.
                    My intention was to make each activity feel meaningful while
                    encouraging employees to continue engaging with Lounge. The
                    homepage hierarchy and post-activity experience established
                    a connected journey, rather than a collection of separate
                    features.
                </Text>
            </ReadingSection>
            <ReadingSection
                className="ref-304"
                data-node-id="1:8546"
                data-name="04 - UX Strategy & Design Decisions"
            >
                <Heading
                    as="h2"
                    variant="heading-2"
                    data-node-id="1:8547"
                >{`04 - UX Strategy & Design Decisions`}</Heading>
                <Text variant="body-md" data-node-id="1:8548">
                    The hub centralizes activities, insights, resources, news,
                    and polls. My main goal was to make these experiences into
                    one coherent journey rather than a collection of separated
                    features.
                </Text>
            </ReadingSection>
            <SplitSection
                className="ref-305"
                data-node-id="1:8549"
                data-name="Balancing a Guided Experience with Client Flexibility"
                mediaLeft
                artwork={
                    <CaseArtwork
                        src="/assets/lounge-configurations.svg"
                        alt="Two homepage layouts. The standard configuration prioritizes the employee journey, starting with Index and Activities. The customized configuration prioritizes Insights at full width."
                        width={480}
                        height={901}
                    />
                }
                title="Balancing a Guided Experience with Client Flexibility"
                headingProps={{ "data-node-id": "1:8550" }}
            >
                <Text variant="body-md" data-node-id="1:8552">
                    One of the key design challenges was creating a homepage
                    that provided a clear journey for employees while
                    accommodating different organizational priorities.
                </Text>
                <Text variant="body-md" data-node-id="1:8553">
                    I designed a standard Lounge configuration following an
                    F-shaped scanning pattern, guiding employees from their
                    Index score to activities, personalized insights, and
                    relevant next steps.
                </Text>
                <Text variant="body-md" data-node-id="1:8554">
                    However, different organizations had different priorities.
                    Rather than creating separate homepage designs for each
                    client, I developed a modular layout system where every
                    section supported three widths: one-third, half, and full
                    width.
                </Text>
                <Text variant="body-md" data-node-id="1:8555">
                    Clients could rearrange sections and adjust their
                    prominence. For example, an organization focusing more on
                    employee insights could place that section at the top of the
                    homepage and give it full width.
                </Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8556">
                    Designing for Different Layouts and Content Scenarios
                </Heading>
                <Text variant="body-md" data-node-id="1:8557">
                    For each section, I designed content arrangements across all
                    three widths, considering how the presentation should adapt
                    to available space and varying content lengths.
                </Text>
                <Text variant="body-md" data-node-id="1:8558">
                    For example, a full-width section could display content in a
                    horizontal layout, while narrower sections used more compact
                    arrangements. I also defined variations for different item
                    counts, error state, and empty state.
                </Text>
                <Text variant="body-md" data-node-id="1:8559">
                    By anticipating these scenarios in advance, clients could
                    change their homepage configuration during a project without
                    requiring new layouts to be designed.
                </Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8560">
                    Balancing Flexibility with UX Guidance
                </Heading>
                <Text
                    variant="body-md"
                    data-node-id="1:8561"
                >{`While the standard configuration provided a recommended employee journey, clients could customize the layout. Welliba's consultants recommended configurations based on each organization's needs, but the client made the final decision.`}</Text>
                <Text variant="body-md" data-node-id="1:8562">
                    This introduced a trade-off between flexibility and a
                    consistent user journey. Rather than enforcing a fixed
                    information hierarchy, I designed a reusable structure that
                    could accommodate different configurations while providing a
                    thoughtful default experience.
                </Text>
            </SplitSection>
            <SplitSection
                className="ref-358"
                data-node-id="1:8600"
                data-name="One Ecosystem, Two Audiences"
                mediaLeft
                style={{
                    "--case-columns-gap": "var(--space-96)",
                    marginBottom:
                        "calc(var(--space-96) - var(--case-section-gap))",
                }}
                artwork={
                    <DeviceMockup
                        src="/assets/Lounge/insights-3.svg"
                        alt="Lounge activity level insights, comparing an employee with others over seven days"
                        scrollable
                    />
                }
                title="One Ecosystem, Two Audiences"
                headingProps={{ "data-node-id": "1:8602" }}
            >
                <Text variant="body-md" data-node-id="1:8603">
                    <span>{`Lounge serves employees, while `}</span>
                    <span style={{ color: "var(--figma-heading)" }}>
                        Dashboard
                    </span>
                    <span>{` translates aggregated interactions into organizational insights.`}</span>
                </Text>
                <Text variant="body-md" data-node-id="1:8604">
                    The connection influenced how I thought about both the
                    individual UX and the data generated through it.
                </Text>
            </SplitSection>
            <ReadingSection
                className="ref-364"
                data-node-id="1:8605"
                data-name="Designing for Daily Engagement"
            >
                <Heading as="h2" variant="heading-2" data-node-id="1:8606">
                    Designing for Daily Engagement
                </Heading>
                <Heading as="h3" variant="heading-3" data-node-id="1:8607">
                    Connecting Participation with Personal Value
                </Heading>
                <Text variant="body-md" data-node-id="1:8608">
                    One of the key product objectives was to encourage employees
                    to complete Daily Missions regularly, allowing Lounge to
                    generate more relevant personalized insights over time.
                </Text>
                <Text variant="body-md" data-node-id="1:8609">
                    The UX challenge was to make participation feel meaningful
                    and give employees a reason to return.
                </Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8610">
                    Making the Next Step Clear
                </Heading>
                <Text variant="body-md" data-node-id="1:8611">
                    I placed the Index overview and Activities section
                    prominently within the default homepage hierarchy. Employees
                    could immediately see their current score and discover
                    available activities without navigating through multiple
                    pages.
                </Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8612">
                    Encouraging Habits Through Positive Reinforcement
                </Heading>
                <Text variant="body-md" data-node-id="1:8613">
                    I introduced a Streak Days indicator to encourage employees
                    to build a habit of regular participation.
                </Text>
                <Text variant="body-md" data-node-id="1:8614">
                    Rather than introducing penalties for breaking a streak, I
                    focused on positive reinforcement. Completing a seven-day
                    streak triggered a playful celebratory animation at the end
                    of an activity, rewarding consistency without adding
                    unnecessary pressure.
                </Text>
                <Text variant="body-md" data-node-id="1:8615">
                    This was particularly important for a wellbeing-focused
                    product, where motivation should feel encouraging rather
                    than demanding.
                </Text>
                <Heading as="h3" variant="heading-3" data-node-id="1:8616">
                    Closing the Feedback Loop
                </Heading>
                <Text variant="body-md" data-node-id="1:8617">
                    Rather than ending the experience when an activity was
                    completed, I designed a post-activity flow that showed
                    employees how their Index had changed, followed by
                    recommended resources.
                </Text>
                <Text variant="body-md" data-node-id="1:8618">
                    This connected participation with personal feedback and
                    relevant next steps, helping employees understand the value
                    of their actions.
                </Text>
                <Text variant="body-md" data-node-id="1:8619">
                    Together, these decisions established an intended engagement
                    loop: discover an activity, participate, reflect on the
                    results, and return to continue making progress.
                </Text>
            </ReadingSection>
            <DeviceComparison
                data-node-id="1:8620"
                label="Lounge design process"
                options={[
                    {
                        label: "Wireframe",
                        src: "/assets/Lounge/lounge_wireframe.svg",
                        alt: "Lounge activity hub wireframe",
                    },
                    {
                        label: "High-fidelity Design",
                        src: "/assets/Lounge/lounge.svg",
                        alt: "Finished Lounge activity hub",
                    },
                ]}
            />
            <FullWidthSection
                className="ref-380"
                data-node-id="1:8626"
                data-name="05 - Impact"
            >
                <Heading as="h2" variant="heading-2" data-node-id="1:8627">
                    05 - Impact
                </Heading>
            </FullWidthSection>
            <CaseStudyBlocks
                data-node-id="1:8628"
                layout="columns"
                items={[
                    {
                        titleId: "1:8629",
                        title: "Individual Impact",
                        paragraphs: [
                            {
                                id: "1:8631",
                                text: "Increased engagement with wellbeing activities",
                            },
                            { id: "1:8633", text: "Increased self-awareness" },
                            {
                                id: "1:8635",
                                text: "More personalised wellbeing actions",
                            },
                            { id: "1:8637", text: "Increased participation" },
                            { id: "1:8639", text: "Repeat engagement" },
                        ],
                    },
                    {
                        titleId: "1:8630",
                        title: "Organizational Impact",
                        paragraphs: [
                            {
                                id: "1:8632",
                                text: "Better visibility into employee wellbeing",
                            },
                            {
                                id: "1:8634",
                                text: "Identify organisational trends",
                            },
                            {
                                id: "1:8636",
                                text: "Identify potential blockers and boosters",
                            },
                            {
                                id: "1:8638",
                                text: "Understand areas requiring attention",
                            },
                            {
                                id: "1:8640",
                                text: "Support data-informed HR / people decisions",
                            },
                            { id: "1:8641", text: "Track changes over time" },
                        ],
                    },
                ]}
            />
            <CaseStudyBlocks
                data-node-id="1:8642"
                layout="metrics"
                items={[
                    {
                        titleId: "1:8643",
                        title: "80-93",
                        paragraphs: [
                            { id: "1:8647", text: "Employee Experience" },
                        ],
                    },
                    {
                        titleId: "1:8644",
                        title: "↑30%",
                        paragraphs: [{ id: "1:8648", text: "Engagement Rate" }],
                    },
                    {
                        titleId: "1:8645",
                        title: "↑14%",
                        paragraphs: [{ id: "1:8649", text: "Retention Rate" }],
                    },
                    {
                        titleId: "1:8646",
                        title: "↓60%",
                        paragraphs: [{ id: "1:8650", text: "Flight Risk" }],
                    },
                ]}
            />
            <Gallery
                name="overview"
                data-node-id="1:8651"
                data-name="Explore more"
                frameClass="ref-397"
                frameId="1:8654"
            />
            <PresentationRelated id="lounge" />
        </div>
    );
}
