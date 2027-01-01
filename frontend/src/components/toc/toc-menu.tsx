import { useEffect, useRef } from "react";
import { JOIN_URL, MANIFESTO_PATH, SECTIONS, TOP_10_PATH } from "../../content";
import { Soon } from "../soon";
import { TocLink } from "./toc-link";
import type { Toc } from "./use-toc";

/** Below the rail breakpoint: the current section's name, opening the list. */
export function TocMenu({ toc }: { toc: Toc }) {
    const panel = useRef<HTMLElement>(null);
    const at = SECTIONS.findIndex(({ id }) => id === toc.section);

    // Hidden by a wider window, an open menu would be back on the way down.
    useEffect(() => {
        const close = () => {
            const menu = panel.current;
            if (menu?.getClientRects().length === 0) menu.hidePopover();
        };
        window.addEventListener("resize", close);
        return () => window.removeEventListener("resize", close);
    }, []);

    return (
        <div className="flex items-center gap-6 rail:hidden">
            <a
                className="hidden min-h-11 items-center text-sm underline decoration-line underline-offset-4 sm:flex"
                href={JOIN_URL}
                rel="noopener"
            >
                Get involved
            </a>
            <button
                className="-mr-3 flex min-h-11 cursor-pointer items-center gap-2 px-3 text-sm -outline-offset-2"
                popoverTarget="toc-menu"
                type="button"
            >
                <span className="sr-only">{at > 0 ? "Contents, now at" : ""}</span>
                {at > 0 ? SECTIONS[at].label : "Contents"}
                <svg
                    aria-hidden="true"
                    className="size-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    viewBox="0 0 12 12"
                >
                    <path d="M1 3h10M1 6h10M1 9h6" />
                </svg>
            </button>
            {toc.here && (
                <span
                    aria-hidden="true"
                    className="-bottom-px absolute inset-x-0 flex h-0.5 gap-0.5"
                >
                    {SECTIONS.map(({ id }, i) => (
                        <span
                            className={`flex-1 transition-colors motion-reduce:transition-none ${i <= at ? "bg-ink" : "bg-line"}`}
                            key={id}
                        />
                    ))}
                </span>
            )}
            <nav
                aria-label="Contents"
                className="inset-x-0 top-16 bottom-auto mx-auto w-full max-w-[800px] border-line border-b bg-white px-5 py-3 sm:px-8 rail:hidden"
                id="toc-menu"
                popover="auto"
                ref={panel}
            >
                <ol className="grid gap-x-10 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
                    {SECTIONS.map(({ id, label }, i) => (
                        <li
                            className="border-line border-t first:border-t-0 sm:nth-5:border-t-0"
                            key={id}
                            onClick={() => panel.current?.hidePopover()}
                        >
                            <TocLink
                                active={i === at}
                                className="flex min-h-11 items-center text-[15px] -outline-offset-2 aria-[current]:font-medium"
                                href={`#${id}`}
                                toc={toc}
                            >
                                <span aria-hidden="true" className="w-7 tabular-nums">
                                    {i + 1}
                                </span>
                                {label}
                            </TocLink>
                        </li>
                    ))}
                </ol>
                <a
                    aria-current={toc.section === "manifesto" ? "page" : undefined}
                    className="flex min-h-11 items-center border-line border-t text-[15px] -outline-offset-2 aria-[current]:font-medium"
                    href={MANIFESTO_PATH}
                >
                    Manifesto
                </a>
                <a
                    aria-current={toc.section === "top-10" ? "page" : undefined}
                    className="flex min-h-11 items-center border-line border-t text-[15px] -outline-offset-2 aria-[current]:font-medium"
                    href={TOP_10_PATH}
                >
                    botsec Top 10 <Soon />
                </a>
            </nav>
        </div>
    );
}
