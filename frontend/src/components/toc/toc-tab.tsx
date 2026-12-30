import { SECTIONS } from "../../content";
import { TocLink } from "./toc-link";
import type { Toc } from "./use-toc";

const ROW = 32;

/** A: a plain list whose current entry sits in a tab hung on the column rule. */
export function TocTab({ toc }: { toc: Toc }) {
    const at = SECTIONS.findIndex(({ id }) => id === toc.place.section);
    return (
        <nav aria-labelledby="toc-tab-title" className="sticky top-0 pt-[126px]">
            <p className="pl-7 text-muted text-xs" id="toc-tab-title">
                On this page
            </p>
            <div className="relative mt-3">
                <span
                    aria-hidden="true"
                    className="-left-px absolute top-0 h-8 w-40 border-ink border-l-2 bg-wash transition-transform duration-300 motion-reduce:transition-none"
                    style={{ transform: `translateY(${at * ROW}px)` }}
                />
                <ul className="relative text-[13px] tracking-[0.02em]">
                    {SECTIONS.map(({ id, label }, i) => (
                        <li key={id}>
                            <TocLink
                                active={i === at}
                                className="flex h-8 w-40 items-center pl-7 -outline-offset-2"
                                href={`#${id}`}
                                toc={toc}
                            >
                                {i === 0 ? "Top" : label}
                            </TocLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
