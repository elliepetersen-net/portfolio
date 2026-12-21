import React from "react";
import { Heading, Image, Frame, cx } from "@ellie/ui";
import { projects, projectIds } from "../data/projects.js";
import { ProjectGallery } from "../features/ProjectGallery.jsx";
import { RouterLink } from "../components/RouterLink.jsx";
export default function CaseStudy({ id, sections }) {
    const project = projects[id];
    return (
        <>
            <Frame className="case-hero" name="case-header">
                <RouterLink className="back" href="/">
                    All projects
                </RouterLink>
                <div className="eyebrow">{project.tag} / Welliba GmbH</div>
                <Heading as="h1">
                    {project.name}
                    <em>.</em>
                </Heading>
                <Heading style={{ marginBottom: 16 }}>
                    {project.subtitle}
                </Heading>
                <p className="intro">{project.description}</p>
                <div className="facts" data-token="group.facts">
                    {[
                        ["Role", project.role],
                        ["Team", project.team],
                        ["Timeline", project.timeline],
                    ].map(([label, value]) => (
                        <div key={label}>
                            <span className="meta">{label}</span>
                            <strong>{value}</strong>
                        </div>
                    ))}
                </div>
                <div
                    className={cx("case-cover", project.theme)}
                    data-token="image.case-cover"
                >
                    <Image
                        src={project.asset}
                        alt={project.name + " project preview"}
                    />
                </div>
            </Frame>
            <div className="case-body">
                <aside className="toc" aria-label="Case study contents">
                    <div className="eyebrow">Contents</div>
                    {sections.map((section) => (
                        <a key={section.id} href={"#" + section.id}>
                            {section.title}
                        </a>
                    ))}
                </aside>
                <article>
                    {sections.map((section) => (
                        <Frame
                            key={section.id}
                            as="section"
                            name="case-section"
                            id={section.id}
                        >
                            <Heading>{section.title}</Heading>
                            {section.content}
                        </Frame>
                    ))}
                </article>
            </div>
            <div className="section-head">
                <Heading>More case studies</Heading>
            </div>
            <ProjectGallery ids={projectIds.filter((key) => key !== id)} />
        </>
    );
}
