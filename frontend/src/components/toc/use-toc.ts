import {
    type MouseEvent,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { SECTIONS } from "../../content";
import { sectionInView, sectionOf } from "./reading";

export interface Toc {
    /** True when this page is the one the contents describe. */
    here: boolean;
    /** id of the section the reader is at. */
    section: string;
    hrefTo: (href: string) => string;
    choose: (event: MouseEvent, href: string) => void;
}

/** Input that means the reader is steering again, so a clicked item lets go. */
const READER_INPUT = ["wheel", "touchmove", "keydown", "pointerdown"] as const;

/** Without such input, it lets go once scrolling has been still this long. */
const SETTLED_MS = 300;

/** While the page loads, the browser's own jump to a #link can come later. */
const LOADING_MS = 1000;

/** `current` is set on other pages, to the section they belong to. */
export function useToc(current?: string): Toc {
    const here = current === undefined;
    const [section, setSection] = useState(
        () =>
            (here ? sectionOf(window.location.hash) : undefined) ??
            current ??
            SECTIONS[0].id,
    );
    // Holds a chosen item through the scroll it starts, even if the page is
    // too short to bring that section up to the reading line.
    const pinned = useRef(0);

    const release = useCallback(() => {
        window.clearTimeout(pinned.current);
        pinned.current = 0;
    }, []);
    const hold = useCallback(() => {
        window.clearTimeout(pinned.current);
        const loading = document.readyState !== "complete";
        pinned.current = window.setTimeout(release, loading ? LOADING_MS : SETTLED_MS);
    }, [release]);
    const pin = useCallback(
        (next: string) => {
            hold();
            setSection(next);
        },
        [hold],
    );

    useEffect(() => {
        if (!here) return;
        let frame = 0;
        const update = () => {
            if (pinned.current) {
                hold();
                return;
            }
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                if (pinned.current) return;
                setSection(sectionInView());
            });
        };
        const followHash = () => {
            const next = sectionOf(window.location.hash);
            if (next) pin(next);
            else release();
        };

        followHash();
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        window.addEventListener("hashchange", followHash);
        for (const type of READER_INPUT) {
            window.addEventListener(type, release, { passive: true });
        }
        return () => {
            cancelAnimationFrame(frame);
            release();
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
            window.removeEventListener("hashchange", followHash);
            for (const type of READER_INPUT) {
                window.removeEventListener(type, release);
            }
        };
    }, [here, hold, pin, release]);

    return {
        here,
        section,
        hrefTo: (href) => (here || !href.startsWith("#") ? href : `/${href}`),
        choose: (event, href) => {
            const opensElsewhere =
                event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
            const next = sectionOf(href);
            if (here && next && !opensElsewhere) pin(next);
        },
    };
}
