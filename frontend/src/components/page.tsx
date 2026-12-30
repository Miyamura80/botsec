import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";

interface PageProps {
    /** Set on pages other than the home page, to the nav item they belong to. */
    current?: string;
    children: ReactNode;
}

export function Page({ current, children }: PageProps) {
    return (
        <div className="overflow-x-clip">
            <div className="mx-auto max-w-[800px] xl:grid xl:max-w-[1208px] xl:grid-cols-[196px_800px_1fr]">
                <Sidebar current={current} />
                <main className="border-line pb-32 xl:border-x">{children}</main>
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
