import System from "../pages/System.jsx";
import React, { useEffect } from "react";
import { Link as RouterLink, useLocation } from "react-router";
import { Button, Heading, Link, useTheme, cx } from "@ellie/ui";
import { RouterLink as PortfolioRouterLink } from "../components/RouterLink.jsx";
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
    const {
        settings,
        toggleNav,
        toggleProps,
        changeView,
        navExpanded,
        propertiesExpanded,
    } = useStudio();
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
                    ☰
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
                    <span>Product design portfolio</span>
                </div>
            </div>
            <div className="view-switch" role="group" aria-label="Viewing mode">
                <button
                    type="button"
                    data-view="design"
                    aria-pressed={settings.view === "design"}
                    onClick={() => changeView("design")}
                >
                    <span aria-hidden="true">◫</span>{" "}
                    <span className="design-switch-label">Design</span>
                    <span className="presentation-switch-label">
                        Open in Design Mode
                    </span>
                </button>
                <button
                    type="button"
                    data-view="presentation"
                    aria-pressed={settings.view === "presentation"}
                    onClick={() => changeView("presentation")}
                >
                    <span aria-hidden="true">▷</span> Presentation
                </button>
            </div>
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
                <a
                    className="resume-link"
                    href="/assets/resume.pdf"
                    target="_blank"
                    rel="noopener"
                >
                    Résumé
                </a>
                <button
                    type="button"
                    id="properties-toggle"
                    className="icon-control"
                    aria-controls="properties"
                    aria-expanded={propertiesExpanded}
                    aria-label="Toggle properties"
                    onClick={toggleProps}
                >
                    ⚙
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
                {x.icon}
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
                                <span aria-hidden="true">⌗</span>
                                {layer.title}
                            </RouterLink>
                        ))}
                    </>
                )}
            </nav>
            <div className="sidebar-bottom">
                <RouterLink to="/contact/">Get in touch</RouterLink>
                <span>Lüneburg, Germany</span>
            </div>
        </aside>
    );
}
function Footer() {
    return (
        <footer>
            <div className="footer-contact">
                <div>
                    <p>Have a project in mind?</p>
                    <Heading>Let’s talk.</Heading>
                </div>
                <Button
                    as={PortfolioRouterLink}
                    href="/contact/"
                    className="footer-cta"
                >
                    Get in touch
                </Button>
            </div>
            <div className="footer-bottom">
                <span>© 2026 Ellie Petersen · Lüneburg, Germany</span>
                <a href="/profile/">Portfolio summary</a>
                <Link as={PortfolioRouterLink} href="/system/">
                    Explore the design system
                </Link>
                <a href="https://www.linkedin.com/in/petersenellie/">
                    LinkedIn
                </a>
            </div>
        </footer>
    );
}
function Canvas({ route }) {
    const { settings, update } = useTheme(),
        { inspect, toggleInspect, selectElement } = useStudio();
    function capture(e) {
        if (!inspect) return;
        const el = e.target.closest("[data-token]");
        if (el) {
            e.preventDefault();
            e.stopPropagation();
            selectElement(el);
        }
    }
    function keyboard(e) {
        if (!inspect || !["Enter", " "].includes(e.key)) return;
        const el = e.target.closest("[data-token]");
        if (el) {
            e.preventDefault();
            e.stopPropagation();
            selectElement(el);
        }
    }
    const Page = route.component;
    useEffect(() => {
        if (
            settings.view !== "presentation" ||
            settings.motion === "reduce" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches ||
            !("IntersectionObserver" in window)
        )
            return;
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal-in");
                        observer.unobserve(entry.target);
                    }
                }),
            { threshold: 0.12 },
        );
        document
            .querySelectorAll(
                ".project,.case-cover,article figure,.photo-grid,.system-module",
            )
            .forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [settings.view, settings.motion]);
    return (
        <div className="workspace">
            <div className="canvas-bar">
                <div>
                    <span className="canvas-symbol" aria-hidden="true">
                        ▧
                    </span>{" "}
                    Workspace <span className="slash">/</span>{" "}
                    <strong>{route.title}</strong>
                </div>
                <div className="canvas-tools">
                    <button
                        type="button"
                        className="grid-control"
                        data-grid-toggle
                        aria-pressed={settings.grid}
                        aria-label="Toggle canvas grid"
                        onClick={() => update({ grid: !settings.grid })}
                    >
                        ▦ Grid
                    </button>
                    <button
                        type="button"
                        className="grid-control"
                        data-inspect-toggle
                        aria-pressed={settings.inspect}
                        aria-label="Toggle component inspection"
                        onClick={toggleInspect}
                    >
                        ◇ Inspect
                    </button>
                </div>
            </div>
            <main
                id="canvas"
                className="wrap"
                data-page={route.id}
                data-token="frame.canvas"
                onClickCapture={capture}
                onKeyDownCapture={keyboard}
            >
                <Page {...route.props} />
                <Footer />
                <GridGuide />
            </main>
            <MeasurementOverlay />
        </div>
    );
}
export default function PortfolioShell({ route }) {
    const { settings } = useTheme();
    const location = useLocation();
    const PresentationPage = {
        home: PresentationHome,
        about: PresentationAbout,
        contact: PresentationContact,
        system: System,
        dashboard: ReferenceCase,
        "design-system": ReferenceCase,
        lounge: ReferenceCase,
    }[route.id];
    useEffect(() => {
        const hash = decodeURIComponent(location.hash.slice(1));
        requestAnimationFrame(() => {
            if (hash) document.getElementById(hash)?.scrollIntoView();
            else window.scrollTo(0, 0);
        });
    }, [location.pathname, location.hash]);
    if (settings.view === "presentation" && PresentationPage)
        return (
            <div
                className="figma-portfolio"
                data-route={route.id}
                data-font={settings.font}
                data-width={settings.width}
                data-signature={
                    settings.accent === "signature" &&
                    settings.mode === "light" &&
                    settings.intensity === "balanced"
                }
            >
                <a className="skip" href="#canvas">
                    Skip to content
                </a>
                <PresentationNavigation route={route} />
                <main id="canvas">
                    <PresentationPage {...route.props} />
                </main>
            </div>
        );
    return (
        <>
            <a className="skip" href="#canvas">
                Skip to content
            </a>
            <Header route={route} />
            <Sidebar route={route} />
            <PropertiesPanel />
            <Canvas route={route} />
        </>
    );
}
