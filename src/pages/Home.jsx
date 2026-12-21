import React from "react";
import {
    Button,
    Link,
    Heading,
    Text,
    Card,
    Grid,
    Metric,
    Steps,
    Image,
    Figure,
    Frame,
    TokenValue,
} from "@ellie/ui";
import { ProjectGallery } from "../features/ProjectGallery.jsx";
import { LiveThemePanel } from "../features/live-theme/LiveThemePanel.jsx";
export default function Home() {
    return (
        <>
            <Frame
                id={"headline"}
                data-token={"frame.headline"}
                className={"hero"}
                as={"div"}
                name={"hero"}
            >
                <div>
                    <div className={"eyebrow"}>
                        {"Product design / Design systems"}
                    </div>
                    <Heading data-token={"typography.heading.hero"} as={"h1"}>
                        {"Making complex"}
                        <br />
                        {" products feel "}
                        <em>{"simple."}</em>
                    </Heading>
                </div>
                <div>
                    <Text>
                        {
                            "I’m Ellie Petersen, a Senior Product Designer combining strategic thinking, design craftsmanship and technical expertise to create intuitive and scalable digital experiences."
                        }
                    </Text>
                    <div className={"actions"}>
                        <Button
                            href={"#work"}
                            data-token={"button.primary"}
                            variant={"primary"}
                        >
                            {"Explore my work"}
                        </Button>
                        <Button
                            href={"/assets/resume.pdf"}
                            target={"_blank"}
                            rel={"noopener"}
                            variant={"secondary"}
                        >
                            {"Résumé (PDF)"}
                        </Button>
                    </div>
                    <div aria-hidden={"true"} className={"palette"}>
                        <i style={{ "--c": "#263e2d" }}></i>
                        <i style={{ "--c": "#59734f" }}></i>
                        <i style={{ "--c": "#a7bb9c" }}></i>
                        <i style={{ "--c": "#dce7d7" }}></i>
                        <i style={{ "--c": "#b9afdf" }}></i>
                        <i style={{ "--c": "#e7b699" }}></i>
                    </div>
                </div>
            </Frame>
            <Frame
                id={"work"}
                data-token={"frame.selected-work"}
                className={"work-section"}
                as={"section"}
                name={"work-section"}
            >
                <div className={"section-head"}>
                    <Heading as={"h2"}>{"Selected work"}</Heading>
                    <span className={"meta"}>{"Welliba GmbH · 2022–2026"}</span>
                </div>
                <ProjectGallery
                    ids={["dashboard", "design-system", "lounge"]}
                    featured="dashboard"
                />
            </Frame>
            <LiveThemePanel />
        </>
    );
}
