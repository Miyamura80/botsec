import { useCallback, useRef } from "react";
import { SECTIONS, type TocItem } from "../../content";
import { readFraction } from "./reading";
import { TocLink } from "./toc-link";
import { type Toc, useDrawOnScroll } from "./use-toc";

function Items({ items, open, toc }: { items: TocItem[]; open: boolean; toc: Toc }) {
    return (
        <div
            className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            inert={!open}
        >
            <ul className="-ml-1 overflow-hidden pl-1 text-[13px]">
                {items.map(({ label, href }) => (
                    <li className="last:pb-2" key={href}>
                        <TocLink
                            active={toc.place.item === href}
                            className="block w-fit py-0.5 pl-9 -outline-offset-1"
                            href={href}
                            toc={toc}
                        >
                            {label}
                        </TocLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/** B: numbered sections beside a line that fills as you read. */
export function TocOutline({ toc }: { toc: Toc }) {
    const list = useRef<HTMLOListElement>(null);
    const fill = useRef<HTMLSpanElement>(null);
    const { here, place } = toc;

    const draw = useCallback(() => {
        const row = list.current?.querySelector<HTMLElement>("[data-active]");
        if (!row || !fill.current) return;
        const read = here ? readFraction(place.section) : 1;
        const from = here ? 0 : row.offsetTop;
        fill.current.style.top = `${from}px`;
        fill.current.style.height = `${row.offsetTop + row.offsetHeight * read - from}px`;
    }, [here, place.section]);
    useDrawOnScroll(list, draw);

    return (
        <nav aria-label="Contents" className="relative mt-7">
            <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-px bg-line"
            />
            <span
                aria-hidden="true"
                className="absolute left-0 w-0.5 -translate-x-px bg-ink"
                ref={fill}
            />
            <ol className="relative text-sm tracking-[0.02em]" ref={list}>
                {SECTIONS.map(({ id, label, items }, i) => {
                    const active = place.section === id;
                    return (
                        <li data-active={active || undefined} key={id}>
                            <TocLink
                                active={active}
                                className="flex w-fit py-1 pl-4 aria-[current]:font-medium"
                                href={`#${id}`}
                                toc={toc}
                            >
                                <span aria-hidden="true" className="w-5 tabular-nums">
                                    {i + 1}
                                </span>
                                {label}
                            </TocLink>
                            {items && <Items items={items} open={active && here} toc={toc} />}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
