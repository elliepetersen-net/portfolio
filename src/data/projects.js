export const projects = {
    dashboard: {
        id: "dashboard",
        galleries: {
            overview: {
                images: [
                    "/assets/dashboard-overview.webp",
                    "/assets/dashboard-detail.webp",
                    "/assets/dashboard-filter.webp",
                    "/assets/dashboard-benchmark.webp",
                    "/assets/dashboard-mobile.webp",
                ],
            },
        },
        name: "Dashboard",
        subtitle: "Making employee data actionable",
        description:
            "An employer-facing dashboard that turns complex employee experience and psychometric data into actionable insights for managers.",
        intro: "An employer-facing dashboard that collects complex employee experience and psychometric data generated through Lounge and turns it into actionable insights for managers.",
        asset: "/assets/dashboard-cover.svg",
        mobileAsset: "/assets/dashboard-mobile.webp",
        theme: "dashboard",
        tag: "Enterprise analytics · B2B SaaS",
        team: "2 UX/UI Designers, 5 Frontend Developers, 1 User Tester",
        timeline: "07/2023 – 09/2026",
        role: "Product Owner & Lead Designer",
    },
    "design-system": {
        id: "design-system",
        galleries: {
            overview: {
                images: [
                    "/assets/colors-brand.webp",
                    "/assets/colors-accent.webp",
                    "/assets/buttons.svg",
                    "/assets/dropdowns.svg",
                ],
            },
        },
        name: "Design System",
        subtitle: "A shared language for product design",
        description:
            "A scalable design system built for everyone at Welliba, from psychologists translating psychometric concepts into interfaces, to designers creating experiences and developers bringing them to production.",
        intro: "A scalable design system built for everyone at Welliba, from psychologists translating psychometric concepts into interfaces, to designers creating experiences and developers bringing them to production.",
        asset: "/assets/ds-cover.svg",
        cover: "/assets/figma/ds-cover.svg",
        theme: "ds",
        tag: "Design systems · Product leadership",
        team: "3 UX/UI Designers, 5 Frontend Developers",
        timeline: "06/2024 – 09/2026",
        role: "Product Owner & Lead Designer",
    },
    lounge: {
        id: "lounge",
        galleries: {
            overview: {
                images: [
                    "/assets/Lounge/lounge.svg",
                    "/assets/Lounge/activities.svg",
                    "/assets/Lounge/insights-1.svg",
                    "/assets/Lounge/insights-2.svg",
                    "/assets/Lounge/eNPS.svg",
                    "/assets/Lounge/mood.svg",
                    "/assets/Lounge/lounge-mobile.webp",
                ],
            },
        },
        name: "Lounge",
        subtitle: "Connecting insights with action",
        description:
            "An employee-facing experience hub that turns psychometric insights into opportunities for action and helps organisations understand and improve employee experience and wellbeing.",
        intro: "An employee-facing experience hub that turns psychometric insights into opportunities for action, while generating meaningful data that helps organisations understand and improve the employee experience (EX) and well-being.",
        asset: "/assets/Lounge/lounge-cover.svg",
        mobileAsset: "/assets/Lounge/lounge-mobile.webp",
        theme: "lounge",
        tag: "Employee experience · Mobile & web",
        team: "2 UX/UI Designers, 5 Frontend Developers, 1 User Tester",
        timeline: "02/2024 – 05/2024 (16 weeks)",
        role: "Product Owner & Lead Designer",
    },
};
export const projectIds = Object.keys(projects);
