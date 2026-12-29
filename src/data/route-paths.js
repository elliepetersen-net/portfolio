// The Ellie UI page at /system/ is unfinished. While this is false, the live site
// has no page, button, menu item or sitemap entry for it. It still opens at
// /system/ on your own machine with npm run dev. Set to true to publish it.
export const showSystemPage = false;

export const routePaths = [
    { id: "home", href: "/", label: "Overview", icon: "house" },
    { id: "dashboard", href: "/dashboard/", label: "Dashboard", icon: "frame" },
    {
        id: "design-system",
        href: "/design-system/",
        label: "Design System",
        icon: "frame",
    },
    { id: "lounge", href: "/lounge/", label: "Lounge", icon: "frame" },
    ...(showSystemPage
        ? [
              {
                  id: "system",
                  href: "/system/",
                  label: "Ellie UI",
                  icon: "layer-group",
              },
          ]
        : []),
    { id: "about", href: "/about/", label: "About", icon: "user" },
    { id: "contact", href: "/contact/", label: "Contact", icon: "envelope" },
];

// The public navigation is a subset of the routes, with a friendlier home label.
export const portfolioLinks = routePaths
    .filter(({ id }) => ["home", "about", "contact"].includes(id))
    .map(({ id, href, label }) => ({
        id,
        href,
        label: id === "home" ? "Home" : label,
    }));
