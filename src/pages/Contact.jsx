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
import { ContactForm } from "../features/ContactForm.jsx";
export default function Contact() {
    return (
        <>
            <Frame
                id={"contact-intro"}
                className={"contact"}
                as={"section"}
                name={"contact"}
            >
                <div className={"eyebrow"}>{"Contact"}</div>
                <Heading as={"h1"}>
                    {"Let's keep "}
                    <em>{"in touch."}</em>
                </Heading>
                <Text className={"intro"}>
                    {
                        "I am open to any conversations. UX/UI, arts, design, food, and many great jokes."
                    }
                </Text>
                <div className={"contact-grid"}>
                    <div>
                        <Heading as={"h3"}>{"Say hello."}</Heading>
                        <Text style={{ margin: "14px 0" }} className={"muted"}>
                            {"Based in Lüneburg, Germany."}
                        </Text>
                        <Text>
                            <Link href={"mailto:elliec.9323@gmail.com"}>
                                {"elliec.9323@gmail.com"}
                            </Link>
                        </Text>
                        <Text>
                            <Link
                                href={
                                    "https://www.linkedin.com/in/petersenellie/"
                                }
                            >
                                {"Connect on LinkedIn"}
                            </Link>
                        </Text>
                    </div>
                    <ContactForm />
                </div>
            </Frame>
        </>
    );
}
