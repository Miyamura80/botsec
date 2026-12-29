import type { CSSProperties } from "react";

export const HOSTILE = "var(--color-signal)";

const LEGS = ["Front left", "Front right", "Rear left", "Rear right"];
const HIJACKED = new Set([1, 2, 5, 7, 8, 10]);
/** One lane per motor. */
export const LANES = LEGS.flatMap((leg, legIndex) =>
    ["hip", "thigh", "calf"].map((joint, jointIndex) => {
        const index = legIndex * 3 + jointIndex;
        return {
            id: `${leg} ${joint}`,
            index,
            label: String(index + 1).padStart(2, "0"),
            y: 14 + index * 25,
            hijacked: HIJACKED.has(index),
        };
    }),
);

/** Moves a dot along a path. `rest` is where it sits when motion is reduced. */
export function pulseStyle(path: string, duration: number, delay: number, rest = "50%") {
    return {
        offsetPath: `path("${path}")`,
        "--duration": `${duration}s`,
        "--delay": `${-delay}s`,
        "--rest": rest,
    } as CSSProperties;
}
