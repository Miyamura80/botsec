import { JOIN_URL, REPO_URL } from "../content";
import { GitHubMark, Mark } from "./icons";
import { TocMenu } from "./toc/toc-menu";
import type { Toc } from "./toc/use-toc";

const SITE_LINKS = [
    { label: "Home", href: "/" },
    { label: "Contributors", href: "/contributors" },
    { label: "GitHub", href: REPO_URL },
    { label: "Join", href: JOIN_URL },
];

function SiteLinks({ here }: { here: string }) {
    return (
        <nav aria-label="Site" className="mt-6.5">
            <ul className="text-sm tracking-[0.02em]">
                {SITE_LINKS.map(({ label, href }) => (
                    <li className="last:mt-6" key={label}>
                        <a
                            aria-current={href === here ? "page" : undefined}
                            className="flex w-fit items-center gap-1.5 py-[3px] text-muted transition-colors hover:text-ink motion-reduce:transition-none aria-[current]:text-ink"
                            href={href}
                        >
                            {label}
                            {href === REPO_URL && <GitHubMark />}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export function Sidebar({ toc }: { toc: Toc }) {
    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-line border-b bg-white px-5 sm:px-8 rail:contents xl:flex xl:h-svh xl:flex-col xl:items-stretch xl:border-b-0 xl:bg-transparent xl:px-0 xl:pt-[126px] xl:pb-11">
            <div>
                <a
                    className="flex min-h-11 items-center gap-2 font-display text-xl leading-none rail:min-h-0 rail:w-fit"
                    href={toc.hrefTo("#home")}
                    onClick={(event) => toc.choose(event, "#home")}
                >
                    <Mark />
                    botsec <span className="text-muted">(WIP)</span>
                </a>
                <div className="hidden rail:block">
                    <SiteLinks here={toc.here ? "/" : "/contributors"} />
                </div>
            </div>
            <TocMenu toc={toc} />
            <p className="hidden items-center gap-2 text-muted text-xs rail:order-last rail:mt-auto rail:flex rail:pt-5 xl:mt-0 xl:pt-0">
                <span className="size-1.5 rounded-full border border-ink" />
                Founding group forming
            </p>
        </header>
    );
}
