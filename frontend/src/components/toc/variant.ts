export type TocVariant = "a" | "b" | "c";

const DEFAULT: TocVariant = "b";
const KEY = "toc";

/** `?toc=a|b|c` in a dev build, kept for the tab so links keep the choice. */
function chosen(): TocVariant {
    const asked = new URLSearchParams(window.location.search).get(KEY);
    if (asked) window.sessionStorage.setItem(KEY, asked);
    const kept = window.sessionStorage.getItem(KEY);
    return kept === "a" || kept === "b" || kept === "c" ? kept : DEFAULT;
}

export const TOC_VARIANT = import.meta.env.DEV ? chosen() : DEFAULT;
