import React from "react";
import { PresentationRelated } from "../PresentationPages.jsx";
import {
    SegmentedControl,
    PortfolioGalleryArrow,
    InteractiveArtwork,
} from "../ReferenceControls.jsx";
const imgArrowLeft = "/assets/figma/80e6d816885ed1a9.svg";
const imgArrowRight = "/assets/figma/648a0c54556d34dd.svg";
const imgPortfolioLogo = "/assets/figma/b452a341c0a7e6c8.png";
export default function DashboardWellibaGmbH() {
    return (
        <div className="ref-1 reference-case-frame">
            <div
                className="ref-2"
                data-node-id="1:8130"
                data-name="Dashboard @ Welliba GmbH"
            >
                <div
                    className="ref-3"
                    data-node-id="1:8131"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="eager"
                            className="ref-5"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
                <h1 className="ref-6" data-node-id="1:8132">
                    Dashboard @ Welliba GmbH
                </h1>
                <p className="ref-7" data-node-id="1:8133">
                    An employer-facing dashboard that collects complex employee
                    experience and psychometric data generated through Lounge
                    and turns it into actionable insights for managers.
                </p>
            </div>
            <div
                className="ref-8"
                data-node-id="1:8134"
                data-name="01 - Overview & Challenge"
            >
                <h2
                    className="ref-9"
                    data-node-id="1:8135"
                >{`01 - Overview & Challenge`}</h2>
                <p className="ref-10" data-node-id="1:8136">
                    Role
                </p>
                <p
                    className="ref-11"
                    data-node-id="1:8137"
                >{`Product Owner & Lead Designer`}</p>
                <p className="ref-12" data-node-id="1:8138">
                    Following the development of Lounge, Welliba needed an
                    employer-facing experience that could transform employee
                    data and psychometric insights into meaningful information
                    for managers.
                </p>
                <p className="ref-13" data-node-id="1:8139">
                    Team
                </p>
                <p
                    className="ref-14"
                    data-node-id="1:8140"
                >{`When I took over as Product Owner and Lead Designer, the Dashboard provided a basic overview of the Welliba Index, Engagement, Boosters & Blockers, and demographic data, but lacked a clear information architecture. As Welliba introduced new EX metrics and features, the amount and complexity of information continued to grow.`}</p>
                <p className="ref-15" data-node-id="1:8141">
                    2 UX/UI Designers, 5 Frontend Developers, 1 User Tester
                </p>
                <p className="ref-16" data-node-id="1:8142">
                    Timeline
                </p>
                <p
                    className="ref-17"
                    data-node-id="1:8143"
                >{`My focus was twofold: expanding the Dashboard's analytical capabilities and building a flexible, scalable information architecture that could accommodate an evolving range of metrics while helping managers navigate complex data and make informed decisions.`}</p>
                <p className="ref-18" data-node-id="1:8144">
                    07/2023 - 09/2026
                </p>
                <p className="ref-19" data-node-id="1:8145">
                    Together, Lounge and Dashboard formed a connected product
                    ecosystem:
                </p>
            </div>
            <div
                className="ref-20"
                data-node-id="1:8146"
                data-name="Project artwork"
            >
                <div
                    className="ref-21"
                    data-node-id="1:8147"
                    data-name="Project artwork · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-22"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-23"
                data-node-id="1:8148"
                data-name="02 - Discovery"
            >
                <div
                    className="ref-24"
                    data-node-id="1:8149"
                    data-name="02 - Discovery · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-25"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
                <h2 className="ref-26" data-node-id="1:8150">
                    02 - Discovery
                </h2>
                <p className="ref-27" data-node-id="1:8151">
                    When I took over, the Dashboard was a single-page overview
                    with no dedicated navigation or filtering. With a relatively
                    small client base and a limited set of metrics, this
                    structure had been sufficient for the initial product scope.
                </p>
                <p className="ref-28" data-node-id="1:8152">
                    Through regular meetings with the sales and consultant team,
                    I gathered feedback they received directly from clients to
                    understand how the Dashboard was used and where users
                    struggled.
                </p>
                <p className="ref-29" data-node-id="1:8153">
                    The feedback revealed that clients used the Dashboard less
                    than expected. Users found it overwhelming and hard to
                    navigate, and some metrics offered little value for
                    decision-making. These frustrations sometimes led users to
                    disengage from the product.
                </p>
                <p className="ref-30" data-node-id="1:8154">
                    These findings, combined with the growing complexity of the
                    product, highlighted two fundamental challenges:
                </p>
                <p className="ref-31" data-node-id="1:8155">
                    <span className="ref-32">Scalability</span>
                    <span className="ref-33">
                        : How could the Dashboard accommodate an expanding range
                        of metrics and features without becoming overwhelming or
                        difficult to navigate?
                    </span>
                </p>
                <p className="ref-34" data-node-id="1:8156">
                    <span className="ref-32">Data Interpretation</span>
                    <span className="ref-33">
                        : How could we move beyond displaying numbers to helping
                        managers understand what the data means from a business
                        perspective and where action might be needed?
                    </span>
                </p>
                <p className="ref-35" data-node-id="1:8157">
                    Initial Dashboard Design
                </p>
            </div>
            <div
                className="ref-36"
                data-node-id="1:8158"
                data-name="Challenging the Initial Approach"
            >
                <h2 className="ref-37" data-node-id="1:8159">
                    Challenging the Initial Approach
                </h2>
                <p className="ref-38" data-node-id="1:8160">
                    As more new metrics were introduced, the psychologists
                    initially proposed displaying all metrics on one screen. I
                    questioned whether this approach would remain manageable as
                    the product continued to grow and suggested exploring how
                    related metrics could be organized into dedicated
                    dashboards.
                </p>
                <p
                    className="ref-39"
                    data-node-id="1:8161"
                >{`Working with the psychologist, who defined the metric categories based on their expertise, we chose a progressive disclosure approach: a high-level Overview Dashboard to understand the organization's overall EX, supported by dedicated dashboards for deeper investigation.`}</p>
                <p className="ref-40" data-node-id="1:8162">
                    This set the direction for a more flexible, sustainable
                    information architecture that better supports
                    decision-making.
                </p>
            </div>
            <div
                className="ref-41"
                data-node-id="1:8163"
                data-name="Information Overload"
            >
                <div
                    className="ref-42"
                    data-node-id="1:8164"
                    data-name="Section surface"
                />
                <div
                    className="ref-43"
                    data-node-id="1:8165"
                    data-name="Section surface"
                />
                <div
                    className="ref-44"
                    data-node-id="1:8166"
                    data-name="Section surface"
                />
                <h2 className="ref-45" data-node-id="1:8167">
                    Information Overload
                </h2>
                <h2 className="ref-46" data-node-id="1:8168">
                    Limited Relevance
                </h2>
                <h2 className="ref-47" data-node-id="1:8169">
                    Usability Friction
                </h2>
                <p className="ref-48" data-node-id="1:8170">
                    Too much unorganized information to process
                </p>
                <p
                    className="ref-49"
                    data-node-id="1:8171"
                >{`Some metrics didn't support decision-making`}</p>
                <p className="ref-50" data-node-id="1:8172">
                    Bad UX contributed to disengagement
                </p>
            </div>
            <div
                className="ref-51"
                data-node-id="1:8173"
                data-name="03 - User Journey"
            >
                <h2 className="ref-37" data-node-id="1:8174">
                    03 - User Journey
                </h2>
                <p className="ref-38" data-node-id="1:8175">
                    To better understand how managers interact with EX data, I
                    developed a representative user persona based on a real
                    Welliba client scenario.
                </p>
                <p
                    className="ref-52"
                    data-node-id="1:8176"
                >{`The persona helped me explore managers' goals, challenegs, and decision-making needs, providing a foundation for mapping their journey from identifying workforce issues to taing informed action.`}</p>
            </div>
            <div
                className="ref-53"
                data-node-id="1:8177"
                data-name="Project artwork"
            >
                <div
                    className="ref-54"
                    data-node-id="1:8178"
                    data-name="Project artwork · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-55"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-56"
                data-node-id="1:8179"
                data-name="Project artwork"
            >
                <div
                    className="ref-57"
                    data-node-id="1:8180"
                    data-name="Project artwork · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-58"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-59"
                data-node-id="1:8181"
                data-name="04 - From Lounge to Dashboard"
            >
                <h2 className="ref-60" data-node-id="1:8182">
                    04 - From Lounge to Dashboard
                </h2>
                <p className="ref-61" data-node-id="1:8183">
                    Two sides of the same employee experience ecosystem
                </p>
                <p className="ref-62" data-node-id="1:8184">
                    <span className="ref-63">Lounge</span>
                    <span className="ref-64">{` helps employees understand their individual experience and take actions toward their desired outcomes.`}</span>
                </p>
                <p className="ref-65" data-node-id="1:8185">
                    Dashboard transforms aggregated employee and psychometric
                    data into organizational insights for managers.
                </p>
                <p className="ref-66" data-node-id="1:8186">
                    Together, they create a continuous feedback loop:
                </p>
                <p
                    className="ref-67"
                    data-node-id="1:8187"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    Employee experience → Data → Insight → Management action →
                    Employee experience
                </p>
                <p
                    className="ref-68"
                    data-node-id="1:8188"
                >{`Dashboard therefore wasn't designed simply to display more data. Its purpose was to help managers understand what the data means and decide where to focus their attention.`}</p>
            </div>
            <div
                className="ref-69"
                data-node-id="1:8189"
                data-name="Comparison"
            >
                <div
                    className="ref-70"
                    data-node-id="1:8190"
                    data-name="Section surface"
                />
                <SegmentedControl className="ref-71" group="0" />
                <div
                    className="ref-72"
                    data-node-id="1:8192"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <InteractiveArtwork
                            alt=""
                            className="ref-73"
                            src={imgPortfolioLogo}
                            group="0"
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-74"
                data-node-id="1:8195"
                data-name="05 - Design Process"
            >
                <h2 className="ref-75" data-node-id="1:8196">
                    05 - Design Process
                </h2>
            </div>
            <div
                className="ref-76"
                data-node-id="1:8197"
                data-name="Information Hierarchy"
            >
                <p className="ref-77" data-node-id="1:8198">
                    Information Hierarchy
                </p>
                <p className="ref-78" data-node-id="1:8199">
                    Progressive Investigation
                </p>
                <p className="ref-79" data-node-id="1:8200">
                    Data Visualization
                </p>
                <p className="ref-80" data-node-id="1:8201">
                    From Insights to Actions
                </p>
                <p className="ref-81" data-node-id="1:8202">
                    Visualizations were selected based on the questions users
                    need to answer, not the type of data available. We chose
                    Nivo as the technical foundation for reusable and consistent
                    charts.
                </p>
                <p className="ref-82" data-node-id="1:8203">
                    With large amounts of employees and psychometric data, not
                    everything could have equal prominence. We structured
                    information from high-level outcomes to underlying drivers
                    and detailed insights, helping managers quickly identify
                    what requires attention.
                </p>
                <p className="ref-83" data-node-id="1:8204">
                    Managers often know something is wrong before they know why.
                    Filtering and progressive disclosure allow them to move from
                    an organizational overview into specific teams, datasets,
                    and factors without being overwhelmed.
                </p>
                <p
                    className="ref-84"
                    data-node-id="1:8205"
                >{`Understanding data alone isn't enough. Features such as comparison, benchmarking, and the manager toolkit provide context to help managers prioritize issues and turn insights into management actions.`}</p>
            </div>
            <div
                className="ref-85"
                data-node-id="1:8206"
                data-name="06 - Feedback & Iteration"
            >
                <h2
                    className="ref-60"
                    data-node-id="1:8207"
                >{`06 - Feedback & Iteration`}</h2>
                <p
                    className="ref-86"
                    data-node-id="1:8208"
                >{`Rather than conducting formal usability testing sessions, we worked closely with actual Dashboard users throughout the product's development. Their feedback on the live product helped us identify usability issues, understand evolving requirements, and continuously refine the experience.`}</p>
                <p
                    className="ref-87"
                    data-node-id="1:8209"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    Release → Real-world usage → User feedback → Identify
                    problems → Prioritize → Iterate → Release
                </p>
            </div>
            <div
                className="ref-88"
                data-node-id="1:8210"
                data-name="User Feedback"
            >
                <div
                    className="ref-89"
                    data-node-id="1:8211"
                    data-name="User Feedback · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-90"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
                <h2 className="ref-91" data-node-id="1:8212">
                    User Feedback
                </h2>
                <p
                    className="ref-92"
                    data-node-id="1:8213"
                >{`Managers could see their organization's scores, but wanted more context to understand what those numbers actually meant. Questions users needed to answer:`}</p>
                <p className="ref-93" data-node-id="1:8214">
                    Is Welliba Index score of 71 good or bad?
                </p>
                <p className="ref-94" data-node-id="1:8215">
                    I would like to see how other companies are doing.
                </p>
                <p className="ref-95" data-node-id="1:8216">
                    Is there something I should be concerned about?
                </p>
                <h2 className="ref-96" data-node-id="1:8217">
                    Problem Identified
                </h2>
                <p className="ref-97" data-node-id="1:8218">
                    Data without context made interpretation difficult and hence
                    hindered the decision-making process.
                </p>
                <h2 className="ref-98" data-node-id="1:8219">
                    Design Process
                </h2>
                <p
                    className="ref-99"
                    data-node-id="1:8220"
                >{`Based on feedback from actual users, we introduced benchmarking to provide meaningful external context and help managers evaluate their organization's performance.`}</p>
                <h2 className="ref-100" data-node-id="1:8221">
                    Turning Customer Feedback into Action: Benchmarking
                </h2>
                <p className="ref-101" data-node-id="1:8222">
                    During usability testing and interviews with enterprise
                    users, we identified a need for more context when
                    interpreting employee-experience metrics. While the
                    dashboard provided visibility into engagement, satisfaction,
                    and other KPIs, individual scores alone did not always tell
                    users how to evaluate their performance.
                </p>
                <p className="ref-102" data-node-id="1:8223">
                    In response, I introduced a benchmarking function to help
                    employers compare results against relevant reference points
                    and better understand where improvements might be needed.
                </p>
                <p className="ref-103" data-node-id="1:8224">
                    This iteration shifted the dashboard beyond simply
                    presenting data towards supporting more meaningful
                    interpretation and decision-making.
                </p>
            </div>
            <div
                className="ref-104"
                data-node-id="1:8225"
                data-name="07 - Impact"
            >
                <h2 className="ref-105" data-node-id="1:8226">
                    07 - Impact
                </h2>
                <p
                    className="ref-106"
                    data-node-id="1:8227"
                >{`Dashboard gave Welliba's clients greater visibility into employee experience, helping managers identify organizational patterns, investigate potential boosters and blockers, and make more informed people decisions.`}</p>
                <p className="ref-107" data-node-id="1:8228">
                    Across the broader Welliba employee-experience program,
                    measured outcomes included:
                </p>
            </div>
            <div className="ref-108" data-node-id="1:8229" data-name="+35">
                <p className="ref-109" data-node-id="1:8230">
                    +35
                </p>
                <p
                    className="ref-110"
                    data-node-id="1:8231"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    ↓73%
                </p>
                <p
                    className="ref-111"
                    data-node-id="1:8232"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    ↓32%
                </p>
                <p
                    className="ref-112"
                    data-node-id="1:8233"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    ↑30%
                </p>
                <p className="ref-113" data-node-id="1:8234">
                    eNPS
                </p>
                <p className="ref-114" data-node-id="1:8235">
                    Absenteeism Rate
                </p>
                <p className="ref-115" data-node-id="1:8236">
                    Cost per Employee
                </p>
                <p className="ref-116" data-node-id="1:8237">
                    Engagement Rate
                </p>
            </div>
            <div
                className="ref-117"
                data-node-id="1:8238"
                data-name="Explore more"
            >
                <PortfolioGalleryArrow className="ref-118" />
                <PortfolioGalleryArrow className="ref-119" direction="Next" />
                <div
                    className="ref-120"
                    data-node-id="1:8241"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <InteractiveArtwork
                            alt=""
                            className="ref-121"
                            src={imgPortfolioLogo}
                            group="gallery"
                        />
                    </div>
                </div>
            </div>
            <PresentationRelated id="dashboard" />
        </div>
    );
}
