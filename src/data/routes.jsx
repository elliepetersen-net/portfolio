import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import System from "../pages/System.jsx";
import CaseStudy from "../pages/CaseStudy.jsx";
import dashboard from "./dashboard.jsx";
import designSystem from "./design-system.jsx";
import lounge from "./lounge.jsx";
import { projects } from "./projects.js";
import { routePaths } from "./route-paths.js";
const caseSections = {
    dashboard: dashboard,
    "design-system": designSystem,
    lounge: lounge,
};
const pages = {
    home: {
        title: "Portfolio",
        component: Home,
        layers: [
            { id: "headline", title: "Headline" },
            { id: "work", title: "Selected work" },
            { id: "live-system", title: "Live Design System" },
        ],
    },
    about: {
        title: "About",
        component: About,
        layers: [
            { id: "about-intro", title: "Introduction" },
            { id: "photography", title: "Photography" },
        ],
    },
    contact: {
        title: "Contact",
        component: Contact,
        layers: [{ id: "contact-intro", title: "Contact" }],
    },
    system: {
        title: "Design system",
        component: System,
        layers: [{ id: "foundations", title: "Foundations" }],
    },
};
for (const [id, sections] of Object.entries(caseSections))
    pages[id] = {
        title: projects[id].name,
        component: CaseStudy,
        props: { id, sections },
        layers: sections,
    };
export function getRoute(pathname) {
    const id = pathname.replace(/^\/|\/$/g, "") || "home";
    return { id: pages[id] ? id : "home", ...(pages[id] || pages.home) };
}
export const navigation = routePaths;
