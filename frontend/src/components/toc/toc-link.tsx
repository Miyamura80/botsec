import type { ReactNode } from "react";
import type { Toc } from "./use-toc";

interface TocLinkProps {
    toc: Toc;
    href: string;
    /** The section or item the reader is at. */
    active: boolean;
    className: string;
    children: ReactNode;
}

export function TocLink({ toc, href, active, className, children }: TocLinkProps) {
    return (
        <a
            aria-current={active ? (toc.here ? "location" : "page") : undefined}
            className={`text-muted transition-colors hover:text-ink motion-reduce:transition-none aria-[current]:text-ink ${className}`}
            href={toc.hrefTo(href)}
            onClick={(event) => toc.choose(event, href)}
        >
            {children}
        </a>
    );
}
