import { useId } from "react";

type Point = [number, number];

const INK = "#55565c";
const MID = "#8b8c92";
const SOFT = "#cfcfd3";
const TONE = "#ededf0";
const DARK = "#232429";
const TINT = "#fbe3da";
const SIGNAL = "var(--color-signal)";

const BODY =
    "M92 112C100 104 114 101 132 101H276C300 101 316 106 323 118L329 131C332 142 326 151 312 153L290 155H128C108 155 96 150 91 140Z";
const HEAD =
    "M97 108L66 97C56 94 47 95 41 99L35 104C30 108 29 112 31 118L36 131C38 137 43 140 50 141L93 147Z";
const LIDAR = "M47 140C48 150 53 155 61 155S74 150 75 143Z";

/** Bent-leg solver: where the knee sits for a given hip and foot. */
function kneeFor([hx, hy]: Point, [fx, fy]: Point): Point {
    const thigh = 83.4;
    const calf = 91.3;
    const reach = Math.hypot(fx - hx, fy - hy);
    const along = (thigh ** 2 - calf ** 2 + reach ** 2) / (2 * reach);
    const out = Math.sqrt(Math.max(0, thigh ** 2 - along ** 2));
    const [ux, uy] = [(fx - hx) / reach, (fy - hy) / reach];
    return [hx + ux * along + uy * out, hy + uy * along - ux * out];
}

function limbTransform(from: Point, to: Point) {
    const angle = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
    return `translate(${from.join(" ")}) rotate(${angle.toFixed(1)})`;
}

function distance(from: Point, to: Point) {
    return Math.hypot(to[0] - from[0], to[1] - from[1]);
}

/** Outline of a thigh shell, drawn along the x axis from hip to knee. */
function thighPath(length: number) {
    const at = (share: number) => (length * share).toFixed(1);
    return `M0-20C${at(0.38)}-20 ${at(0.55)}-10 ${at(1)}-10A10 10 0 0 1 ${at(1)} 10C${at(0.6)} 10 ${at(0.42)} 20 0 20A20 20 0 0 1 0-20Z`;
}

/** Outline of a calf, drawn along the x axis from knee to foot. */
function calfPath(length: number) {
    const at = (share: number) => (length * share).toFixed(1);
    return `M0 7.5C${at(0.25)} 8.5 ${at(0.5)} 3.5 ${at(0.97)} 4V-3.5C${at(0.5)}-5 ${at(0.25)}-7 0-7.5Z`;
}

const MOTOR_SPOKES = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    const point = (radius: number) =>
        `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`;
    return `M${point(7.5)}L${point(12)}`;
}).join("");

interface LegProps {
    hip: Point;
    knee: Point;
    foot: Point;
    far?: boolean;
    driven?: boolean;
}

function Leg({ hip, knee, foot, far = false, driven = false }: LegProps) {
    const thigh = distance(hip, knee);
    const stroke = far ? SOFT : INK;
    return (
        <g fill={far ? "#fafafb" : "#fff"} stroke={stroke}>
            <g transform={limbTransform(knee, foot)}>
                <path
                    d={calfPath(distance(knee, foot))}
                    fill={far ? undefined : TONE}
                />
            </g>
            <path
                d={`M${foot[0] - 7.5} ${foot[1]}a7.5 7.5 0 0 1 15 0q0 5-7.5 5t-7.5-5z`}
                fill={far ? TONE : DARK}
            />
            <g transform={limbTransform(hip, knee)}>
                <path d={thighPath(thigh)} />
                {!far && (
                    <>
                        <path
                            d={`M4-9.5L${thigh.toFixed(1)}-4.5M4 9.5L${thigh.toFixed(1)} 4.5`}
                            stroke={MID}
                        />
                        <circle
                            cx={thigh}
                            fill={driven ? TINT : TONE}
                            r="5.5"
                            stroke={driven ? SIGNAL : stroke}
                        />
                        <circle
                            cx={thigh}
                            fill={driven ? SIGNAL : INK}
                            r="1.75"
                            stroke="none"
                        />
                    </>
                )}
            </g>
            {!far && (
                <g transform={`translate(${hip.join(" ")})`}>
                    <circle
                        fill={driven ? TINT : TONE}
                        r="14.5"
                        stroke={driven ? SIGNAL : stroke}
                    />
                    <path
                        d={MOTOR_SPOKES}
                        stroke={driven ? SIGNAL : stroke}
                        strokeWidth="1.5"
                    />
                    <circle r="5" />
                </g>
            )}
        </g>
    );
}

/** A shape with a tinted rim, so it reads as a shell that has been cut open. */
function Shell({ id, d }: { id: string; d: string }) {
    return (
        <g>
            <clipPath id={id}>
                <path d={d} />
            </clipPath>
            <path
                clipPath={`url(#${id})`}
                d={d}
                fill="#fff"
                stroke={TONE}
                strokeWidth="9"
            />
            <path d={d} fill="none" stroke={INK} strokeWidth="1.25" />
        </g>
    );
}

