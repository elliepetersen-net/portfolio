import React, { useState } from "react";
import {
    Heading,
    Text,
    Image,
    Frame,
    PortfolioNavigation,
    PortfolioButton,
    PortfolioLinkedInButton,
    PortfolioProjectCard,
    PortfolioGalleryArrow,
} from "@ellie/ui";
import { projects, projectIds } from "../../data/projects.js";
import { ProjectCover } from "./ReferenceControls.jsx";
import { useStudio } from "../../layouts/StudioContext.jsx";
import { LiveThemePanel } from "../live-theme/LiveThemePanel.jsx";
import { ContactForm } from "../ContactForm.jsx";
import { RouterLink } from "../../components/RouterLink.jsx";

const asset = (name) => "/assets/figma/" + name;
const artworks = {
    dashboard: "dashboard-cover.svg",
    "design-system": "ds-cover.svg",
    lounge: "a46256989e3f6a63.png",
};
const descriptions = {
    dashboard:
        "An employer-facing dashboard that collects complex employee experience and psychometric data generated through Lounge and turns it into actionable insights for managers.",
    "design-system": projects["design-system"].description,
    lounge: "An employee-facing experience hub that turns psychometric insights into opportunities for action, while generating meaningful data that helps organisations understand and improve the employee experience (EX) and well-being.",
};
export const portfolioLinks = [
    { id: "home", label: "Home", href: "/" },
    { id: "about", label: "About", href: "/about/" },
    { id: "contact", label: "Contact", href: "/contact/" },
];
export function PresentationNavigation({ route }) {
    const { changeView } = useStudio();
    return (
        <PortfolioNavigation
            logo="/assets/brand/logo.png"
            links={portfolioLinks}
            current={route.id}
            linkComponent={RouterLink}
        ></PortfolioNavigation>
    );
}
export function PortfolioCard({ id }) {
    const p = projects[id];

    return (
        <PortfolioProjectCard
            title={p.name + " @ Welliba GmbH"}
            description={descriptions[id]}
            artwork={
                p.mobileAsset ? (
                    <ProjectCover project={p} />
                ) : (
                    asset(artworks[id])
                )
            }
            href={`/${id}/`}
            className={"figma-card-" + id}
            linkComponent={RouterLink}
        />
    );
}
export function PresentationHome() {
    return (
        <>
            <Frame name="headline" id="headline" className="figma-hero">
                <Heading as="h1">Making complex products feel simple</Heading>
                <Text>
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
                        href="https://www.linkedin.com/in/petersenellie/"
                        icon={asset("52270475a2b467f1.svg")}
                    />
                </div>
            </Frame>
            <Frame
                as="section"
                id="work"
                name="selected-work"
                className="figma-projects"
                aria-label="Selected projects"
            >
                {projectIds.map((id) => (
                    <PortfolioCard key={id} id={id} />
                ))}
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
export function GalleryArrow({ direction, onClick }) {
    return (
        <PortfolioGalleryArrow
            direction={direction === "prev" ? "Previous" : "Next"}
            icon={asset(
                direction === "prev"
                    ? "80e6d816885ed1a9.svg"
                    : "648a0c54556d34dd.svg",
            )}
            onClick={onClick}
        />
    );
}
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
                    <Heading as="h1">About me</Heading>
                    <Text>
                        I'm a senior UX/UI designer from Hong Kong, now based in
                        Lüneburg, Germany. With a background of Digital Media,
                        Creative Media, and Arts &amp; Science, I enjoy
                        combining creative thinking with a structured approach
                        to turn complex problems into simple, meaningful
                        experiences.
                    </Text>
                    <p>
                        <a
                            href="/profile/"
                            style={{ textDecoration: "underline" }}
                        >
                            Portfolio summary
                        </a>
                    </p>
                </div>
            </Frame>
            <Frame
                as="section"
                name="photography"
                id="photography"
                className="figma-about-row figma-about-second"
            >
                <div>
                    <Heading>Photographer</Heading>
                    <Text>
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
                    <GalleryArrow direction="prev" onClick={() => move(-1)} />
                    <GalleryArrow direction="next" onClick={() => move(1)} />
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
                <Heading as="h1">Let's keep in touch</Heading>
                <Text>
                    I am open to any conversations. UX/UI, arts, design, food,
                    and many great jokes.
                </Text>
            </div>
            <ContactForm presentation />
        </Frame>
    );
}
export function PresentationRelated({ id }) {
    return (
        <section className="figma-related">
            <Heading>More Case Studies</Heading>
            <div>
                {projectIds
                    .filter((x) => x !== id)
                    .map((x) => (
                        <RouterLink href={`/${x}/`} key={x}>
                            {projects[x].mobileAsset ? (
                                <ProjectCover project={projects[x]} />
                            ) : (
                                <Image
                                src={asset(artworks[x])}
                                alt={projects[x].name + " preview"}
                            />
                            )}
                            <Heading as="h3">
                                {projects[x].name} @ Welliba GmbH
                            </Heading>
                            <Text>{descriptions[x]}</Text>
                        </RouterLink>
                    ))}
            </div>
        </section>
    );
}
