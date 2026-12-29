import CardStack from "./CardStack.jsx";
import React, { useState } from "react";
import {
    Heading,
    Text,
    Image,
    Frame,
    PortfolioNavigation,
    PortfolioButton,
    PortfolioLinkedInButton,
} from "@ellie/ui";
import { profile } from "../../data/profile.js";
import { projects, projectIds } from "../../data/projects.js";
import { portfolioLinks } from "../../data/route-paths.js";
import { ProjectCover } from "./ReferenceControls.jsx";
import { LiveThemePanel } from "../live-theme/LiveThemePanel.jsx";
import { ContactForm } from "../ContactForm.jsx";
import GalleryArrow from "../../components/GalleryArrow.jsx";
import { RouterLink } from "../../components/RouterLink.jsx";

const asset = (name) => "/assets/figma/" + name;
export function PresentationNavigation({ route }) {
    return (
        <PortfolioNavigation
            logo="/assets/brand/logo.png"
            links={portfolioLinks}
            current={route.id}
            linkComponent={RouterLink}
        />
    );
}
function projectStackItem(id) {
    const p = projects[id];

    return {
        title: p.name,
        artwork: p.asset,
        href: `/${id}/`,
    };
}
export function PresentationHome() {
    return (
        <>
            <Frame name="headline" id="headline" className="figma-hero">
                <div className="figma-hero-copy">
                    <Heading as="h1" variant="heading-1">
                        Making complex products feel simple
                    </Heading>
                    <Text variant="body-lg">
                        I’m Ellie Petersen, a Senior Product Designer combining
                        strategic thinking, design craftsmanship and technical
                        expertise to create intuitive and scalable digital
                        experiences.
                    </Text>
                    <div className="figma-hero-actions">
                        <PortfolioButton
                            href="/assets/resume.pdf"
                            target="_blank"
                            rel="noopener"
                        >
                            Résumé
                        </PortfolioButton>
                        <PortfolioLinkedInButton
                            href={profile.linkedin}
                            icon={asset("52270475a2b467f1.svg")}
                        />
                    </div>
                </div>
                <Frame
                    as="section"
                    id="work"
                    name="selected-work"
                    className="workStack-section"
                    aria-label="Selected projects"
                >
                    <CardStack
                        items={projectIds.map(projectStackItem)}
                        linkComponent={RouterLink}
                    />
                </Frame>
            </Frame>
            <div className="figma-live">
                <LiveThemePanel />
            </div>
        </>
    );
}
const photos = [
    "632a3bae4b0e8bff",
    "febf442126cadc4b",
    "6a413b01ddce99a3",
    "3edda0745861c1fd",
    "5a94c11a557c77d9",
    "5138e20075fb6e7d",
    "7cc3d3c23c54907d",
    "93975c9e8404b7ed",
    "7e8dfcb13dbfd6b3",
    "ab440d83f1ed40d8",
];
export function PresentationAbout() {
    const [index, setIndex] = useState(0);
    const move = (d) =>
        setIndex((i) => (i + d + photos.length) % photos.length);
    return (
        <>
            <Frame
                as="section"
                name="about-intro"
                id="about-intro"
                className="figma-about-row figma-about-first"
            >
                <Image
                    src={asset("4b59e45b0d539e9b.webp")}
                    alt="Ellie Petersen"
                />
                <div>
                    <Heading as="h1" variant="heading-1">
                        About me
                    </Heading>
                    <Text variant="body-lg">
                        I'm a senior UX/UI designer from Hong Kong, now based in
                        Lüneburg, Germany. With a background of Digital Media,
                        Creative Media, and Arts &amp; Science, I enjoy
                        combining creative thinking with a structured approach
                        to turn complex problems into simple, meaningful
                        experiences.
                    </Text>
                </div>
            </Frame>
            <Frame
                as="section"
                name="photography"
                id="photography"
                className="figma-about-row figma-about-second"
            >
                <div>
                    <Heading variant="heading-2">Photographer</Heading>
                    <Text variant="body-lg">
                        I have always been an amateur photographer since I was a
                        kid. One snap and you have that scene forever in your
                        mind.
                    </Text>
                </div>
                <Image
                    src={asset("9c6d702947fcae5f.webp")}
                    alt="Ellie with a film camera"
                />
            </Frame>
            <Frame
                as="section"
                name="photo-gallery"
                className="figma-photo-gallery"
                aria-label="Photography gallery"
            >
                <div className="figma-photo-strip" aria-live="polite">
                    {[-1, 0, 1].map((offset) => (
                        <Image
                            key={offset}
                            src={asset(
                                photos[
                                    (index + offset + photos.length) %
                                        photos.length
                                ] + ".webp",
                            )}
                            alt={
                                offset === 0
                                    ? `Photograph ${index + 1} by Ellie Petersen`
                                    : ""
                            }
                        />
                    ))}
                </div>
                <div className="figma-photo-controls">
                    <GalleryArrow
                        direction="Previous"
                        onClick={() => move(-1)}
                    />
                    <GalleryArrow direction="Next" onClick={() => move(1)} />
                </div>
            </Frame>
        </>
    );
}
export function PresentationContact() {
    return (
        <Frame
            as="section"
            name="contact"
            id="contact-intro"
            className="figma-contact"
        >
            <div>
                <Heading as="h1" variant="heading-1">
                    Let's keep in touch
                </Heading>
                <Text variant="body-lg">
                    I am open to any conversations. UX/UI, arts, design, food,
                    and many great jokes.
                </Text>
            </div>
            <ContactForm />
        </Frame>
    );
}
export function PresentationRelated({ id }) {
    return (
        <section className="figma-related">
            <Heading variant="heading-2">More Case Studies</Heading>
            <div>
                {projectIds
                    .filter((x) => x !== id)
                    .map((x) => (
                        <RouterLink href={`/${x}/`} key={x}>
                            {projects[x].mobileAsset ? (
                                <ProjectCover project={projects[x]} />
                            ) : (
                                <Image
                                    src={projects[x].cover}
                                    alt={projects[x].name + " preview"}
                                />
                            )}
                            <Heading as="h3" variant="heading-3">
                                {projects[x].name} @ Welliba GmbH
                            </Heading>
                            <Text variant="body-md">{projects[x].intro}</Text>
                        </RouterLink>
                    ))}
            </div>
        </section>
    );
}