export interface Hot {
    /** Joints under someone else's control. */
    motors?: boolean;
    /** Camera and microphone are where it gets in. */
    senses?: boolean;
    radio?: boolean;
    firmware?: boolean;
}

const STRIDE: Point[] = [
    [180, 280],
    [282, 264],
    [98, 262],
    [318, 280],
];
const HIPS: Point[] = [
    [144, 146],
    [303, 146],
    [124, 146],
    [283, 146],
];

function leg(i: number, driven: boolean, far = false) {
    return (
        <Leg
            driven={driven}
            far={far}
            foot={STRIDE[i]}
            hip={HIPS[i]}
            knee={kneeFor(HIPS[i], STRIDE[i])}
        />
    );
}

function FarLegs() {
    return (
        <g strokeLinejoin="round">
            {leg(0, false, true)}
            {leg(1, false, true)}
        </g>
    );
}

function NearLegs({ hot }: { hot: Hot }) {
    return (
        <g strokeLinejoin="round">
            {leg(2, Boolean(hot.motors))}
            {leg(3, Boolean(hot.motors))}
        </g>
    );
}

function Rail() {
    return <path d="M172 101l4-6h68l4 6" fill="#fff" stroke={INK} />;
}

function Antenna({ hot }: { hot: Hot }) {
    const line = hot.radio ? SIGNAL : INK;
    return (
        <g stroke={line}>
            <path d="M262 101V74" strokeWidth="2" />
            <circle
                cx="262"
                cy="72"
                fill={hot.radio ? SIGNAL : "#fff"}
                r="3.5"
                strokeWidth="1.25"
            />
            <path d="M255 101h14v-4h-14z" fill="#fff" />
        </g>
    );
}

function ShellPart({ hot }: { hot: Hot }) {
    const id = useId();
    const line = hot.senses ? SIGNAL : INK;
    return (
        <g strokeLinejoin="round">
            <path d={LIDAR} fill={DARK} />
            <Shell d={BODY} id={`${id}-body`} />
            <Shell d={HEAD} id={`${id}-head`} />
            <path d="M32 103h9v17h-7l-4-8z" fill={hot.senses ? SIGNAL : DARK} />
            <rect
                fill={hot.senses ? TINT : "#fff"}
                height="17"
                rx="2"
                stroke={line}
                width="15"
                x="41"
                y="103"
            />
            <path
                d="M45 127v5M49 126v7M53 127v5"
                stroke={line}
                strokeLinecap="round"
                strokeWidth={hot.senses ? 1.75 : 1}
            />
        </g>
    );
}

/** Battery, speaker, and the firmware board every command has to cross. */
function Tray({ hot }: { hot: Hot }) {
    const line = hot.firmware ? SIGNAL : INK;
    return (
        <g>
            <rect
                fill="#fff"
                height="17"
                rx="2.5"
                stroke={INK}
                width="36"
                x="206"
                y="115"
            />
            <path d="M215 115v17M224 115v17M233 115v17" stroke={SOFT} />
            <circle
                cx="174"
                cy="123"
                fill={hot.motors ? TINT : "#fff"}
                r="8.5"
                stroke={hot.motors ? SIGNAL : INK}
            />
            <circle cx="174" cy="123" fill={hot.motors ? SIGNAL : INK} r="2" />
            <rect
                fill={hot.firmware ? SIGNAL : TONE}
                height="10"
                rx="1.5"
                stroke={line}
                strokeWidth={hot.firmware ? 2 : 1}
                width="100"
                x="156"
                y="138"
            />
            <path
                d="M165 141.5h8v3h-8zM181 141.5h14v3h-14zM203 141.5h8v3h-8zM219 141.5h8v3h-8zM235 141.5h14v3h-14z"
                fill="#fff"
                stroke={hot.firmware ? "none" : MID}
                strokeWidth=".75"
            />
        </g>
    );
}

const TRUNK = {
    /** Sensors out through the rear port. */
    sensesRear: "M56 107H84Q92 107 100 107H306Q314 107 314 115T322 122H332",
    rear: "M332 122H322Q314 122 314 115T306 107H194V138",
    radio: "M262 101V143H256",
    joints: "M156 143H138M256 143H269",
};

export type Run = keyof typeof TRUNK;

interface DogProps {
    hot: Hot;
    /** The internal runs that carry the attack. */
    runs: Run[];
}

/** The cutaway quadruped, facing left. */
export function RobotDog({ hot, runs }: DogProps) {
    return (
        <g>
            <FarLegs />
            <Antenna hot={hot} />
            <Rail />
            <ShellPart hot={hot} />
            <g fill="none" stroke={SOFT}>
                {Object.values(TRUNK).map((d) => (
                    <path d={d} key={d} />
                ))}
            </g>
            <g fill="none" stroke={SIGNAL} strokeWidth="1.75">
                {runs.map((run) => (
                    <path d={TRUNK[run]} key={run} />
                ))}
            </g>
            <Tray hot={hot} />
            <NearLegs hot={hot} />
        </g>
    );
}
