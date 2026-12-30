import { SECTIONS } from "../../content";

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

export function sectionInView() {
    const line = readingLine();
    const started = SECTIONS.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= line;
    });
    return (started.at(-1) ?? SECTIONS[0]).id;
}

/** The section a link leads to, or nothing if it leads elsewhere. */
export function sectionOf(hash: string) {
    return SECTIONS.find(({ id }) => hash === `#${id}`)?.id;
}
