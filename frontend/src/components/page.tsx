import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { TocTab } from "./toc/toc-tab";
import { useReadingPlace } from "./toc/use-reading-place";
import { useToc } from "./toc/use-toc";

interface PageProps {
    /** Set on pages other than the home page, to the nav item they belong to. */
    current?: string;
    children: ReactNode;
}

export function Page({ current, children }: PageProps) {
    useReadingPlace();
    const toc = useToc(current);
    return (
        <div className="overflow-x-clip">
            <div className="mx-auto max-w-[800px] rail:grid rail:max-w-[1044px] rail:grid-cols-[196px_minmax(0,1fr)] rail:px-6 xl:max-w-[1208px] xl:grid-cols-[196px_800px_1fr] xl:px-0">
                {/* One sticky rail between phone and full width, no box otherwise. */}
                <div className="contents rail:sticky rail:top-0 rail:-ml-6 rail:flex rail:h-svh rail:flex-col rail:overflow-y-auto rail:pt-[clamp(24px,100svh-574px,126px)] rail:pb-7 rail:pl-6 xl:contents">
                    <Sidebar toc={toc} />
                    {toc.here && (
                        <div className="hidden rail:mt-7 rail:block xl:col-start-3 xl:row-start-1 xl:mt-0">
                            <TocTab toc={toc} />
                        </div>
                    )}
                </div>
                <main className="border-line pb-32 rail:col-start-2 rail:row-start-1 rail:border-x">{children}</main>
            </div>
            <footer className="border-line border-t bg-wash">
                <div className="mx-auto flex max-w-[800px] items-center justify-between gap-4 px-5 py-10 text-muted text-sm sm:px-8 rail:max-w-[1044px] rail:px-6 xl:max-w-[1208px] xl:px-0">
                    <span>botsec, security for physical AI</span>
                    <a className="-my-3 flex min-h-11 items-center hover:text-ink" href="#top">
                        Back to top
                    </a>
                </div>
            </footer>
        </div>
    );
}
