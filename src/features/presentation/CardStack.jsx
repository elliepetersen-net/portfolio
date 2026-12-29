import WindowBar from "../../components/WindowBar.jsx";
import React, { useEffect, useRef, useState } from "react";
import "./CardStack.css";

export default function CardStack({ items, linkComponent: Link = "a" }) {
    const [selected, setSelected] = useState(0);
    const timer = useRef();
    const touch = useRef(false);
    const count = items.length;
    const active = selected < count ? selected : 0;
    function cancel() {
        clearTimeout(timer.current);
    }
    useEffect(() => cancel, []);
    function select(i) {
        cancel();
        setSelected(i);
    }
    if (!count) return null;
    return (
        <div className="workStack">
            <div
                className="workStack-plane"
                onKeyDown={(e) => {
                    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
                    e.preventDefault();
                    const links = Array.from(
                        e.currentTarget.querySelectorAll("a"),
                    );
                    const next =
                        (links.indexOf(e.target) +
                            (e.key === "ArrowLeft" ? -1 : 1) +
                            count) %
                        count;
                    links[next].focus();
                    select(next);
                }}
            >
                {items.map(({ title, artwork, href }, i) => (
                    <Link
                        key={href}
                        href={href}
                        className="workStack-sheet"
                        aria-label={title}
                        data-selected={active === i}
                        style={{
                            zIndex: count - i,
                            "--offset": count === 1 ? 0 : i / (count - 1) - 0.5,
                            "--push": i === active ? 0 : 1 / (i - active),
                        }}
                        onPointerEnter={(e) => {
                            if (e.pointerType !== "mouse") return;
                            cancel();
                            timer.current = setTimeout(() => select(i), 35);
                        }}
                        onPointerLeave={cancel}
                        onPointerDown={(e) => {
                            touch.current = e.pointerType !== "mouse";
                        }}
                        onFocus={(e) => {
                            if (
                                e.currentTarget.matches(":focus-visible") &&
                                !touch.current
                            )
                                select(i);
                        }}
                        onClick={(e) => {
                            if (touch.current && e.detail && i !== active) {
                                e.preventDefault();
                                select(i);
                            }
                            touch.current = false;
                        }}
                    >
                        <div className="workStack-face" aria-hidden="true">
                            <div className="workStack-art project-window">
                                <WindowBar title={title} />
                                {typeof artwork === "string" ? (
                                    <img
                                        src={artwork}
                                        alt=""
                                        draggable="false"
                                    />
                                ) : (
                                    artwork
                                )}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
