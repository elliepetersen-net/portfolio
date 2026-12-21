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
import { PhotoGallery } from "../features/PhotoGallery.jsx";
import { RouterLink } from "../components/RouterLink.jsx";
export default function About() {
    return (
        <>
            <Frame
                id={"about-intro"}
                className={"about-hero"}
                as={"section"}
                name={"about-hero"}
            >
                <div>
                    <div className={"eyebrow"}>{"About me"}</div>
                    <Heading as={"h1"}>
                        {"Hi, I’m "}
                        <em>{"Ellie."}</em>
                    </Heading>
                    <Text>
                        {
                            "I’m a senior UX/UI designer from Hong Kong, now based in Lüneburg, Germany. With a background in Digital Media, Creative Media, and Arts & Science, I combine creative thinking with a structured approach to turn complex problems into simple, meaningful experiences."
                        }
                    </Text>
                    <div style={{ marginTop: "24px" }} className={"actions"}>
                        <Button
                            href={"/assets/resume.pdf"}
                            target={"_blank"}
                            rel={"noopener"}
                            variant={"primary"}
                        >
                            {"View résumé"}
                        </Button>{" "}
                        <Button
                            as={RouterLink}
                            href={"/contact/"}
                            variant={"secondary"}
                        >
                            {"Get in touch"}
                        </Button>
                    </div>
                </div>
                <Image
                    src={"/assets/portrait.webp"}
                    alt={"Ellie Petersen"}
                    loading={"lazy"}
                    className={"portrait"}
                />
            </Frame>
            <Frame
                id={"photography"}
                className={"band"}
                as={"div"}
                name={"band"}
            >
                <div>
                    <div className={"eyebrow"}>{"Beyond digital design"}</div>
                    <Heading as={"h2"}>{"Photographer."}</Heading>
                </div>
                <Text>
                    {
                        "I have always been an amateur photographer since I was a kid. One snap and you have that scene forever in your mind."
                    }
                </Text>
            </Frame>
            <PhotoGallery />
        </>
    );
}
