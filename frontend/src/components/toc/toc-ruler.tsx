import { useCallback, useRef } from "react";
import { SECTIONS } from "../../content";
import { TocLink } from "./toc-link";
import { type Toc, useDrawOnScroll } from "./use-toc";

/** Finds where a point on the page falls on the ruler. */
function onRuler(y: number, rows: HTMLElement[], sections: HTMLElement[]) {
    let at = 0;
    for (const [i, section] of sections.entries()) {
        const top = section.getBoundingClientRect().top;
        const read = Math.min(1, Math.max(0, (y - top) / section.offsetHeight));
        if (read > 0) at = rows[i].offsetTop + rows[i].offsetHeight * read;
    }
    return at;
}

/** C: the page to scale, with a frame around the part on screen. */
export function TocRuler({ toc }: { toc: Toc }) {
    const list = useRef<HTMLOListElement>(null);
    const frame = useRef<HTMLSpanElement>(null);
    const { here, place } = toc;

    const draw = useCallback(() => {
        if (!here || !list.current || !frame.current) return;
        const rows = [...list.current.children] as HTMLElement[];
        const sections = SECTIONS.flatMap(
            ({ id }) => document.getElementById(id) ?? [],
        );
        if (sections.length < rows.length) return;
        for (const [i, row] of rows.entries()) {
            row.style.flexGrow = `${sections[i].offsetHeight}`;
        }
        const top = onRuler(0, rows, sections);
        const bottom = onRuler(window.innerHeight, rows, sections);
        frame.current.style.transform = `translateY(${top}px)`;
        frame.current.style.height = `${bottom - top}px`;
    }, [here]);
    useDrawOnScroll(list, draw);

    return (
        <nav
            aria-label="Contents"
            className="relative mt-7 h-[clamp(240px,calc(100svh-300px),560px)]"
        >
            <span
                aria-hidden="true"
                className="-left-3 -right-px absolute top-0 border-ink border-r-2 bg-wash"
                ref={frame}
            />
            <ol className="relative flex h-full flex-col text-sm tracking-[0.02em]" ref={list}>
                {SECTIONS.map(({ id, label }) => (
                    <li
                        className="ruler relative min-h-7 grow basis-0"
                        data-active={place.section === id || undefined}
                        key={id}
                    >
                        <TocLink
                            active={place.section === id}
                            className="block w-fit pt-1 leading-tight aria-[current]:font-medium"
                            href={`#${id}`}
                            toc={toc}
                        >
                            {label}
                        </TocLink>
                    </li>
                ))}
            </ol>
        </nav>
    );
}
