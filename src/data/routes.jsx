import { projects } from "./projects.js";
import { routePaths, showSystemPage } from "./route-paths.js";

// Hidden pages can still be opened by address in development.
export const systemPageAvailable = showSystemPage || import.meta.env.DEV;

const caseLayers = {
    dashboard: [
        { id: "section-0", title: "Overview & challenge" },
        { id: "section-1", title: "Discovery" },
        { id: "section-2", title: "User journey" },
        { id: "section-3", title: "From Lounge to Dashboard" },
        { id: "section-4", title: "Design process" },
        { id: "section-5", title: "Feedback & iteration" },
        { id: "section-6", title: "Impact" },
    ],
    "design-system": [
        { id: "section-0", title: "Overview & challenge" },
        { id: "section-1", title: "Discovery & audit" },
        { id: "section-2", title: "Strategy & architecture" },
        { id: "section-3", title: "Building the system" },
        { id: "section-4", title: "Impact" },
        { id: "section-5", title: "Reflection" },
    ],
    lounge: [
        { id: "section-0", title: "Overview & challenge" },
        { id: "section-1", title: "Discovery" },
        { id: "section-2", title: "Understanding the user" },
        { id: "section-3", title: "UX strategy & design decisions" },
        { id: "section-4", title: "Impact" },
    ],
};
const pages = {
    home: {
        title: "Portfolio",
        layers: [
            { id: "headline", title: "Headline" },
            { id: "work", title: "Selected work" },
            { id: "live-system", title: "Live Design System" },
        ],
    },
    about: {
        title: "About",
        layers: [
            { id: "about-intro", title: "Introduction" },
            { id: "photography", title: "Photography" },
        ],
    },
    contact: {
        title: "Contact",
        layers: [{ id: "contact-intro", title: "Contact" }],
    },
    ...(systemPageAvailable && {
        system: {
            title: "Design system",
            layers: [{ id: "foundations", title: "Foundations" }],
        },
    }),
};
for (const [id, layers] of Object.entries(caseLayers))
    pages[id] = {
        title: projects[id].name,
        props: { id },
        layers,
    };
export function getRoute(pathname) {
    const id = pathname.replace(/^\/|\/$/g, "") || "home";
    return { id: pages[id] ? id : "home", ...(pages[id] || pages.home) };
}
export const navigation = routePaths;
