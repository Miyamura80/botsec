interface LimbProps {
    from: [number, number];
    to: [number, number];
    widths: [number, number];
}

/** A tapered leg segment drawn between two joints. */
function Limb({ from, to, widths }: LimbProps) {
    const angle = Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.PI / 2;
    const offset = (point: [number, number], width: number) =>
        `${point[0] + (Math.cos(angle) * width) / 2} ${point[1] + (Math.sin(angle) * width) / 2}`;
    const [start, end] = widths;
    return (
        <path
            d={`M${offset(from, start)}L${offset(to, end)}L${offset(to, -end)}L${offset(from, -start)}Z`}
        />
    );
}

function Leg({ x, lean = 0 }: { x: number; lean?: number }) {
    const hip: [number, number] = [x, 142];
    const knee: [number, number] = [x + 44 + lean, 204];
    const foot: [number, number] = [x + 2 + lean * 2, 280];
    return (
        <g>
            <Limb from={knee} to={foot} widths={[13, 7]} />
            <Limb from={hip} to={knee} widths={[30, 17]} />
            <circle cx={hip[0]} cy={hip[1]} r="19" />
            <circle cx={hip[0]} cy={hip[1]} r="12" />
            <circle cx={hip[0]} cy={hip[1]} r="3" />
            <circle cx={knee[0]} cy={knee[1]} r="9.5" />
            <circle cx={knee[0]} cy={knee[1]} r="3.5" />
            <path d={`M${foot[0] - 7} 281a7 7 0 0 1 14 0v5h-14z`} />
        </g>
    );
}

const VENTS = Array.from({ length: 19 }, (_, i) => 158 + i * 5);

/** Side view of a quadruped, facing left towards whatever it perceives. */
export function RobotDog() {
    return (
        <g fill="#fff" stroke="#8b8c92" strokeLinejoin="round">
            <g stroke="#cfcfd3">
                <Leg lean={-10} x={146} />
                <Leg lean={-10} x={298} />
            </g>
            <path d="M20 286.5h335" stroke="#cfcfd3" />
            <path d="M104 98h190q22 0 26 20l4 18q2 20-18 20H112q-14 0-16-14l-5-28q-1-16 13-16z" />
            <path d="M104 106h188q15 0 18 14" fill="none" stroke="#cfcfd3" />
            <rect height="26" rx="3" width="100" x="154" y="116" />
            {VENTS.map((x) => (
                <path d={`M${x} 119v20`} key={x} stroke="#cfcfd3" />
            ))}
            <path d="M176 98v-9q0-5 5-5h36q5 0 5 5v9M184 84v-6h30v6" />
            <path d="M286 98V74" />
            <circle cx="286" cy="72" r="2.5" />
            <path d="M92 104 60 84q-6-4-13 0l-12 8q-6 4-6 12v22q0 9 9 11l54 9z" />
            <path d="M60 84v58" fill="none" stroke="#cfcfd3" />
            <circle cx="42" cy="108" r="9" />
            <circle cx="42" cy="108" r="5" />
            <circle cx="42" cy="108" fill="#232429" r="2" stroke="none" />
            <path d="M37 126h10M37 129.5h10" />
            <path d="M34 137.5q2 13 14 13h6q9 0 10-9z" />
            <Leg x={122} />
            <Leg x={272} />
        </g>
    );
}
