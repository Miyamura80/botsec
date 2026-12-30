import { SECTIONS, type TocSection } from "../../content";

export interface Place {
    section: string;
    /** href of the item inside the section, when one stands out. */
    item?: string;
}

/**
 * How far down the viewport the reader is taken to be: 35%, sliding to the
 * bottom edge over the last stretch of the page so short last sections get a
 * turn.
 */
function readingLine() {
    const height = window.innerHeight;
    const remaining =
        document.documentElement.scrollHeight - window.scrollY - height;
    const slide = Math.max(0, 1 - remaining / (height * 0.3));
    return height * (0.35 + 0.65 * slide);
}

function boxOf(id: string) {
    return document.getElementById(id)?.getBoundingClientRect();
}

/**
 * The item being read. Items that sit side by side have no order to follow, so
 * there it is the one the address names.
 */
function itemAt(section: TocSection, line: number) {
    const placed = (section.items ?? []).flatMap(({ href }) => {
        const box = href.startsWith("#") ? boxOf(href.slice(1)) : undefined;
        return box ? [{ href, top: box.top }] : [];
    });
    if (new Set(placed.map(({ top }) => Math.round(top))).size < placed.length) {
        return placed.find(({ href }) => href === window.location.hash)?.href;
    }
    return placed.filter(({ top }) => top <= line).at(-1)?.href;
}

export function placeInView(): Place {
    const line = readingLine();
    const section =
        SECTIONS.filter(({ id }) => (boxOf(id)?.top ?? Infinity) <= line).at(-1) ??
        SECTIONS[0];
    return { section: section.id, item: itemAt(section, line) };
}

/** Where a link inside the page leads, or nothing if it leads elsewhere. */
export function placeOf(hash: string): Place | undefined {
    for (const { id, items } of SECTIONS) {
        if (hash === `#${id}`) return { section: id };
        if (items?.some(({ href }) => href === hash)) {
            return { section: id, item: hash };
        }
    }
}

/** How much of a section has been read, from 0 to 1. */
export function readFraction(id: string) {
    const box = boxOf(id);
    if (!box?.height) return 0;
    return Math.min(1, Math.max(0, (readingLine() - box.top) / box.height));
}
