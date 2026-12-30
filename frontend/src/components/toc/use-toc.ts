import {
    type MouseEvent,
    type RefObject,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { SECTIONS } from "../../content";
import { type Place, placeInView, placeOf } from "./reading";

export interface Toc {
    /** True when this page is the one the contents describe. */
    here: boolean;
    place: Place;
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
    const [place, setPlace] = useState<Place>(
        () =>
            (here ? placeOf(window.location.hash) : undefined) ?? {
                section: current ?? SECTIONS[0].id,
            },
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
        (next: Place) => {
            hold();
            setPlace(next);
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
                const next = placeInView();
                setPlace((old) =>
                    old.section === next.section && old.item === next.item ? old : next,
                );
            });
        };
        const followHash = () => {
            const next = placeOf(window.location.hash);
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
        place,
        hrefTo: (href) => (here || !href.startsWith("#") ? href : `/${href}`),
        choose: (event, href) => {
            const opensElsewhere =
                event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
            const next = placeOf(href);
            if (here && next && !opensElsewhere) pin(next);
        },
    };
}

/** Runs `draw` before paint whenever the page scrolls or `list` changes size. */
export function useDrawOnScroll(
    list: RefObject<HTMLElement | null>,
    draw: () => void,
) {
    useEffect(() => {
        let frame = 0;
        const schedule = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(draw);
        };
        const sizes = new ResizeObserver(schedule);
        sizes.observe(document.documentElement);
        if (list.current) sizes.observe(list.current);
        schedule();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            cancelAnimationFrame(frame);
            sizes.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, [list, draw]);
}
