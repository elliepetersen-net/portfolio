import React, {
    createContext,
    useContext,
    useState,
    useMemo,
    useCallback,
    useEffect,
    useLayoutEffect,
} from "react";
import { useTheme } from "@ellie/ui";
const StudioContext = createContext(null);
const viewport = () => ({
    desktop: typeof window === "undefined" || window.innerWidth >= 1201,
    navDesktop: typeof window === "undefined" || window.innerWidth >= 851,
});
export function StudioProvider({ children }) {
    const { settings, update } = useTheme();
    const [size, setSize] = useState(viewport);
    const [navDrawer, setNavDrawer] = useState(false),
        [propertiesDrawer, setPropertiesDrawer] = useState(false);
    const [navCollapsed, setNavCollapsed] = useState(false),
        [propsCollapsed, setPropsCollapsed] = useState(false);
    const [selected, setSelected] = useState(null);
    useEffect(() => {
        const resize = () => setSize(viewport());
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);
    const isDesign = settings.view === "design";
    const inspect = isDesign && settings.inspect;
    const openProperties = useCallback(() => {
        setPropsCollapsed(false);
        setPropertiesDrawer(true);
    }, []);
    const changeView = useCallback(
        (view) => {
            update({ view });
            setNavDrawer(false);
            setPropertiesDrawer(false);
            setSelected(null);
        },
        [update],
    );
    const openTokenLab = useCallback(() => {
        update({ view: "design", inspect: false, panel: "properties" });
        setSelected(null);
        openProperties();
        requestAnimationFrame(() => {
            const p = document.querySelector(".panel-scroll");
            if (p) p.scrollTop = 0;
            document
                .querySelector('[data-setting="mode"]')
                ?.focus({ preventScroll: true });
        });
    }, [update, openProperties]);
    const changePanel = (panel) => {
        update({ panel, inspect: panel === "inspect" });
        if (panel !== "inspect") setSelected(null);
    };
    const toggleInspect = () => {
        const enabled = !settings.inspect;
        update({ inspect: enabled, panel: enabled ? "inspect" : "properties" });
        if (enabled) openProperties();
        else setSelected(null);
    };
    const selectElement = (element) => {
        setSelected(element);
        update({ panel: "inspect", inspect: true });
        openProperties();
        requestAnimationFrame(() =>
            document
                .querySelector("#inspection")
                ?.scrollIntoView({ block: "nearest" }),
        );
    };
    const toggleNav = () => {
        if (!isDesign || !size.navDesktop) setNavDrawer((v) => !v);
        else setNavCollapsed((v) => !v);
    };
    const toggleProps = () => {
        if (size.desktop) setPropsCollapsed((v) => !v);
        else setPropertiesDrawer((v) => !v);
    };
    const closeNav = () => setNavDrawer(false),
        closeProperties = () => setPropertiesDrawer(false);
    useEffect(() => {
        function escape(e) {
            if (e.key !== "Escape") return;
            if (propertiesDrawer) {
                setPropertiesDrawer(false);
                document.querySelector("#properties-toggle")?.focus();
            } else if (navDrawer) {
                setNavDrawer(false);
                document.querySelector("#nav-toggle")?.focus();
            } else if (inspect) {
                update({ inspect: false });
                setSelected(null);
            }
        }
        document.addEventListener("keydown", escape);
        return () => document.removeEventListener("keydown", escape);
    }, [propertiesDrawer, navDrawer, inspect, update]);
    // The host body owns these mode flags so the existing semantic CSS works on all pages.
    useLayoutEffect(() => {
        const b = document.body;
        const flags = {
            presentation: !isDesign,
            inspect,
            "reduce-motion": settings.motion === "reduce",
            "show-grid": isDesign && settings.grid,
            "show-measure": inspect && settings.measure,
            "nav-collapsed": navCollapsed,
            "props-collapsed": propsCollapsed,
        };
        Object.entries(flags).forEach(([key, value]) =>
            b.classList.toggle(key, Boolean(value)),
        );
        ["intensity", "layout", "images", "sections", "borders"].forEach(
            (key) => (b.dataset[key] = settings[key]),
        );
        if (!inspect) setSelected(null);
    }, [settings, isDesign, inspect, navCollapsed, propsCollapsed]);
    useLayoutEffect(() => {
        if (!selected || !inspect) return;
        selected.classList.add("selected-component");
        return () => selected.classList.remove("selected-component");
    }, [selected, inspect]);
    useLayoutEffect(() => {
        const elements = document.querySelectorAll("#canvas [data-token]");
        elements.forEach((el) => {
            if (!el.matches("a,button,input,select,textarea")) {
                if (inspect) el.tabIndex = 0;
                else el.removeAttribute("tabindex");
            }
        });
    }, [inspect]);
    const value = {
        settings,
        isDesign,
        inspect,
        selected,
        selectElement,
        changeView,
        openTokenLab,
        changePanel,
        toggleInspect,
        toggleNav,
        toggleProps,
        closeNav,
        closeProperties,
        navDrawer,
        propertiesDrawer,
        navExpanded: isDesign
            ? size.navDesktop
                ? !navCollapsed
                : navDrawer
            : navDrawer,
        propertiesExpanded:
            isDesign && (size.desktop ? !propsCollapsed : propertiesDrawer),
    };
    return (
        <StudioContext.Provider value={value}>
            {children}
        </StudioContext.Provider>
    );
}
export function useStudio() {
    const value = useContext(StudioContext);
    if (!value) throw new Error("useStudio requires StudioProvider");
    return value;
}
