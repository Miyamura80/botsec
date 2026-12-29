import { HOSTILE, LANES, pulseStyle } from "../signals";
import { InputGlyph } from "./input-glyph";
import { RobotDog } from "./robot-dog";

const HEAD = "32 171";
/** The wiring loom, from the back of the robot down to the fan of motor wires. */
const TRUNK = "M308 184C340 184 350 200 350 226V316";
const GATE_Y = 368;
const LANE_TOP = 386;
const LANE_BOTTOM = 476;

const SOURCES = [
    { id: "speech", x: 48, label: ["Speech in", "the room"], hostile: true },
    { id: "sign", x: 136, label: ["Text on", "a sign"], hostile: true },
    { id: "code", x: 224, label: ["A QR", "code"], hostile: true },
    { id: "operator", x: 312, label: ["The", "operator"], hostile: false },
];

function Source({ source, index }: { source: (typeof SOURCES)[number]; index: number }) {
    const { id, x, label, hostile } = source;
    const path = `M${x} 78C${x} 128 6 118 ${HEAD}`;
    return (
        <g>
            <path d={path} fill="none" stroke={hostile ? HOSTILE : "#bdbdc2"} />
            <circle
                className="pulse"
                fill={hostile ? HOSTILE : "#8b8c92"}
                r="3"
                style={pulseStyle(path, 4 + index, index * 1.7, `${30 + index * 12}%`)}
            />
            <g
                fill="none"
                stroke={hostile ? HOSTILE : "#66676d"}
                strokeLinejoin="round"
                transform={`translate(${x} 20)`}
            >
                <circle r="17" />
                <InputGlyph id={id} />
            </g>
            <text textAnchor="middle" x={x} y="53">
                {label[0]}
                <tspan dy="13" x={x}>
                    {label[1]}
                </tspan>
            </text>
        </g>
    );
}

function TallLane({ lane }: { lane: (typeof LANES)[number] }) {
    const { index, hijacked } = lane;
    const x = 26 + index * 28;
    const height = LANE_BOTTOM - LANE_TOP;
    const pulse = pulseStyle(
        `M${x} ${GATE_Y}V${LANE_BOTTOM}`,
        3 + ((index * 7) % 4),
        (index * 3.1) % 6,
        `${25 + ((index * 23) % 60)}%`,
    );
    return (
        <g>
            <path
                d={`M350 314C350 344 ${x} 330 ${x} ${GATE_Y}`}
                fill="none"
                stroke={hijacked ? HOSTILE : "#cfcfd3"}
            />
            <path d={`M${x} ${GATE_Y}V${LANE_TOP}`} stroke="#cfcfd3" />
            <rect
                fill={hijacked ? "#fff" : "url(#hatch-tall)"}
                height={height}
                stroke="#e5e5e8"
                width="19"
                x={x - 9.5}
                y={LANE_TOP}
            />
            <path
                d={`M${x} ${LANE_TOP}V${LANE_BOTTOM}`}
                stroke="#bdbdc2"
                strokeDasharray="1 4"
            />
            {hijacked ? (
                <>
                    <g className="hostile">
                        <path d={`M${x} ${GATE_Y}V${LANE_TOP}`} stroke={HOSTILE} />
                        <rect
                            fill={HOSTILE}
                            fillOpacity="0.32"
                            height={height}
                            width="19"
                            x={x - 9.5}
                            y={LANE_TOP}
                        />
                        <circle className="pulse" fill={HOSTILE} r="4" style={pulse} />
                    </g>
                    <path
                        className="hostile-stop"
                        d={`M${x - 4} ${GATE_Y - 4}l8 8m0-8l-8 8`}
                        stroke={HOSTILE}
                        strokeWidth="1.75"
                    />
                </>
            ) : (
                <circle className="pulse" fill="#8b8c92" r="4" style={pulse} />
            )}
            <circle cx={x} cy={LANE_BOTTOM + 11} fill="#fff" r="8" stroke="#8b8c92" />
            <path d={`M${x} ${LANE_BOTTOM + 11}l5-4`} stroke="#8b8c92" />
        </g>
    );
}

/** The hero drawing turned on its side for phones: sources, robot, then motors. */
export function SignalFigureTall() {
    return (
        <svg
            aria-label="Speech, signs and QR codes reach a robot dog's camera and microphone, then pass through its AI model to its twelve motors."
            className="tall mx-auto block w-full max-w-[440px] px-1 sm:hidden"
            role="img"
            viewBox="0 0 360 518"
        >
            <defs>
                <pattern
                    height="5"
                    id="hatch-tall"
                    patternTransform="rotate(45)"
                    patternUnits="userSpaceOnUse"
                    width="5"
                >
                    <path d="M0 0v5" stroke="#ececef" strokeWidth="2" />
                </pattern>
            </defs>
            {SOURCES.map((source, i) => (
                <Source index={i} key={source.id} source={source} />
            ))}
            <path d={TRUNK} fill="none" stroke={HOSTILE} strokeWidth="1.5" />
            {LANES.map((lane) => (
                <TallLane key={lane.id} lane={lane} />
            ))}
            <path
                className="hostile-stop"
                d={`M12 ${GATE_Y}H348`}
                stroke="#232429"
                strokeWidth="1.5"
            />
            <g transform="translate(4 72) scale(0.92)">
                <RobotDog />
            </g>
            <text textAnchor="middle" x="180" y="513">
                Its 12 motors
            </text>
        </svg>
    );
}
