import System from "../pages/System.jsx";
import React, { useEffect } from "react";
import { Link as RouterLink, useLocation } from "react-router";
import { useTheme, cx } from "@ellie/ui";
import Icon from "../components/Icon.jsx";
import ModeSwitch from "../components/ModeSwitch.jsx";
import ReferenceCase from "../features/presentation/ReferenceCase.jsx";
import {
    PresentationNavigation,
    PresentationHome,
    PresentationAbout,
    PresentationContact,
} from "../features/presentation/PresentationPages.jsx";
import { navigation } from "../data/routes.jsx";
import { useStudio } from "./StudioContext.jsx";
import { PropertiesPanel } from "../features/theme/PropertiesPanel.jsx";
import {
    GridGuide,
    MeasurementOverlay,
} from "../features/inspector/InspectionPanel.jsx";
function Header({ route }) {
    const { toggleNav, toggleProps, navExpanded, propertiesExpanded } =
        useStudio();
    return (
        <header className="workspace-header">
            <div className="brand">
                <button
                    type="button"
                    id="nav-toggle"
                    className="icon-control"
                    aria-label="Toggle navigation"
                    aria-controls="sidebar"
                    aria-expanded={navExpanded}
                    onClick={toggleNav}
                >
                    <Icon name="bars" size={20} />
                </button>
                <RouterLink
                    className="workspace-mark"
                    to="/"
                    aria-label="Ellie Petersen home"
                >
                    <img src="/assets/brand/logo.png" alt="" />
                </RouterLink>
                <div className="brand-text">
                    <strong>Ellie Petersen</strong>
                    <span>Senior Product Designer</span>
                </div>
            </div>
            <ModeSwitch />
            <nav className="presentation-nav" aria-label="Portfolio navigation">
                {navigation
                    .filter((x) => ["home", "about", "contact"].includes(x.id))
                    .map((x) => (
                        <RouterLink
                            key={x.id}
                            to={x.href}
                            aria-current={
                                route.id === x.id ? "page" : undefined
                            }
                        >
                            {x.id === "home" ? "Home" : x.label}
                        </RouterLink>
                    ))}
            </nav>
            <div className="head-actions">
                <button
                    type="button"
                    id="properties-toggle"
                    className="icon-control"
                    aria-controls="properties"
                    aria-expanded={propertiesExpanded}
                    aria-label="Toggle properties"
                    onClick={toggleProps}
                >
                    <Icon name="gear" size={20} />
                </button>
            </div>
        </header>
    );
}
function Sidebar({ route }) {
    const { navDrawer, closeNav } = useStudio();
    const pageLink = (x) => (
        <RouterLink
            key={x.id}
            to={x.href}
            className={cx("page-link", route.id === x.id && "active")}
            aria-current={route.id === x.id ? "page" : undefined}
        >
            <span className="page-icon" aria-hidden="true">
                <Icon name={x.icon} size={14} />
            </span>
            {x.label}
        </RouterLink>
    );
    return (
        <aside
            id="sidebar"
            className={cx("workspace-sidebar", navDrawer && "drawer-open")}
            aria-label="Navigation"
        >
            <div className="panel-top">
                Portfolio{" "}
                <button
                    className="panel-close"
                    aria-label="Close navigation"
                    id="close-nav"
                    onClick={closeNav}
                >
                    ×
                </button>
            </div>
            <nav aria-label="Portfolio pages">
                <div className="nav-group">Pages</div>
                {pageLink(navigation[0])}
                <div className="subpages">
                    {navigation.slice(1, 5).map(pageLink)}
                </div>
                {navigation.slice(5).map(pageLink)}
                {route.layers.length > 0 && (
                    <>
                        <div className="nav-group">On this canvas</div>
                        {route.layers.map((layer) => (
                            <RouterLink
                                key={layer.id}
                                to={"#" + layer.id}
                                className="layer-link"
                                onClick={closeNav}
                            >
                                <span className="page-icon" aria-hidden="true">
                                    <Icon name="frame" size={14} />
                                </span>
                                {layer.title}
                            </RouterLink>
                        ))}
                    </>
                )}
            </nav>
            <div className="sidebar-bottom">
                <a href="/profile/">Portfolio summary</a>
                <RouterLink to="/contact/">Get in touch</RouterLink>
                <span>Lüneburg, Germany</span>
            </div>
        </aside>
    );
}

const portfolioPages = {
    home: PresentationHome,
    about: PresentationAbout,
    contact: PresentationContact,
    system: System,
    dashboard: ReferenceCase,
    "design-system": ReferenceCase,
    lounge: ReferenceCase,
};

