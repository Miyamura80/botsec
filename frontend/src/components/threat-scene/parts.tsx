import { type CSSProperties, type ReactNode } from "react";
import { LOGOS, type LogoName } from "../../logos";

export const HOSTILE = "var(--color-signal)";
export const HOSTILE_TINT = "#fbe3da";
const CALM = "#b4b5ba";
export const INK = "#55565c";

/** Fades anything the chosen attack does not touch. */
export function Fade({
    on,
    to = 0,
    children,
}: { on: boolean; to?: number; children: ReactNode }) {
    return (
        <g className="fade" style={{ opacity: on ? 1 : to }}>
            {children}
        </g>
    );
}

/** A quiet link, with a small arrowhead unless `tip` is off. */
export function Link({
    d,
    hot = false,
    tip = true,
}: { d: string; hot?: boolean; tip?: boolean }) {
    const marker = hot ? "url(#tip-hot)" : "url(#tip)";
    return (
        <path
            className="ink-line"
            d={d}
            fill="none"
            markerEnd={tip ? marker : undefined}
            stroke={hot ? HOSTILE : CALM}
            strokeWidth={hot ? 1.75 : 1.25}
        />
    );
}

/** Dot that travels the attack path. Parked partway when motion is reduced. */
export function Runner({ d }: { d: string }) {
    const style = { offsetPath: `path("${d}")` } as CSSProperties;
    return <circle className="pulse" fill={HOSTILE} key={d} r="4" style={style} />;
}

export function Tips() {
    return (
        <defs>
            {[
                ["tip", CALM],
                ["tip-hot", HOSTILE],
            ].map(([id, color]) => (
                <marker
                    id={id}
                    key={id}
                    markerHeight="9"
                    markerUnits="userSpaceOnUse"
                    markerWidth="9"
                    orient="auto"
                    refX="7"
                    refY="4.5"
                >
                    <path
                        d="M2.5 .5L7 4.5L2.5 8.5"
                        fill="none"
                        stroke={color}
                        strokeWidth="1.5"
                    />
                </marker>
            ))}
        </defs>
    );
}

/** Radio waves leaving the origin, turned by `angle`. */
export function Waves({ x, y, angle }: { x: number; y: number; angle: number }) {
    return (
        <path
            d="M8-7A11 11 0 0 1 8 7M14-12A18 18 0 0 1 14 12M20-17A26 26 0 0 1 20 17"
            fill="none"
            stroke={HOSTILE}
            strokeLinecap="round"
            strokeWidth="1.75"
            transform={`translate(${x} ${y}) rotate(${angle})`}
        />
    );
}

const MODELS: LogoName[] = ["claude", "chatgpt", "gemini"];

/** The remote model: 160 by 104 at scale 1. */
export function Cloud({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <path
                d="M36 102C14 102 3 87 3 71C3 55 15 44 31 43C33 22 50 7 72 7C89 7 103 16 110 30C114 28 118 27 123 27C139 27 151 40 150 55C155 59 158 66 158 73C158 90 146 102 128 102Z"
                fill="#fff"
                stroke={INK}
                strokeWidth={1.25 / scale}
            />
            {MODELS.map((model, i) => (
                <image
                    height="25"
                    href={LOGOS[model].src}
                    key={model}
                    width="25"
                    x={33 + i * 34}
                    y="42"
                >
                    <title>{LOGOS[model].name}</title>
                </image>
            ))}
            <text textAnchor="middle" x="80" y="89">
                Remote AI model
            </text>
        </g>
    );
}

export function Laptop({ x, y, hot }: { x: number; y: number; hot: boolean }) {
    const line = hot ? HOSTILE : INK;
    return (
        <g
            className="ink-line"
            stroke={line}
            strokeLinejoin="round"
            strokeWidth={hot ? 2 : 1.25}
            transform={`translate(${x} ${y})`}
        >
            <rect
                fill={hot ? HOSTILE_TINT : "var(--color-hardware)"}
                height="60"
                rx="3"
                width="92"
                x="-46"
                y="-65"
            />
            <rect fill="#fff" height="48" stroke="none" width="80" x="-40" y="-59" />
            <path d="M-46-5H46L57-1Q56 0 53 0H-53Q-56 0-57-1Z" fill="#fff" />
            <path d="M-28-49l7 6-7 6M-16-37h14" fill="none" />
        </g>
    );
}
