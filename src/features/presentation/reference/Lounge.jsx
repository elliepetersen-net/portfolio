import React from "react";
import { PresentationRelated } from "../PresentationPages.jsx";
import {
    SegmentedControl,
    PortfolioGalleryArrow,
    InteractiveArtwork,
} from "../ReferenceControls.jsx";
const imgArrowLeft = "/assets/figma/80e6d816885ed1a9.svg";
const imgArrowRight = "/assets/figma/648a0c54556d34dd.svg";
const imgPortfolioLogo = "/assets/figma/eddea64a489c1485.png";
const imgDefault3 = "/assets/figma/306daea20eed788e.png";
const imgVector = "/assets/figma/6bc8ad51d9ca9cdc.svg";
const imgVector1 = "/assets/figma/f5ba14474aaad5c9.svg";
const imgDefault2 = "/assets/figma/8953cf8ff5a713a8.svg";
const imgVector2 = "/assets/figma/e497dff0520799e5.svg";
const imgFrame2721 = "/assets/figma/7985301b39a629d0.svg";
const imgGroup = "/assets/figma/ebea073e1aa09b02.svg";
const imgGroup1 = "/assets/figma/36aae2eea535c539.svg";
export default function LoungeWellibaGmbH() {
    return (
        <div className="ref-1 reference-case-frame">
            <div
                className="ref-2"
                data-node-id="1:8382"
                data-name="Lounge @ Welliba GmbH"
            >
                <div
                    className="ref-3"
                    data-node-id="1:8383"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="eager"
                            className="ref-221"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
                <h1 className="ref-6" data-node-id="1:8384">
                    Lounge @ Welliba GmbH
                </h1>
                <p className="ref-7" data-node-id="1:8385">
                    An employee-facing experience hub that turns psychometric
                    insights into opportunities for action, while generating
                    meaningful data that helps organisations understand and
                    improve the employee experience (EX) and well-being.
                </p>
            </div>
            <div
                className="ref-222"
                data-node-id="1:8386"
                data-name="01 - Overview & Challenge"
            >
                <h2
                    className="ref-127"
                    data-node-id="1:8387"
                >{`01 - Overview & Challenge`}</h2>
                <p className="ref-10" data-node-id="1:8388">
                    Role
                </p>
                <p
                    className="ref-11"
                    data-node-id="1:8389"
                >{`Product Owner & Lead Designer`}</p>
                <p className="ref-128" data-node-id="1:8390">
                    At Welliba, I worked as Product Owner and Lead Designer on
                    Lounge, an employee-facing experience hub designed to help
                    people better understand their employee experience and take
                    meaningful steps toward improving their wellbeing and
                    professional development.
                </p>
                <p className="ref-13" data-node-id="1:8391">
                    Team
                </p>
                <p className="ref-15" data-node-id="1:8392">
                    2 UX/UI Designers, 5 Frontend Developers, 1 User Tester
                </p>
                <p
                    className="ref-223"
                    data-node-id="1:8393"
                >{`When I took over, an earlier version of Lounge already existed, offering three core features: activities, insights, and resources. As Welliba's product roadmap expanded, the platform needed to accommodate additional features and create a more connected employee experience.`}</p>
                <p className="ref-16" data-node-id="1:8394">
                    Timeline
                </p>
                <p className="ref-224" data-node-id="1:8395">
                    The challenge was to integrate psychometric assessments,
                    personalized insights, activities, resources, polls, and
                    company communications into one intuitive experience.
                    Employees needed to understand what the information meant,
                    recognize what was relevant to them, and know how to take
                    the next step without feeling overwhelmed.
                </p>
                <p className="ref-18" data-node-id="1:8396">
                    02/2024 - 05/2024 (16 weeks)
                </p>
                <p
                    className="ref-133"
                    data-node-id="1:8397"
                >{`At the same time, different organizations had different priorities. A fixed homepage structure couldn't accommodate every client's needs, so the experience needed to balance a clear default information hierarchy with flexible configuration options.`}</p>
                <p className="ref-225" data-node-id="1:8398">
                    My focus was twofold: creating an engaging journey that
                    connected personal insights to meaningful actions, and
                    building a modular homepage that clients could tailor to
                    their business priorities.
                </p>
            </div>
            <div
                className="ref-69"
                data-node-id="1:8399"
                data-name="Comparison"
            >
                <div
                    className="ref-70"
                    data-node-id="1:8400"
                    data-name="Section surface"
                />
                <SegmentedControl
                    className="ref-226"
                    firstLabel="Old"
                    secondLabel="New"
                    group="0"
                />
                <div
                    className="ref-227"
                    data-node-id="1:8402"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <InteractiveArtwork
                            alt=""
                            className="ref-228"
                            src={imgPortfolioLogo}
                            group="0"
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-229"
                data-node-id="1:8405"
                data-name="02 - Discovery"
            >
                <h2 className="ref-155" data-node-id="1:8406">
                    02 - Discovery
                </h2>
                <p
                    className="ref-230"
                    data-node-id="1:8407"
                >{`As Welliba's product roadmap expanded, the psychologists introduced new psychometric concepts and functional requirements for Lounge.`}</p>
                <p className="ref-157" data-node-id="1:8408">
                    A key business objective was to encourage employees to
                    complete Daily Missions regularly. More frequent
                    participation was intended to improve the accuracy and
                    relevance of personalized insights while providing employers
                    with a more continuous, aggregated view of employee
                    experience.
                </p>
                <p className="ref-158" data-node-id="1:8409">
                    Importantly, employers could only access aggregated results,
                    not individual employee responses.
                </p>
                <p className="ref-231" data-node-id="1:8410">
                    Working with these requirements, I identified three main UX
                    challenges:
                </p>
                <p className="ref-232" data-node-id="1:8411">
                    <span className="ref-32">Configurability:</span>
                    <span className="ref-33">{` How could we accommodate an expanding range of features while allowing organizations to tailor Lounge to their priorities?`}</span>
                </p>
                <p className="ref-233" data-node-id="1:8412">
                    <span className="ref-32">Information Clarity:</span>
                    <span className="ref-33">{` How could we organize complex psychometric insights, activities, and text-heavy content without overwhelming employees?`}</span>
                </p>
                <p className="ref-234" data-node-id="1:8413">
                    <span className="ref-32">{`Engagement & Motivation:`}</span>
                    <span className="ref-33">{` How could we encourage employees to complete Daily Missions regularly by making participation meaningful, manageable, and personally relevant?`}</span>
                </p>
                <p
                    className="ref-235"
                    data-node-id="1:8414"
                >{`These challenges shaped my approach to Lounge's information hierarchy, engagement strategy, and modular layout structure.`}</p>
            </div>
            <div
                className="ref-236"
                data-node-id="1:8415"
                data-name="03 - Understanding the User"
            >
                <h2 className="ref-105" data-node-id="1:8416">
                    03 - Understanding the User
                </h2>
                <p
                    className="ref-237"
                    data-node-id="1:8417"
                >{`The principle should be: "Don't tell employees what to do. Give them meaningful ways to engage."`}</p>
            </div>
            <div
                className="ref-238"
                data-node-id="1:8418"
                data-name="Project artwork"
            >
                <div
                    className="ref-239"
                    data-node-id="1:8419"
                    data-name="User Profile"
                >
                    <div className="ref-240" data-node-id="1:8420" />
                    <div
                        className="ref-241"
                        data-node-id="1:8421"
                        data-name="Vector"
                    >
                        <div className="ref-242">
                            <img alt="" className="ref-243" src={imgVector} />
                        </div>
                    </div>
                    <div
                        className="ref-244"
                        data-node-id="1:8422"
                        data-name="Vector"
                    >
                        <div className="ref-245">
                            <img alt="" className="ref-243" src={imgVector1} />
                        </div>
                    </div>
                    <div
                        className="ref-246"
                        data-node-id="1:8423"
                        data-name="Vector"
                    >
                        <div className="ref-245">
                            <img alt="" className="ref-243" src={imgVector1} />
                        </div>
                    </div>
                    <div
                        className="ref-247"
                        data-node-id="1:8424"
                        data-name="Vector"
                    >
                        <div className="ref-245">
                            <img alt="" className="ref-243" src={imgVector1} />
                        </div>
                    </div>
                    <div
                        className="ref-248"
                        data-node-id="1:8425"
                        data-name="profile-pic"
                    >
                        <div className="ref-249" data-node-id="1:8426" />
                        <div
                            className="ref-250"
                            data-node-id="1:8427"
                            data-name="Mask group"
                        >
                            <div
                                className="ref-251"
                                data-node-id="1:8429"
                                style={{ maskImage: `url("${imgDefault2}")` }}
                                data-name="default 2"
                            >
                                <div className="ref-252">
                                    <img
                                        alt=""
                                        className="ref-253"
                                        src={imgDefault3}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="ref-254" data-node-id="1:8430">
                        Laura
                    </p>
                    <p className="ref-255" data-node-id="1:8431">
                        Manager Trainee @ WeSport
                    </p>
                    <div className="ref-256" data-node-id="1:8432">
                        <p className="ref-257" data-node-id="1:8433">
                            Age
                        </p>
                        <p className="ref-258" data-node-id="1:8434">
                            31
                        </p>
                    </div>
                    <div
                        className="ref-259"
                        data-node-id="1:8435"
                        data-name="Vector"
                    >
                        <div className="ref-245">
                            <img alt="" className="ref-243" src={imgVector2} />
                        </div>
                    </div>
                    <div className="ref-260" data-node-id="1:8436">
                        <p className="ref-257" data-node-id="1:8437">
                            Role
                        </p>
                        <p className="ref-258" data-node-id="1:8438">
                            Manager Trainee
                        </p>
                    </div>
                    <div
                        className="ref-261"
                        data-node-id="1:8439"
                        data-name="Vector"
                    >
                        <div className="ref-245">
                            <img alt="" className="ref-243" src={imgVector2} />
                        </div>
                    </div>
                    <div className="ref-262" data-node-id="1:8440">
                        <p className="ref-257" data-node-id="1:8441">
                            Location
                        </p>
                        <p className="ref-258" data-node-id="1:8442">
                            Zurich, Switzerland
                        </p>
                    </div>
                    <div
                        className="ref-263"
                        data-node-id="1:8443"
                        data-name="Vector"
                    >
                        <div className="ref-245">
                            <img alt="" className="ref-243" src={imgVector2} />
                        </div>
                    </div>
                    <div className="ref-264" data-node-id="1:8444">
                        <p className="ref-257" data-node-id="1:8445">
                            Education
                        </p>
                        <p className="ref-258" data-node-id="1:8446">
                            Bachelor of Economics
                        </p>
                    </div>
                    <div
                        className="ref-265"
                        data-node-id="1:8447"
                        data-name="Vector"
                    >
                        <div className="ref-245">
                            <img alt="" className="ref-243" src={imgVector2} />
                        </div>
                    </div>
                    <div className="ref-266" data-node-id="1:8448">
                        <p className="ref-257" data-node-id="1:8449">
                            Personalities
                        </p>
                        <p className="ref-258" data-node-id="1:8450">
                            Ambitious, curious, work-life-balance focused
                        </p>
                    </div>
                    <div className="ref-267" data-node-id="1:8451">
                        <p className="ref-268">
                            Laura is ambitious and would like to progress into a
                            management position. However, she values her
                            work-life balance and worries that advancing her
                            career would require her to invest more time and
                            energy into work.
                        </p>
                        <p className="ref-268">​</p>
                        <p className="ref-269">
                            She needs support in understanding how she can grow
                            professionally and achieve the outcomes expected by
                            WeSport without compromising her personal wellbeing
                            and work-life balance.
                        </p>
                    </div>
                    <div className="ref-270" data-node-id="1:8452">
                        <p className="ref-271" data-node-id="1:8453">
                            Goals
                        </p>
                        <div className="ref-272" data-node-id="1:8454">
                            <div className="ref-197" data-node-id="1:8455">
                                <div className="ref-273" data-node-id="1:8456">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-275" data-node-id="1:8460">
                                    Understand what is expected of her in order
                                    to grow professionally
                                </p>
                            </div>
                            <div className="ref-197" data-node-id="1:8461">
                                <div className="ref-273" data-node-id="1:8462">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-275" data-node-id="1:8466">
                                    Identify areas where she can improve her
                                    performance and development
                                </p>
                            </div>
                            <div className="ref-197" data-node-id="1:8467">
                                <div className="ref-273" data-node-id="1:8468">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-275" data-node-id="1:8472">
                                    Progress in her career without compromising
                                    her work-life balance
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="ref-276" data-node-id="1:8473">
                        <p className="ref-271" data-node-id="1:8474">
                            Frustrations
                        </p>
                        <div className="ref-272" data-node-id="1:8475">
                            <div className="ref-197" data-node-id="1:8476">
                                <div className="ref-273" data-node-id="1:8477">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-275" data-node-id="1:8481">
                                    She is unsure how to progress into a
                                    management position
                                </p>
                            </div>
                            <div className="ref-197" data-node-id="1:8482">
                                <div className="ref-273" data-node-id="1:8483">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-275" data-node-id="1:8487">
                                    Career growth feels like it may require
                                    sacrificing personal wellbeing
                                </p>
                            </div>
                            <div className="ref-197" data-node-id="1:8488">
                                <div className="ref-273" data-node-id="1:8489">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-275" data-node-id="1:8493">
                                    She lacks clear guidance on how to improve
                                    in a sustainable way
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="ref-277" data-node-id="1:8494">
                        <p className="ref-271" data-node-id="1:8495">
                            Needs
                        </p>
                        <div className="ref-272" data-node-id="1:8496">
                            <div className="ref-197" data-node-id="1:8497">
                                <div className="ref-273" data-node-id="1:8498">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-278" data-node-id="1:8502">
                                    <span className="ref-269">{`Clarity: `}</span>
                                    <span className="ref-279">
                                        Understand what growth and success look
                                        like
                                    </span>
                                </p>
                            </div>
                            <div className="ref-197" data-node-id="1:8503">
                                <div className="ref-273" data-node-id="1:8504">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-278" data-node-id="1:8508">
                                    <span className="ref-269">{`Guidance: `}</span>
                                    <span className="ref-279">
                                        Receive support in identifying areas for
                                        improvement
                                    </span>
                                </p>
                            </div>
                            <div className="ref-197" data-node-id="1:8509">
                                <div className="ref-273" data-node-id="1:8510">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-278" data-node-id="1:8514">
                                    <span className="ref-269">{`Relevance: `}</span>
                                    <span className="ref-279">
                                        Focus on actions and insights that
                                        support her career goals
                                    </span>
                                </p>
                            </div>
                            <div className="ref-197" data-node-id="1:8515">
                                <div className="ref-273" data-node-id="1:8516">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgFrame2721}
                                    />
                                </div>
                                <p className="ref-278" data-node-id="1:8520">
                                    <span className="ref-269">{`Balance: `}</span>
                                    <span className="ref-279">
                                        Develop professionally without
                                        compromising wellbeing
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                    <div
                        className="ref-280"
                        data-node-id="1:8521"
                        data-name="quote"
                    >
                        <div className="ref-281" data-node-id="1:8522" />
                        <div
                            className="ref-282"
                            data-node-id="1:8523"
                            data-name="Group"
                        >
                            <img alt="" className="ref-274" src={imgGroup} />
                        </div>
                        <div
                            className="ref-283"
                            data-node-id="1:8526"
                            style={{ containerType: "size" }}
                        >
                            <div className="ref-284">
                                <div className="ref-285" data-name="Group">
                                    <img
                                        alt=""
                                        className="ref-274"
                                        src={imgGroup1}
                                    />
                                </div>
                            </div>
                        </div>
                        <p className="ref-286" data-node-id="1:8529">
                            I want to progress in my career, but not at the cost
                            of my life outside work.
                        </p>
                    </div>
                </div>
            </div>
            <div
                className="ref-287"
                data-node-id="1:8530"
                data-name="Project detail"
            >
                <p
                    className="ref-288"
                    data-node-id="1:8531"
                >{`Based on the internal requirements from Welliba's psychologists, I created a hypothetical employee persona and mapped a potential user journey to explore how employees might navigate Lounge.`}</p>
                <p className="ref-289" data-node-id="1:8532">
                    Rather than treating each feature as an isolated
                    destination, I wanted to create a connected experience that
                    helped employees understand their current situation,
                    participate in activities, and take meaningful next steps.
                </p>
            </div>
            <div
                className="ref-290"
                data-node-id="1:8533"
                data-name="Project artwork"
            >
                <div
                    className="ref-291"
                    data-node-id="1:8534"
                    data-name="Project artwork · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-292"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-293"
                data-node-id="1:8535"
                data-name="Project detail"
            >
                <p className="ref-294" data-node-id="1:8536">
                    The main opportunity I identified was to establish a clear
                    information hierarchy that helped employees understand where
                    they were, what to do next, and why it mattered.
                </p>
                <p className="ref-295" data-node-id="1:8537">
                    I structured the default Lounge experience around five
                    stages:
                </p>
                <p className="ref-296" data-node-id="1:8538">
                    <span className="ref-32">Understand:</span>
                    <span className="ref-33">{` See their current Index score and get an overview of their employee experience.`}</span>
                </p>
                <p className="ref-297" data-node-id="1:8539">
                    <span className="ref-32">Participate:</span>
                    <span className="ref-33">{` Discover activities and Daily Missions that encourage regular engagement.`}</span>
                </p>
                <p className="ref-298" data-node-id="1:8540">
                    <span className="ref-32">Reflect:</span>
                    <span className="ref-33">{` Explore personalized results and insights generated from their participation.`}</span>
                </p>
                <p className="ref-299" data-node-id="1:8541">
                    <span className="ref-32">Take Action:</span>
                    <span className="ref-33">{` Understand what they could do with those insights.`}</span>
                </p>
                <p className="ref-300" data-node-id="1:8542">
                    <span className="ref-32">Explore:</span>
                    <span className="ref-33">{` Access additional resources and content based on their interests.`}</span>
                </p>
                <p
                    className="ref-301"
                    data-node-id="1:8543"
                >{`This progression informed the homepage's default section order and visual hierarchy. By giving each feature its own section, I aimed to make the experience easier to navigate while connecting the features into a coherent journey.`}</p>
                <p className="ref-302" data-node-id="1:8544">
                    The default configuration provided a recommended starting
                    point, while the modular layout allowed client organizations
                    to adjust section order and prominence to reflect their own
                    priorities.
                </p>
                <p className="ref-303" data-node-id="1:8545">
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
                </p>
            </div>
            <div
                className="ref-304"
                data-node-id="1:8546"
                data-name="04 - UX Strategy & Design Decisions"
            >
                <h2
                    className="ref-9"
                    data-node-id="1:8547"
                >{`04 - UX Strategy & Design Decisions`}</h2>
                <p className="ref-12" data-node-id="1:8548">
                    The hub centralizes activities, insights, resources, news,
                    and polls. My main goal was to make these experiences into
                    one coherent journey rather than a collection of separated
                    features.
                </p>
            </div>
            <div
                className="ref-305"
                data-node-id="1:8549"
                data-name="Balancing a Guided Experience with Client Flexibility"
            >
                <h2 className="ref-306" data-node-id="1:8550">
                    Balancing a Guided Experience with Client Flexibility
                </h2>
                <p className="ref-307" data-node-id="1:8551">
                    Balancing a Guided Experience with Client Flexibility
                </p>
                <p className="ref-308" data-node-id="1:8552">
                    One of the key design challenges was creating a homepage
                    that provided a clear journey for employees while
                    accommodating different organizational priorities.
                </p>
                <p className="ref-309" data-node-id="1:8553">
                    I designed a standard Lounge configuration following an
                    F-shaped scanning pattern, guiding employees from their
                    Index score to activities, personalized insights, and
                    relevant next steps.
                </p>
                <p className="ref-310" data-node-id="1:8554">
                    However, different organizations had different priorities.
                    Rather than creating separate homepage designs for each
                    client, I developed a modular layout system where every
                    section supported three widths: one-third, half, and full
                    width.
                </p>
                <p className="ref-311" data-node-id="1:8555">
                    Clients could rearrange sections and adjust their
                    prominence. For example, an organization focusing more on
                    employee insights could place that section at the top of the
                    homepage and give it full width.
                </p>
                <p className="ref-312" data-node-id="1:8556">
                    Designing for Different Layouts and Content Scenarios
                </p>
                <p className="ref-313" data-node-id="1:8557">
                    For each section, I designed content arrangements across all
                    three widths, considering how the presentation should adapt
                    to available space and varying content lengths.
                </p>
                <p className="ref-314" data-node-id="1:8558">
                    For example, a full-width section could display content in a
                    horizontal layout, while narrower sections used more compact
                    arrangements. I also defined variations for different item
                    counts, error state, and empty state.
                </p>
                <p className="ref-315" data-node-id="1:8559">
                    By anticipating these scenarios in advance, clients could
                    change their homepage configuration during a project without
                    requiring new layouts to be designed.
                </p>
                <p className="ref-316" data-node-id="1:8560">
                    Balancing Flexibility with UX Guidance
                </p>
                <p
                    className="ref-317"
                    data-node-id="1:8561"
                >{`While the standard configuration provided a recommended employee journey, clients could customize the layout. Welliba's consultants recommended configurations based on each organ
ization's needs, but the client made the final decision.`}</p>
                <p className="ref-318" data-node-id="1:8562">
                    This introduced a trade-off between flexibility and a
                    consistent user journey. Rather than enforcing a fixed
                    information hierarchy, I designed a reusable structure that
                    could accommodate different configurations while providing a
                    thoughtful default experience.
                </p>
                <div className="ref-319" data-node-id="1:8563">
                    <div
                        className="ref-320"
                        data-node-id="1:8564"
                        data-name="step-1-employee"
                    >
                        <div className="ref-321" data-node-id="1:8565" />
                        <div className="ref-322" data-node-id="1:8566" />
                        <div className="ref-323" data-node-id="1:8567" />
                        <div className="ref-324" data-node-id="1:8568" />
                        <div className="ref-325" data-node-id="1:8569" />
                        <div className="ref-326" data-node-id="1:8570" />
                        <div className="ref-327" data-node-id="1:8571" />
                        <div className="ref-328" data-node-id="1:8572" />
                        <div className="ref-329" data-node-id="1:8573" />
                        <p className="ref-330" data-node-id="1:8574">
                            Employee Journey Prioritized
                        </p>
                        <p className="ref-331" data-node-id="1:8575">
                            <span className="ref-332">{`Bookmarks `}</span>
                            <span className="ref-333">(1/2)</span>
                        </p>
                        <p className="ref-334" data-node-id="1:8576">
                            <span className="ref-332">{`Insights `}</span>
                            <span className="ref-333">(1/2)</span>
                        </p>
                        <p className="ref-335" data-node-id="1:8577">
                            <span className="ref-332">{`What’s New `}</span>
                            <span className="ref-333">(Full Width)</span>
                        </p>
                        <p className="ref-336" data-node-id="1:8578">
                            <span className="ref-332">{`Activities `}</span>
                            <span className="ref-333">(2/3)</span>
                        </p>
                        <p className="ref-337" data-node-id="1:8579">
                            <span className="ref-332">{`Index `}</span>
                            <span className="ref-333">(1/3)</span>
                        </p>
                        <p className="ref-338" data-node-id="1:8580">
                            <span className="ref-332">{`Resources `}</span>
                            <span className="ref-333">(1/3)</span>
                        </p>
                        <p className="ref-339" data-node-id="1:8581">
                            <span className="ref-332">{`Polls `}</span>
                            <span className="ref-333">(1/3)</span>
                        </p>
                        <p className="ref-340" data-node-id="1:8582">
                            <span className="ref-332">{`News `}</span>
                            <span className="ref-333">(1/3)</span>
                        </p>
                        <p className="ref-341" data-node-id="1:8583">
                            Standard Configuration
                        </p>
                    </div>
                    <div
                        className="ref-342"
                        data-node-id="1:8584"
                        data-name="step-1-employee"
                    >
                        <div className="ref-343" data-node-id="1:8585" />
                        <div className="ref-344" data-node-id="1:8586" />
                        <div className="ref-345" data-node-id="1:8587" />
                        <div className="ref-346" data-node-id="1:8588" />
                        <p className="ref-347" data-node-id="1:8589">
                            <span className="ref-332">{`Resources `}</span>
                            <span className="ref-333">(1/3)</span>
                        </p>
                        <p className="ref-348" data-node-id="1:8590">
                            <span className="ref-332">{`Polls `}</span>
                            <span className="ref-333">(1/3)</span>
                        </p>
                        <p className="ref-349" data-node-id="1:8591">
                            <span className="ref-332">{`News `}</span>
                            <span className="ref-333">(1/3)</span>
                        </p>
                        <div className="ref-350" data-node-id="1:8592" />
                        <div className="ref-351" data-node-id="1:8593" />
                        <div className="ref-352" data-node-id="1:8594" />
                        <p className="ref-353" data-node-id="1:8595">
                            Insights Prioritized
                        </p>
                        <p className="ref-354" data-node-id="1:8596">
                            <span className="ref-332">{`Insights `}</span>
                            <span className="ref-333">(Full Width)</span>
                        </p>
                        <p className="ref-355" data-node-id="1:8597">
                            <span className="ref-332">{`Activities `}</span>
                            <span className="ref-333">(1/2)</span>
                        </p>
                        <p className="ref-356" data-node-id="1:8598">
                            <span className="ref-332">{`Index `}</span>
                            <span className="ref-333">(1/2)</span>
                        </p>
                        <p className="ref-357" data-node-id="1:8599">
                            Customized Configuration
                        </p>
                    </div>
                </div>
            </div>
            <div
                className="ref-358"
                data-node-id="1:8600"
                data-name="One Ecosystem, Two Audiences"
            >
                <div
                    className="ref-359"
                    data-node-id="1:8601"
                    data-name="One Ecosystem, Two Audiences · Artwork"
                >
                    <div className="ref-4">
                        <img
                            alt="Project artwork"
                            loading="lazy"
                            className="ref-360"
                            src={imgPortfolioLogo}
                        />
                    </div>
                </div>
                <h2 className="ref-361" data-node-id="1:8602">
                    One Ecosystem, Two Audiences
                </h2>
                <p className="ref-362" data-node-id="1:8603">
                    <span className="ref-64">{`Lounge serves employees, while `}</span>
                    <span className="ref-63">Dashboard</span>
                    <span className="ref-64">{` translates aggregated interactions into organizational insights.`}</span>
                </p>
                <p className="ref-363" data-node-id="1:8604">
                    The connection influenced how I thought about both the
                    individual UX and the data generated through it.
                </p>
            </div>
            <div
                className="ref-364"
                data-node-id="1:8605"
                data-name="Designing for Daily Engagement"
            >
                <h2 className="ref-37" data-node-id="1:8606">
                    Designing for Daily Engagement
                </h2>
                <p className="ref-365" data-node-id="1:8607">
                    Connecting Participation with Personal Value
                </p>
                <p className="ref-52" data-node-id="1:8608">
                    One of the key product objectives was to encourage employees
                    to complete Daily Missions regularly, allowing Lounge to
                    generate more relevant personalized insights over time.
                </p>
                <p className="ref-366" data-node-id="1:8609">
                    The UX challenge was to make participation feel meaningful
                    and give employees a reason to return.
                </p>
                <p className="ref-367" data-node-id="1:8610">
                    Making the Next Step Clear
                </p>
                <p className="ref-368" data-node-id="1:8611">
                    I placed the Index overview and Activities section
                    prominently within the default homepage hierarchy. Employees
                    could immediately see their current score and discover
                    available activities without navigating through multiple
                    pages.
                </p>
                <p className="ref-369" data-node-id="1:8612">
                    Encouraging Habits Through Positive Reinforcement
                </p>
                <p className="ref-370" data-node-id="1:8613">
                    I introduced a Streak Days indicator to encourage employees
                    to build a habit of regular participation.
                </p>
                <p className="ref-371" data-node-id="1:8614">
                    Rather than introducing penalties for breaking a streak, I
                    focused on positive reinforcement. Completing a seven-day
                    streak triggered a playful celebratory animation at the end
                    of an activity, rewarding consistency without adding
                    unnecessary pressure.
                </p>
                <p className="ref-372" data-node-id="1:8615">
                    This was particularly important for a wellbeing-focused
                    product, where motivation should feel encouraging rather
                    than demanding.
                </p>
                <p className="ref-373" data-node-id="1:8616">
                    Closing the Feedback Loop
                </p>
                <p className="ref-374" data-node-id="1:8617">
                    Rather than ending the experience when an activity was
                    completed, I designed a post-activity flow that showed
                    employees how their Index had changed, followed by
                    recommended resources.
                </p>
                <p className="ref-375" data-node-id="1:8618">
                    This connected participation with personal feedback and
                    relevant next steps, helping employees understand the value
                    of their actions.
                </p>
                <p className="ref-376" data-node-id="1:8619">
                    Together, these decisions established an intended engagement
                    loop: discover an activity, participate, reflect on the
                    results, and return to continue making progress.
                </p>
            </div>
            <div
                className="ref-69"
                data-node-id="1:8620"
                data-name="Comparison"
            >
                <div
                    className="ref-70"
                    data-node-id="1:8621"
                    data-name="Section surface"
                />
                <SegmentedControl
                    className="ref-377"
                    firstLabel="Wireframe"
                    secondLabel="High-fiedelity Design"
                    group="1"
                />
                <div
                    className="ref-378"
                    data-node-id="1:8623"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <InteractiveArtwork
                            alt=""
                            className="ref-379"
                            src={imgPortfolioLogo}
                            group="1"
                        />
                    </div>
                </div>
            </div>
            <div
                className="ref-380"
                data-node-id="1:8626"
                data-name="05 - Impact"
            >
                <h2 className="ref-75" data-node-id="1:8627">
                    05 - Impact
                </h2>
            </div>
            <div
                className="ref-381"
                data-node-id="1:8628"
                data-name="Individual Impact"
            >
                <p className="ref-382" data-node-id="1:8629">
                    Individual Impact
                </p>
                <p className="ref-383" data-node-id="1:8630">
                    Organizational Impact
                </p>
                <p className="ref-384" data-node-id="1:8631">
                    Increased engagement with wellbeing activities
                </p>
                <p className="ref-385" data-node-id="1:8632">
                    Better visibility into employee wellbeing
                </p>
                <p className="ref-386" data-node-id="1:8633">
                    Increased self-awareness
                </p>
                <p className="ref-387" data-node-id="1:8634">
                    Identify organisational trends
                </p>
                <p className="ref-388" data-node-id="1:8635">
                    More personalised wellbeing actions
                </p>
                <p className="ref-389" data-node-id="1:8636">
                    Identify potential blockers and boosters
                </p>
                <p className="ref-390" data-node-id="1:8637">
                    Increased participation
                </p>
                <p className="ref-391" data-node-id="1:8638">
                    Understand areas requiring attention
                </p>
                <p className="ref-392" data-node-id="1:8639">
                    Repeat engagement
                </p>
                <p className="ref-393" data-node-id="1:8640">
                    Support data-informed HR / people decisions
                </p>
                <p className="ref-394" data-node-id="1:8641">
                    Track changes over time
                </p>
            </div>
            <div className="ref-395" data-node-id="1:8642" data-name="80-93">
                <p className="ref-109" data-node-id="1:8643">
                    80-93
                </p>
                <p
                    className="ref-110"
                    data-node-id="1:8644"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    ↑30%
                </p>
                <p
                    className="ref-111"
                    data-node-id="1:8645"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    ↑14%
                </p>
                <p
                    className="ref-112"
                    data-node-id="1:8646"
                    style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                    ↓60%
                </p>
                <p className="ref-113" data-node-id="1:8647">
                    Employee Experience
                </p>
                <p className="ref-114" data-node-id="1:8648">
                    Engagement Rate
                </p>
                <p className="ref-115" data-node-id="1:8649">
                    Retention Rate
                </p>
                <p className="ref-396" data-node-id="1:8650">
                    Flight Risk
                </p>
            </div>
            <div
                className="ref-117"
                data-node-id="1:8651"
                data-name="Explore more"
            >
                <PortfolioGalleryArrow className="ref-118" />
                <PortfolioGalleryArrow className="ref-119" direction="Next" />
                <div
                    className="ref-397"
                    data-node-id="1:8654"
                    data-name="Image gallery item"
                >
                    <div className="ref-4">
                        <InteractiveArtwork
                            alt=""
                            className="ref-398"
                            src={imgPortfolioLogo}
                            group="gallery"
                        />
                    </div>
                </div>
            </div>
            <PresentationRelated id="lounge" />
        </div>
    );
}
