import { SECTIONS } from "../../content";
import { TocLink } from "./toc-link";
import type { Toc } from "./use-toc";

/** A plain list whose current entry sits in a tab, hung on the column rule at full width. */
export function TocTab({ toc }: { toc: Toc }) {
    const at = SECTIONS.findIndex(({ id }) => id === toc.section);
    return (
        <nav aria-labelledby="toc-tab-title" className="-ml-3 xl:sticky xl:top-0 xl:ml-0 xl:pt-[126px]">
            <p className="pl-3 text-muted xl:pl-7 text-xs" id="toc-tab-title">
                On this page
            </p>
            <div className="relative mt-2 xl:mt-3">
                <span
                    aria-hidden="true"
                    className="-left-px absolute top-0 h-7 w-40 xl:h-8 border-ink border-l-2 bg-wash transition-transform duration-300 motion-reduce:transition-none"
                    style={{ transform: `translateY(${at * 100}%)` }}
                />
                <ul className="relative text-[13px] tracking-[0.02em]">
                    {SECTIONS.map(({ id, label }, i) => (
                        <li key={id}>
                            <TocLink
                                active={i === at}
                                className="flex h-7 w-40 items-center pl-3 xl:h-8 xl:pl-7 -outline-offset-2"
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
