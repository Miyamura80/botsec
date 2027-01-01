import { JOIN_URL, MANIFESTO_PATH, REPO_URL, TOP_10_PATH } from "../content";
import { GitHubMark, Mark } from "./icons";
import { Soon } from "./soon";
import { TocMenu } from "./toc/toc-menu";
import type { Toc } from "./toc/use-toc";

const SITE_LINKS = [
    { label: "Home", href: "/" },
    { label: "Manifesto", href: MANIFESTO_PATH },
    { label: "Top 10", href: TOP_10_PATH, soon: true },
    { label: "Contributors", href: "/contributors" },
    { label: "GitHub", href: REPO_URL },
    { label: "Join", href: JOIN_URL },
];

const LINK = "block py-[3px] text-muted hover:text-ink aria-[current]:text-ink";
/** GitHub's own dark, and its hover shade. */
const GITHUB_BUTTON =
    "my-1.5 flex items-center gap-2 rounded-md bg-[#24292f] px-2.5 py-1 font-medium text-white hover:bg-[#32383f]";

function SiteLinks({ here }: { here: string }) {
    return (
        <nav aria-label="Site" className="mt-6.5">
            <ul className="text-sm tracking-[0.02em]">
                {SITE_LINKS.map(({ label, href, soon }) => (
                    <li className="last:mt-6" key={label}>
                        <a
                            aria-current={href === here ? "page" : undefined}
                            className={`w-fit transition-colors motion-reduce:transition-none ${href === REPO_URL ? GITHUB_BUTTON : LINK}`}
                            href={href}
                        >
                            {href === REPO_URL && <GitHubMark />}
                            {label}
                            {soon && <> <Soon /></>}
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
                    <SiteLinks here={toc.here ? "/" : `/${toc.section}`} />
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
