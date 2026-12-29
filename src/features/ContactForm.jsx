import React from "react";
import { PortfolioField, PortfolioButton, Text } from "@ellie/ui";
export function ContactForm() {
    const email = "elliec.9323@gmail.com";
    function submit(e) {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const message =
            "Hello Ellie,\n\n" +
            d.get("message") +
            "\n\n" +
            d.get("name") +
            "\n" +
            d.get("email");
        location.href =
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent("Portfolio enquiry") +
            "&body=" +
            encodeURIComponent(message);
    }
    return (
        <form id="contact-form" data-token="form.contact" onSubmit={submit}>
            <PortfolioField
                id="email"
                label="Email"
                placeholder="Your email"
                type="email"
                autoComplete="email"
                required
            />
            <PortfolioField
                id="name"
                label="Name"
                placeholder="Your name"
                autoComplete="name"
                required
            />
            <PortfolioField
                id="message"
                label="Message"
                placeholder="Write your message here..."
                multiline
                required
            />
            <PortfolioButton type="submit">Send email</PortfolioButton>
            <Text variant="body-sm" className="figma-email-note">
                Opens your email app so you can review and send your message.
            </Text>
        </form>
    );
}
