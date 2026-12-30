import { useEffect } from "react";
import { blockAtLine } from "./reading";

/**
 * Keeps the reader's place when the window changes width, as it does live when
 * a browser's vertical tabs open, hide or are dragged. Browsers' own scroll
 * anchoring does not hold when a breakpoint changes padding or position.
 */
export function useReadingPlace() {
    useEffect(() => {
        let width = window.innerWidth;
        let place: { block: Element; top: number } | undefined;

        const note = () => {
            const block = window.scrollY > 0 ? blockAtLine() : undefined;
            place = block && { block, top: block.getBoundingClientRect().top };
        };
        const restore = () => {
            // Phones resize in height alone as their toolbars slide away.
            if (window.innerWidth === width) return;
            width = window.innerWidth;
            if (!place) return;
            const moved = place.block.getBoundingClientRect().top - place.top;
            window.scrollBy({ top: moved, behavior: "instant" });
        };

        note();
        window.addEventListener("scroll", note, { passive: true });
        window.addEventListener("resize", restore);
        return () => {
            window.removeEventListener("scroll", note);
            window.removeEventListener("resize", restore);
        };
    }, []);
}
