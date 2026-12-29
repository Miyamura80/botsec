import { type CSSProperties, useId } from "react";

type Point = [number, number];

const INK = "#55565c";
const MID = "#8b8c92";
const SOFT = "#cfcfd3";
const TONE = "#ededf0";
const DARK = "#232429";
const SIGNAL = "var(--color-signal)";

const BODY =
    "M92 112C100 104 114 101 132 101H276C300 101 316 106 323 118L329 131C332 142 326 151 312 153L290 155H128C108 155 96 150 91 140Z";
const HEAD =
    "M97 108L66 97C56 94 47 95 41 99L35 104C30 108 29 112 31 118L36 131C38 137 43 140 50 141L93 147Z";
const LIDAR = "M47 140C48 150 53 155 61 155S74 150 75 143Z";

/** Camera to chip, then chip to the motor wiring that leaves at the back. */
const WIRE_IN = "M56 111H92C104 111 106 117 118 117H150";
const WIRE_OUT =
    "M194 126H198Q202 126 202 122V111Q202 107 206 107H288C308 107 308 122 330 122";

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
}

function Leg({ hip, knee, foot, far = false }: LegProps) {
    const thigh = distance(hip, knee);
    const stroke = far ? SOFT : INK;
    return (
        <g fill={far ? "#fafafb" : "#fff"} stroke={stroke}>
            <g transform={limbTransform(knee, foot)}>
                <path d={calfPath(distance(knee, foot))} fill={far ? undefined : TONE} />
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
                        <circle cx={thigh} fill={TONE} r="5.5" />
                        <circle cx={thigh} fill={INK} r="1.75" stroke="none" />
                    </>
                )}
            </g>
            {!far && (
                <g transform={`translate(${hip.join(" ")})`}>
                    <circle fill={TONE} r="14.5" />
                    <path d={MOTOR_SPOKES} strokeWidth="1.5" />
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
            <path clipPath={`url(#${id})`} d={d} fill="#fff" stroke={TONE} strokeWidth="9" />
            <path d={d} fill="none" stroke={INK} strokeWidth="1.25" />
        </g>
    );
}

function Electronics() {
    return (
        <g>
            <rect fill="#fff" height="27" rx="3" stroke={INK} width="52" x="208" y="115" />
            <path d="M221 115v27M234 115v27M247 115v27" stroke={SOFT} />
            <path d="M260 124h3v9h-3" fill="none" stroke={INK} />
            <path
                d="M158 111v-4M167 111v-4M177 111v-4M186 111v-4M158 143v4M167 143v4M177 143v4M186 143v4"
                stroke={INK}
                strokeWidth="1.5"
            />
            <rect fill={DARK} height="32" rx="2.5" width="44" x="150" y="111" />
            <rect fill="none" height="16" rx="1" stroke="#fff" width="22" x="161" y="119" />
        </g>
    );
}

function SignalPath() {
    const pulse = (path: string, delay: string, rest: string) =>
        ({
            offsetPath: `path("${path}")`,
            "--duration": "3s",
            "--delay": delay,
            "--rest": rest,
        }) as CSSProperties;
    return (
        <g fill="none" stroke={SIGNAL} strokeWidth="1.5">
            <path d={WIRE_IN} />
            <path d={WIRE_OUT} />
            <g fill={SIGNAL} stroke="none">
                <circle className="pulse" r="3" style={pulse(WIRE_IN, "0s", "45%")} />
                <circle className="pulse" r="3" style={pulse(WIRE_OUT, "-1.5s", "60%")} />
            </g>
        </g>
    );
}

/** Cutaway of a quadruped, facing left towards whatever it perceives. */
export function RobotDog() {
    // The page holds two copies of the dog, so clip ids must be unique.
    const id = useId();
    return (
        <g strokeLinejoin="round">
            <Leg far foot={[152, 280]} hip={[144, 146]} knee={[196, 207]} />
            <Leg far foot={[311, 280]} hip={[303, 146]} knee={[352, 207]} />
            <path d="M20 286.5h335" stroke={SOFT} />
            <path d="M172 101l5-9h42l5 9M186 92v-6q0-3 3-3h18q3 0 3 3v6" fill="#fff" stroke={INK} />
            <path d={LIDAR} fill={DARK} />
            <Shell d={BODY} id={`${id}-body`} />
            <Shell d={HEAD} id={`${id}-head`} />
            <Electronics />
            <Leg foot={[131, 280]} hip={[124, 146]} knee={[183, 205]} />
            <Leg foot={[290, 280]} hip={[283, 146]} knee={[342, 205]} />
            <SignalPath />
            <path d="M32 103h9v17h-7l-4-8z" fill={DARK} />
            <rect fill="#fff" height="17" rx="2" stroke={INK} width="15" x="41" y="103" />
            <path d="M45 127v5M49 126v7M53 127v5" stroke={INK} strokeLinecap="round" />
        </g>
    );
}
