import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { TocTab } from "./toc/toc-tab";
import { useToc } from "./toc/use-toc";
import { TOC_VARIANT } from "./toc/variant";

interface PageProps {
    /** Set on pages other than the home page, to the nav item they belong to. */
    current?: string;
    children: ReactNode;
}

export function Page({ current, children }: PageProps) {
    const toc = useToc(current);
    return (
        <div className="overflow-x-clip">
            <div className="mx-auto max-w-[800px] xl:grid xl:max-w-[1208px] xl:grid-cols-[196px_800px_1fr]">
                <Sidebar toc={toc} variant={TOC_VARIANT} />
                {TOC_VARIANT === "a" && toc.here && (
                    <div className="hidden xl:col-start-3 xl:row-start-1 xl:block">
                        <TocTab toc={toc} />
                    </div>
                )}
                <main className="border-line pb-32 xl:col-start-2 xl:row-start-1 xl:border-x">{children}</main>
            </div>
            <footer className="border-line border-t bg-wash">
                <div className="mx-auto flex max-w-[800px] items-center justify-between gap-4 px-5 py-10 text-muted text-sm sm:px-8 xl:max-w-[1208px] xl:px-0">
                    <span>botsec, security for physical AI</span>
                    <a className="-my-3 flex min-h-11 items-center hover:text-ink" href="#top">
                        Back to top
                    </a>
                </div>
            </footer>
        </div>
    );
}
