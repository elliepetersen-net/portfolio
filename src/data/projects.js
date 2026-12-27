export const projects = {
    dashboard: {
        id: "dashboard",
        galleries: {
            overview: {
                type: "device",
                images: [
                    "dashboard-overview.webp",
                    "dashboard-detail.webp",
                    "dashboard-filter.webp",
                    "dashboard-benchmark.webp",
                    "dashboard-mobile.webp",
                ],
            },
        },
        name: "Dashboard",
        subtitle: "Making employee data actionable",
        description:
            "An employer-facing dashboard that turns complex employee experience and psychometric data into actionable insights for managers.",
        asset: "/assets/figma/dashboard-cover.svg",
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
                type: "image",
                includeOriginal: true,
                images: [
                    "ds-frame1.webp",
                    "ds-frame2.webp",
                    "ds-frame3.webp",
                    "ds-frame4.webp",
                ],
            },
            documentation: {
                type: "device",
                // Missing from public/assets at installation: "overview.webp", "details.webp", "mobile-home.webp"
                images: ["Frame 1450.png"],
            },
        },
        name: "Design System",
        subtitle: "A shared language for product design",
        description:
            "A scalable design system built for everyone at Welliba, from psychologists translating psychometric concepts into interfaces, to designers creating experiences and developers bringing them to production.",
        asset: "/assets/ds-cover.webp",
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
                type: "device",
                images: [
                    "lounge-hub.webp",
                    "lounge-activity.webp",
                    "lounge-insights.webp",
                    "lounge-mobile.webp",
                ],
            },
        },
        name: "Lounge",
        subtitle: "Connecting insights with action",
        description:
            "An employee-facing experience hub that turns psychometric insights into opportunities for action and helps organisations understand and improve employee experience and wellbeing.",
        asset: "/assets/lounge-cover.webp",
        mobileAsset: "/assets/lounge-mobile.webp",
        theme: "lounge",
        tag: "Employee experience · Mobile & web",
        team: "2 UX/UI Designers, 5 Frontend Developers, 1 User Tester",
        timeline: "02/2024 – 05/2024 (16 weeks)",
        role: "Product Owner & Lead Designer",
    },
};
export const projectIds = Object.keys(projects);
