import React from "react";
import { Button, Field, PortfolioField, PortfolioButton } from "@ellie/ui";
export function ContactForm({ presentation = false }) {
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
    if (presentation)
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
                <p className="figma-email-note">
                    Opens your email app so you can review and send your
                    message.
                </p>
            </form>
        );
    return (
        <form id="contact-form" data-token="form.contact" onSubmit={submit}>
            <Field
                id="email"
                label={presentation ? "Email" : "Your email"}
                placeholder={presentation ? "Your email" : undefined}
                type="email"
                autoComplete="email"
                required
            />
            <Field
                id="name"
                label="Name"
                placeholder={presentation ? "Your name" : undefined}
                autoComplete="name"
                required
            />
            <Field
                id="message"
                label="Message"
                placeholder={
                    presentation ? "Write your message here..." : undefined
                }
                as="textarea"
                required
            />
            <Button type="submit" variant="primary">
                {presentation ? "Send email" : "Open email draft"}
            </Button>
            <p
                className={presentation ? "figma-email-note" : "muted"}
                style={{ fontSize: 14, marginTop: 12 }}
            >
                Opens your email app so you can review and send your message.
            </p>
            <p id="form-status" role="status" />
        </form>
    );
}