// The reference case studies render a numbered desktop frame and a
// responsive article. Only the article has the original section IDs.
function scrollToLayer(hash) {
    if (!hash) return window.scrollTo(0, 0);
    let id = hash.slice(1);
    try {
        id = decodeURIComponent(id);
    } catch {
        return;
    }
    const match = /^section-(\d+)$/.exec(id);
    if (match) {
        const number = String(Number(match[1]) + 1).padStart(2, "0");
        const frame = document.querySelector(
            `#canvas .reference-case-frame > [data-name^="${number} - "]`,
        );
        if (frame?.getClientRects().length) return frame.scrollIntoView();
    }
    document.getElementById(id)?.scrollIntoView();
}

function PortfolioPage({ route, design }) {
    const { settings, tokens } = useTheme();
    const { inspect, selectElement } = useStudio();
    const Page = portfolioPages[route.id] || route.component;

    function capture(event) {
        if (event.type === "keydown" && !["Enter", " "].includes(event.key))
            return;
        const target = event.target.closest("[data-token]");
        if (!target || !event.currentTarget.contains(target)) return;
        event.preventDefault();
        event.stopPropagation();
        selectElement(target);
    }

    // Give native elements in the exported Figma frames inspection targets.
    const preview = React.useRef(null);
    useEffect(() => {
        if (!design || !inspect || !preview.current) return;
        const targets = preview.current.querySelectorAll(
            ".reference-case :is(h1,h2,h3,p,img,button,[data-name]):not([data-token])",
        );
        const added = [];
        for (const element of targets) {
            const tag = element.localName;
            if (
                tag === "div" &&
                !element.parentElement.classList.contains(
                    "reference-case-frame",
                )
            )
                continue;
            const label = element.dataset.name || tag;
            element.dataset.token = "frame." + label;
            const focusable =
                !element.hasAttribute("tabindex") && tag !== "button";
            if (focusable) element.tabIndex = 0;
            added.push({ element, focusable });
        }
        return () => {
            for (const { element, focusable } of added) {
                delete element.dataset.token;
                if (focusable) element.removeAttribute("tabindex");
            }
        };
    }, [design, inspect, route.id, settings.font, settings.scale]);

    return (
        <div
            className="figma-portfolio"
            ref={preview}
            style={{
                ...tokens,
                colorScheme: settings.mode === "light" ? "light" : "dark",
            }}
            data-route={route.id}
            data-font={settings.font}
            data-width={settings.width}
            data-signature={
                settings.accent === "signature" &&
                settings.mode === "light" &&
                settings.intensity === "balanced"
            }
            onClickCapture={design && inspect ? capture : undefined}
            onKeyDownCapture={design && inspect ? capture : undefined}
        >
            {!design && (
                <>
                    <a className="skip" href="#canvas">
                        Skip to content
                    </a>
                    <ModeSwitch />
                </>
            )}
            <PresentationNavigation route={route} />
            <main
                id="canvas"
                data-page={design ? route.id : undefined}
                data-token={design ? "frame.canvas" : undefined}
            >
                <Page {...route.props} />
                {design && <GridGuide />}
            </main>
        </div>
    );
}

export default function PortfolioShell({ route }) {
    const { settings, tokens } = useTheme();
    const location = useLocation();

    useEffect(() => {
        const frame = requestAnimationFrame(() => scrollToLayer(location.hash));
        return () => cancelAnimationFrame(frame);
    }, [location.pathname, location.hash, location.key, settings.view]);

    if (settings.view === "presentation") {
        return (
            <div
                className="presentation-background"
                style={{
                    backgroundColor: tokens["--portfolio-background-page"],
                    minHeight: "100vh",
                    width: "100%",
                }}
            >
                <PortfolioPage route={route} design={false} />
            </div>
        );
    }

    return (
        <>
            <a className="skip" href="#canvas">
                Skip to content
            </a>
            <Header route={route} />
            <Sidebar route={route} />
            <PropertiesPanel />
            <div className="workspace">
                <div
                    className="portfolio-artboard"
                    style={{ "--canvas-width": tokens["--canvas-width"] }}
                >
                    <div className="canvas-bar">
                        <span className="artboard-name">
                            {route.title} · Ellie Petersen
                        </span>
                    </div>
                    <PortfolioPage route={route} design />
                </div>
                <MeasurementOverlay />
            </div>
        </>
    );
}
