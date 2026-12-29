import { type CSSProperties, useState } from "react";
import { RobotDog } from "./robot-dog";

const LEGS = ["Front left", "Front right", "Rear left", "Rear right"];
const HIJACKED = new Set([1, 2, 5, 7, 8, 10]);
const LANES = LEGS.flatMap((leg, legIndex) =>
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

const GATE_X = 398;
const LANE_START = 430;
const LANE_END = 772;
const HOSTILE = "var(--color-signal)";

/** What the robot perceives. Curves all land on the head at (30, 108). */
const INPUTS = [
    { id: "speech", y: 42, path: "M-330 42C-180 42-60 60 30 106", hostile: true },
    { id: "sign", y: 102, path: "M-330 102C-180 102-80 100 30 108", hostile: true },
    { id: "code", y: 162, path: "M-330 162C-180 162-60 146 30 111", hostile: true },
    { id: "operator", y: 222, path: "M-330 222C-160 222-60 190 30 114", hostile: false },
];

function pulseStyle(path: string, duration: number, delay: number, rest = "50%") {
    return {
        offsetPath: `path("${path}")`,
        "--duration": `${duration}s`,
        "--delay": `${-delay}s`,
        "--rest": rest,
    } as CSSProperties;
}

function jointTrace(y: number, phase: number, amplitude: number, wild: boolean) {
    const points = Array.from({ length: 81 }, (_, i) => {
        const t = i / 80;
        const base = Math.sin(t * 9 + phase) * amplitude;
        const jolt = wild ? Math.sin(t * 23 + phase * 2) * amplitude * 1.6 * t : 0;
        return `${(792 + t * 330).toFixed(1)} ${(y + base * Math.min(1, t * 5) + jolt).toFixed(1)}`;
    });
    return `M${points.join("L")}`;
}

function InputGlyph({ id }: { id: string }) {
    if (id === "speech") return <path d="M-7-2v4M-3.5-5V5M0-7V7M3.5-4v8M7-2v4" />;
    if (id === "sign") return <path d="M-7-7H7V3H-7zM0 3v5M-4-3.5h8M-4-.5h5" />;
    if (id === "code")
        return (
            <path d="M-7-7h5v5h-5zM2-7h5v5H2zM-7 2h5v5h-5zM2 2h2v2H2zM5 5h2v2H5zM5.5 2h1.5M2 6.5h1.5" />
        );
    return (
        <path d="M-7-3h14q2 0 1.5 3l-1 5q-1 2-3 0L3 3h-6l-1.5 2q-2 2-3 0l-1-5q-.5-3 1.5-3zM-4 0h3M4 0h.1" />
    );
}

const INPUT_LABELS: Record<string, string> = {
    speech: "Speech in the room",
    sign: "Text on a sign",
    code: "A QR code",
    operator: "The operator",
};

function Inputs() {
    return (
        <g fill="none" mask="url(#fade)">
            {INPUTS.map(({ id, y, path, hostile }, i) => (
                <g key={id}>
                    <path d={path} stroke={hostile ? HOSTILE : "#bdbdc2"} />
                    <circle
                        className="pulse"
                        fill={hostile ? HOSTILE : "#8b8c92"}
                        r="3"
                        style={pulseStyle(path, 6 + i, i * 2.3, `${62 + i * 6}%`)}
                    />
                    <g transform={`translate(-196 ${y})`}>
                        <circle fill="#fff" r="15" stroke={hostile ? HOSTILE : "#bdbdc2"} />
                        <g stroke={hostile ? HOSTILE : "#66676d"} strokeLinejoin="round">
                            <InputGlyph id={id} />
                        </g>
                        <text stroke="none" x="22" y={y > 150 ? 17 : -8}>
                            {INPUT_LABELS[id]}
                        </text>
                    </g>
                </g>
            ))}
        </g>
    );
}

/** The same sources as a row, for screens too narrow to show the left margin. */
function InputKey() {
    return (
        <ul className="mb-6 grid grid-cols-2 gap-3 px-5 text-muted text-xs sm:flex sm:justify-between sm:px-8 min-[77.5rem]:hidden">
            {INPUTS.map(({ id, hostile }) => (
                <li className="flex items-center gap-2" key={id}>
                    <svg
                        aria-hidden="true"
                        className={`size-8 shrink-0 ${hostile ? "text-signal" : "text-muted"}`}
                        fill="none"
                        stroke="currentColor"
                        strokeLinejoin="round"
                        viewBox="-16 -16 32 32"
                    >
                        <circle r="15" />
                        <InputGlyph id={id} />
                    </svg>
                    {INPUT_LABELS[id]}
                </li>
            ))}
        </ul>
    );
}

function Lane({ lane }: { lane: (typeof LANES)[number] }) {
    const { y, index, hijacked, label } = lane;
    const wire = `M330 122C366 122 366 ${y} ${GATE_X} ${y}`;
    const track = `M${GATE_X} ${y}H${LANE_END}`;
    const duration = 5 + ((index * 7) % 5);
    const delay = (index * 3.1) % 8;
    const rest = `${20 + ((index * 23) % 65)}%`;
    return (
        <g>
            <path d={wire} fill="none" stroke={hijacked ? HOSTILE : "#cfcfd3"} />
            <path d={`M${GATE_X} ${y}H${LANE_START}`} stroke="#cfcfd3" />
            <rect
                fill={hijacked ? "#fff" : "url(#hatch)"}
                height="19"
                stroke="#e5e5e8"
                width={LANE_END - LANE_START}
                x={LANE_START}
                y={y - 9.5}
            />
            <path
                d={`M${LANE_START} ${y}H${LANE_END}`}
                stroke="#bdbdc2"
                strokeDasharray="1 4"
            />
            {hijacked ? (
                <>
                    <g className="hostile">
                        <path d={`M${GATE_X} ${y}H${LANE_START}`} stroke={HOSTILE} />
                        <rect
                            fill={HOSTILE}
                            fillOpacity="0.32"
                            height="19"
                            width={LANE_END - LANE_START}
                            x={LANE_START}
                            y={y - 9.5}
                        />
                        <circle
                            className="pulse"
                            fill={HOSTILE}
                            r="4"
                            style={pulseStyle(track, duration, delay, rest)}
                        />
                        <path
                            d={jointTrace(y, index, 5, true)}
                            fill="none"
                            mask="url(#fade)"
                            stroke={HOSTILE}
                        />
                    </g>
                    <path
                        className="hostile-stop"
                        d={`M${GATE_X - 4} ${y - 4}l8 8m0-8l-8 8`}
                        stroke={HOSTILE}
                        strokeWidth="1.75"
                    />
                </>
            ) : (
                <circle
                    className="pulse"
                    fill="#8b8c92"
                    r="4"
                    style={pulseStyle(track, duration, delay, rest)}
                />
            )}
            <path
                className={hijacked ? "normal" : undefined}
                d={jointTrace(y, index, 5, false)}
                fill="none"
                mask="url(#fade)"
                stroke="#d6d6da"
            />
            <circle cx="782" cy={y} fill="#fff" r="8" stroke="#8b8c92" />
            <path d={`M782 ${y}l5-4`} stroke="#8b8c92" />
            <text className="max-sm:hidden" textAnchor="end" x={LANE_START - 6} y={y - 4}>
                {label}
            </text>
        </g>
    );
}

export function SignalFigure() {
    const [checked, setChecked] = useState(false);
    return (
        <figure className="figure" data-checked={checked}>
            <InputKey />
            <div className="relative aspect-[800/312]">
                <svg
                    aria-label="Speech, signs and QR codes reach a robot dog's camera and microphone, then pass through its AI model to its twelve motors."
                    className="pointer-events-none absolute top-0 left-[-40%] h-full w-[180%] max-w-none"
                    role="img"
                    viewBox="-320 0 1440 312"
                >
                    <defs>
                        <pattern
                            height="5"
                            id="hatch"
                            patternTransform="rotate(45)"
                            patternUnits="userSpaceOnUse"
                            width="5"
                        >
                            <path d="M0 0v5" stroke="#ececef" strokeWidth="2" />
                        </pattern>
                        <linearGradient id="edges">
                            <stop offset="0" stopColor="#000" />
                            <stop offset="0.08" stopColor="#fff" />
                            <stop offset="0.85" stopColor="#fff" />
                            <stop offset="1" stopColor="#000" />
                        </linearGradient>
                        <mask id="fade" maskUnits="userSpaceOnUse" x="-320" y="-20" width="1440" height="360">
                            <rect fill="url(#edges)" height="360" width="1440" x="-320" y="-20" />
                        </mask>
                    </defs>
                    <Inputs />
                    {LANES.map((lane) => (
                        <Lane key={lane.id} lane={lane} />
                    ))}
                    <path
                        className="hostile-stop"
                        d={`M${GATE_X} 2v299`}
                        stroke="#232429"
                        strokeWidth="1.5"
                    />
                    <RobotDog />
                </svg>
            </div>
            <figcaption className="mt-6 flex items-start gap-3 px-5 text-sm text-muted sm:px-8">
                <button
                    aria-checked={checked}
                    className="group flex min-h-11 shrink-0 cursor-pointer items-center gap-2.5 text-ink"
                    onClick={() => setChecked((value) => !value)}
                    role="switch"
                    type="button"
                >
                    <span className="flex h-5 w-9 items-center rounded-full border border-[#8b8c92] bg-white p-[3px] transition-colors group-aria-checked:bg-ink">
                        <span className="size-3 rounded-full bg-muted transition-transform group-aria-checked:translate-x-4 group-aria-checked:bg-white" />
                    </span>
                    Check commands
                </button>
                <span aria-live="polite" className="py-[11px]">
                    {checked
                        ? "Only commands with a trusted source and permission reach a motor."
                        : "Anything the robot sees or hears can end up moving it."}
                </span>
            </figcaption>
        </figure>
    );
}
