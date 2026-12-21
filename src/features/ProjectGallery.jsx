import React from "react";
import { Grid, Image, Heading, cx } from "@ellie/ui";
import { projects, projectIds } from "../data/projects.js";
import { RouterLink } from "../components/RouterLink.jsx";
export function ProjectCard({ project, featured = false }) {
    return (
        <RouterLink
            className={cx("project", featured && "feature")}
            href={`/${project.id}/`}
            data-token="component.project-card"
        >
            <div className={cx("cover", project.theme)}>
                <Image
                    src={project.asset}
                    alt={project.name + " project preview"}
                />
            </div>
            <div className="project-copy" data-token="layout.project-copy">
                <span className="tag">{project.tag}</span>
                <Heading as="h3">
                    {project.name} <span className="muted">@ Welliba</span>
                </Heading>
                <p>{project.description}</p>
                <span className="link-label">View case study</span>
            </div>
        </RouterLink>
    );
}
export function ProjectGallery({ ids = projectIds, featured }) {
    return (
        <Grid variant="projects">
            {ids.map((id) => (
                <ProjectCard
                    key={id}
                    project={projects[id]}
                    featured={id === featured}
                />
            ))}
        </Grid>
    );
}
