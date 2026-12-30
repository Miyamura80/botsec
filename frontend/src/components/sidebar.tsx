import { JOIN_URL, REPO_URL } from "../content";
import { Mark } from "./icons";
import { TocMenu } from "./toc/toc-menu";
import { TocOutline } from "./toc/toc-outline";
import { TocRuler } from "./toc/toc-ruler";
import type { Toc } from "./toc/use-toc";
import type { TocVariant } from "./toc/variant";

const SITE_LINKS = [
    { label: "Home", href: "/" },
    { label: "Contributors", href: "/contributors" },
    { label: "GitHub", href: REPO_URL },
    { label: "Join", href: JOIN_URL },
];

/** Beside variation A, whose contents sit in the right-hand column. */
function SiteLinks({ here }: { here: string }) {
    return (
        <nav aria-label="Site" className="mt-6.5">
            <ul className="text-sm tracking-[0.02em]">
                {SITE_LINKS.map(({ label, href }) => (
                    <li className="last:mt-6" key={label}>
                        <a
                            aria-current={href === here ? "page" : undefined}
                            className="block w-fit py-[3px] text-muted transition-colors hover:text-ink motion-reduce:transition-none aria-[current]:text-ink"
                            href={href}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export function Sidebar({ toc, variant }: { toc: Toc; variant: TocVariant }) {
    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-line border-b bg-white px-5 sm:px-8 xl:h-svh xl:flex-col xl:items-stretch xl:border-b-0 xl:bg-transparent xl:px-0 xl:pt-[126px] xl:pb-11">
            <div>
                <a
                    className="flex min-h-11 items-center gap-2 font-display text-xl leading-none xl:min-h-0 xl:w-fit"
                    href={toc.hrefTo("#home")}
                    onClick={(event) => toc.choose(event, "#home")}
                >
                    <Mark />
                    botsec <span className="text-muted">(WIP)</span>
                </a>
                <div className="hidden xl:block">
                    {variant === "a" && (
                        <SiteLinks here={toc.here ? "/" : "/contributors"} />
                    )}
                    {variant === "b" && <TocOutline toc={toc} />}
                    {variant === "c" && <TocRuler toc={toc} />}
                </div>
            </div>
            <TocMenu toc={toc} />
            <p className="hidden items-center gap-2 text-muted text-xs xl:flex">
                <span className="size-1.5 rounded-full border border-ink" />
                Founding group forming
            </p>
        </header>
    );
}
