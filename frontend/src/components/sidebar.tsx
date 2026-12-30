import { type MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { JOIN_URL, NAV } from "../content";
import { Mark } from "./icons";

const FIRST = NAV[0].id;

/** Input that means the reader is steering again, so a clicked item lets go. */
const READER_INPUT = ["wheel", "touchmove", "keydown", "pointerdown"] as const;

/** Without such input, it lets go once scrolling has been still this long. */
const SETTLED_MS = 150;

/**
 * The section under a reading line 35% down the viewport. Over the last stretch
 * of the page the line slides to the bottom edge, so short last sections get a
 * turn.
 */
function sectionInView() {
    const height = window.innerHeight;
    const remaining =
        document.documentElement.scrollHeight - window.scrollY - height;
    const slide = Math.max(0, 1 - remaining / (height * 0.3));
    const line = height * (0.35 + 0.65 * slide);
    let current = FIRST;
    for (const { id } of NAV) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
    }
    return current;
}

function useActiveSection() {
    const [active, setActive] = useState(FIRST);
    // Holds a chosen item through the scroll it starts, even if the page is
    // too short to bring that section up to the reading line.
    const pinned = useRef(0);

    const release = useCallback(() => {
        window.clearTimeout(pinned.current);
        pinned.current = 0;
    }, []);
    const hold = useCallback(() => {
        window.clearTimeout(pinned.current);
        pinned.current = window.setTimeout(release, SETTLED_MS);
    }, [release]);
    const pin = useCallback(
        (id: string) => {
            hold();
            setActive(id);
        },
        [hold],
    );

    useEffect(() => {
        let frame = 0;
        const update = () => {
            if (pinned.current) {
                hold();
                return;
            }
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                if (!pinned.current) setActive(sectionInView());
            });
        };
        const followHash = () => {
            const id = window.location.hash.slice(1);
            if (NAV.some((item) => item.id === id)) pin(id);
            else release();
        };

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
    }, [hold, pin, release]);

    return { active, pin };
}

/** Fades the hero drawing out behind the sidebar text, up to the column rule. */
function Scrim({ className }: { className: string }) {
    return (
        <div
            aria-hidden="true"
            className={`-left-[100vw] -z-10 pointer-events-none absolute right-0 hidden bg-white xl:block ${className}`}
        />
    );
}

interface SidebarProps {
    current?: string;
}

export function Sidebar({ current }: SidebarProps) {
    const { active: inView, pin } = useActiveSection();
    const active = current ?? inView;
    const home = current ? "/" : "";
    const choose = (event: MouseEvent, id: string) => {
        const opensElsewhere =
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        if (!opensElsewhere) pin(id);
    };
    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-line border-b bg-white px-5 sm:px-8 xl:h-svh xl:flex-col xl:items-stretch xl:border-b-0 xl:bg-transparent xl:px-0 xl:pt-[126px] xl:pb-11">
            <div className="xl:relative">
                <Scrim className="-top-36 -bottom-14 mask-[linear-gradient(black_calc(100%-40px),transparent)]" />
                <a className="flex min-h-11 items-center gap-2 font-display text-xl xl:min-h-0 leading-none xl:w-fit" href={`${home}#home`}>
                    <Mark />
                    botsec <span className="text-muted">(WIP)</span>
                </a>
                <nav aria-label="Main" className="mt-6.5 hidden xl:block">
                    <ul className="text-sm tracking-[0.02em]">
                        {NAV.map(({ id, label }) => (
                            <li key={id}>
                                <a
                                    aria-current={active === id ? "location" : undefined}
                                    className="block w-fit py-[3px] text-muted transition-colors motion-reduce:transition-none hover:text-ink aria-[current]:text-ink"
                                    href={`${home}#${id}`}
                                    onClick={(event) => choose(event, id)}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            <a
                className="flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 xl:hidden"
                href={JOIN_URL}
                rel="noopener"
            >
                Get involved
            </a>
            <p className="relative hidden items-center gap-2 text-muted text-xs xl:flex">
                <Scrim className="-top-8 -bottom-11 mask-[linear-gradient(to_top,black_calc(100%-40px),transparent)]" />
                <span className="size-1.5 rounded-full border border-ink" />
                Founding group forming
            </p>
        </header>
    );
}
