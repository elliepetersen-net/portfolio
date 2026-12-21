import { useEffect, useState } from "react";
import { useTheme } from "@ellie/ui";
import { useStudio } from "../../layouts/StudioContext.jsx";
import { readLayout } from "./measure.js";
export function useMeasuredLayout() {
    const { settings } = useTheme(),
        { selected, inspect } = useStudio();
    const [value, setValue] = useState(null);
    useEffect(() => {
        let frame = 0;
        const measure = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() =>
                setValue(
                    readLayout(
                        document.querySelector("#canvas"),
                        inspect ? selected : null,
                    ),
                ),
            );
        };
        measure();
        window.addEventListener("resize", measure);
        window.addEventListener("scroll", measure, { passive: true });
        const ro =
            typeof ResizeObserver === "function"
                ? new ResizeObserver(measure)
                : null;
        const canvas = document.querySelector("#canvas");
        if (canvas) ro?.observe(canvas);
        if (selected) ro?.observe(selected);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", measure);
            window.removeEventListener("scroll", measure);
            ro?.disconnect();
        };
    }, [settings, selected, inspect]);
    return value;
}
