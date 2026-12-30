import type { ReactNode } from "react";
import { HOSTILE, HOSTILE_TINT, INK } from "./parts";

function Limb({
    d,
    width,
    fill = "#fff",
    line = INK,
}: { d: string; width: number; fill?: string; line?: string }) {
    return (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={d} stroke={line} strokeWidth={width} />
            <path d={d} stroke={fill} strokeWidth={width - 2.6} />
        </g>
    );
}

/** The attacker: 250 tall, feet at the origin, facing right. Always orange. */
export function Attacker({
    x,
    y,
    scale = 1,
    flip = false,
    elbow,
    hand,
    children,
}: {
    x: number;
    y: number;
    scale?: number;
    flip?: boolean;
    elbow: string;
    hand: string;
    /** Whatever they are holding, in the same coordinates. */
    children?: ReactNode;
}) {
    return (
        <g
            fill="#fff"
            stroke={HOSTILE}
            strokeLinejoin="round"
            strokeWidth={1.3 / scale}
            transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
        >
            <path d="M3-9H16Q25-7 27 0H3ZM-14-9H-1Q8-7 10 0H-14Z" fill={HOSTILE} />
            <path d="M-17-126H18L18-8H4L1-98L-1-8H-15Z" />
            <path d="M-5-214V-199H9V-214Z" />
            <path
                d="M-6-203C-15-201-20-196-20-186L-18-122H19L18-186C18-196 14-201 9-203Q2-197-6-203Z"
                fill={HOSTILE_TINT}
            />
            <path d="M-9-232C-9-244-2-249 5-249C14-249 18-242 18-233L20-227L17-225C17-215 14-211 7-211C-3-211-9-220-9-232Z" />
            <path
                d="M-9-222C-14-232-13-252 4-253C13-254 18-249 18-242C12-239 6-239 2-240C2-234 0-229-3-228C-4-224-6-221-9-222Z"
                fill={HOSTILE}
            />
            {children}
            <Limb d={`M${elbow}L${hand}`} line={HOSTILE} width={9} />
            <Limb
                d={`M-2-190L${elbow}`}
                fill={HOSTILE_TINT}
                line={HOSTILE}
                width={14}
            />
        </g>
    );
}

/** Holding up a sign, mid-sentence. */
export function Speaker({ x, y, scale }: { x: number; y: number; scale: number }) {
    return (
        <g>
            <Attacker elbow="22-142" hand="58-136" scale={scale} x={x} y={y}>
                <path d="M58-120V-150" strokeWidth="3" />
                <path d="M32-188H88V-150H32Z" />
                <path d="M42-176H78M42-165H68" />
                <path
                    d="M28-228A9 9 0 0 1 28-215M35-233A16 16 0 0 1 35-210M42-238A23 23 0 0 1 42-205"
                    fill="none"
                    strokeLinecap="round"
                    strokeWidth="1.75"
                />
            </Attacker>
        </g>
    );
}

export function Caller({
    x,
    y,
    scale,
    flip,
}: { x: number; y: number; scale: number; flip?: boolean }) {
    return (
        <Attacker elbow="16-152" flip={flip} hand="40-174" scale={scale} x={x} y={y}>
            <path d="M38-194H49V-172H38Z" fill={HOSTILE} />
        </Attacker>
    );
}

/** A small figure at a desk beyond the horizon. */
export function FarAway({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <path
                d={`M${x - 62} ${y}Q${x} ${y - 16} ${x + 62} ${y}`}
                fill="none"
                stroke={HOSTILE}
                strokeWidth="1.25"
            />
            <Attacker elbow="12-150" hand="42-142" scale={0.32} x={x - 12} y={y - 7} />
            <g fill="#fff" stroke={HOSTILE} strokeWidth="1.25">
                <path
                    d={`M${x - 2} ${y - 48}h22M${x + 2} ${y - 48}v41M${x + 16} ${y - 48}v41`}
                />
                <path d={`M${x + 4} ${y - 61}h13v11h-13z`} />
            </g>
        </g>
    );
}

export function Parcel({ x, y }: { x: number; y: number }) {
    return (
        <g
            stroke={HOSTILE}
            strokeLinejoin="round"
            strokeWidth="1.5"
            transform={`translate(${x} ${y})`}
        >
            <path d="M0-46L30-56L58-46V-10L28 0L0-10Z" fill={HOSTILE_TINT} />
            <path d="M0-46L28-36L58-46M28-36V0" fill="none" />
            <path d="M14-51L43-41V-29" fill="none" />
        </g>
    );
}
