import type { ReactNode } from "react";
import type { ThreatId } from "../../threats";
import { Attacker, Caller, FarAway, Parcel, Speaker } from "./attackers";
import { Cloud, Fade, HOSTILE, INK, Laptop, Link, Runner, Waves } from "./parts";
import { type Hot, RobotDog, type Run } from "./robot-dog";

export interface PickProps {
    threat: ThreatId;
    pick: (id: ThreatId) => void;
}

/** What each attack lights up on the robot, and the wiring it runs along. */
const ON_ROBOT: Record<ThreatId, { hot: Hot; runs: Run[] }> = {
    model: {
        hot: { senses: true, motors: true },
        runs: ["sensesRear", "rear", "joints"],
    },
    radio: { hot: { radio: true, motors: true }, runs: ["radio", "joints"] },
    network: { hot: { motors: true }, runs: ["rear", "joints"] },
    controller: { hot: { motors: true }, runs: ["rear", "joints"] },
    firmware: { hot: { firmware: true, motors: true }, runs: ["joints"] },
};

/** Which links and boxes each attack passes through, so the rest can step back. */
function routeOf(threat: ThreatId) {
    const senses = threat === "model";
    const orders = senses || threat === "network";
    const own = threat === "controller";
    return { senses, orders, own, drives: orders || own };
}

/** Instructions coming down from the model. On a network attack they turn at `join`. */
function Instructions({
    threat,
    x,
    from,
    join,
    to,
}: { threat: ThreatId; x: number; from: number; join: number; to: number }) {
    const cut = threat === "network";
    return (
        <>
            <Link
                d={`M${x} ${from}V${cut ? join : to}`}
                hot={threat === "model"}
                tip={!cut}
            />
            {cut && <Link d={`M${x} ${join}V${to}`} hot />}
        </>
    );
}

/** Mouse and touch shortcut on the drawing. The radio group stays the real control. */
function Spot({
    id,
    x,
    y,
    w = 44,
    h = 44,
    pick,
}: {
    id: ThreatId;
    x: number;
    y: number;
    w?: number;
    h?: number;
    pick: PickProps["pick"];
}) {
    return (
        <rect
            aria-hidden="true"
            className="cursor-pointer"
            fill="transparent"
            height={h}
            onClick={() => pick(id)}
            width={w}
            x={x - w / 2}
            y={y - h / 2}
        />
    );
}

function Frame({
    box,
    tall,
    children,
}: { box: string; tall?: boolean; children: ReactNode }) {
    return (
        <svg
            aria-label="A robot dog sends what it senses to a controller, on the robot or nearby. The controller asks a remote AI model such as Claude, ChatGPT or Gemini, which returns instructions for the robot to act on. The chosen attack is drawn in orange."
            className={
                tall
                    ? "mx-auto block w-full max-w-[440px] sm:hidden"
                    : "hidden w-full sm:block"
            }
            role="img"
            viewBox={box}
        >
            {children}
        </svg>
    );
}

export function Wide({ threat, pick }: PickProps) {
    const { senses, orders, own, drives } = routeOf(threat);
    const drive = "M617 285H491";
    return (
        <Frame box="0 0 800 428">
            <path d="M0 400.5H800" stroke="#8b8c92" />
            <Link d="M491 271H617" hot={senses} />
            <Link d="M668 230V110" hot={senses} />
            <Instructions from={110} join={168} threat={threat} to={230} x={684} />
            <Link d={drive} hot={drives} />
            <Fade on={orders} to={0.4}>
                <Cloud scale={1.05} x={592} y={0} />
            </Fade>
            <g fill="#fff" stroke={INK}>
                <path d="M626 312V400M726 312V400" strokeWidth="1.5" />
                <rect height="6" width="120" x="616" y="306" />
            </g>
            <Fade on={drives} to={0.4}>
                <Laptop hot={own} x={676} y={306} />
            </Fade>
            <text textAnchor="end" x="658" y="142">
                Senses
            </text>
            <text x="696" y="142">
                Instructions
            </text>
            <text className="ink" textAnchor="middle" x="676" y="338">
                Controller
            </text>
            <text textAnchor="middle" x="676" y="356">
                nearby or
            </text>
            <text textAnchor="middle" x="676" y="372">
                onboard
            </text>
            <g transform="translate(220 171) scale(.8)">
                <RobotDog {...ON_ROBOT[threat]} />
            </g>

            <Fade on={senses}>
                <Speaker scale={1} x={90} y={400} />
                <Link d="M190 238L234 251" hot />
            </Fade>
            <Fade on={threat === "radio"}>
                <Caller flip scale={0.95} x={562} y={400} />
                <Waves angle={176} x={506} y={218} />
            </Fade>
            <Fade on={threat === "network"}>
                <FarAway x={300} y={116} />
                <Link d="M374 104C500 104 520 168 681 168" hot />
            </Fade>
            <Fade on={own}>
                <Attacker
                    elbow="10-146"
                    flip
                    hand="46-124"
                    scale={0.95}
                    x={770}
                    y={400}
                />
            </Fade>
            <Fade on={threat === "firmware"}>
                <Parcel x={98} y={400} />
                <path
                    d="M127 402V404Q127 415 138 415H386Q396 415 396 405V292"
                    fill="none"
                    markerEnd="url(#tip-hot)"
                    stroke={HOSTILE}
                    strokeWidth="1.75"
                />
            </Fade>
            {senses && <Runner d="M668 230V110" />}
            {drives && <Runner d={drive} />}
            {threat === "firmware" && (
                <Runner d="M127 404Q127 415 138 415H386Q396 415 396 405V292" />
            )}
            <Spot h={60} id="model" pick={pick} w={60} x={262} y={258} />
            <Spot id="radio" pick={pick} x={430} y={232} />
            <Spot h={90} id="network" pick={pick} w={60} x={676} y={170} />
            <Spot h={150} id="controller" pick={pick} w={120} x={676} y={312} />
            <Spot h={40} id="firmware" pick={pick} w={80} x={384} y={290} />
        </Frame>
    );
}

export function Tall({ threat, pick }: PickProps) {
    const { senses, orders, own, drives } = routeOf(threat);
    const drive = "M332 214V322Q332 334 318 334H312";
    return (
        <Frame box="0 0 360 490" tall>
            <path d="M0 462.5H360" stroke="#8b8c92" />
            <Link d="M312 325Q320 325 320 316V214" hot={senses} />
            <Link d="M278 138V106" hot={senses} />
            <Instructions from={106} join={122} threat={threat} to={138} x={294} />
            <Link d={drive} hot={drives} />
            <Fade on={orders} to={0.4}>
                <Cloud x={198} y={0} />
            </Fade>
            <Fade on={threat === "radio"}>
                <Caller scale={0.86} x={148} y={462} />
            </Fade>
            <Fade on={own}>
                <Attacker elbow="28-222" hand="38-263" scale={0.94} x={202} y={462} />
            </Fade>
            <g fill="#fff" stroke={INK}>
                <rect height="6" width="124" x="234" y="205" />
            </g>
            <Fade on={drives} to={0.4}>
                <Laptop hot={own} x={288} y={205} />
            </Fade>
            <text textAnchor="end" x="222" y="148">
                Senses up, instructions down
            </text>
            <text className="ink" textAnchor="end" x="222" y="186">
                Controller
            </text>
            <text textAnchor="end" x="222" y="203">
                nearby or onboard
            </text>
            <g transform="translate(76 256) scale(.72)">
                <RobotDog {...ON_ROBOT[threat]} />
            </g>
            <Fade on={threat === "radio"}>
                <Waves angle={0} x={200} y={305} />
            </Fade>
            <Fade on={senses}>
                <Speaker scale={0.74} x={20} y={462} />
            </Fade>
            <Fade on={threat === "network"}>
                <FarAway x={76} y={112} />
                <Link d="M140 108C190 108 200 122 291 122" hot />
            </Fade>
            <Fade on={threat === "firmware"}>
                <Parcel x={8} y={462} />
                <path
                    d="M37 464Q37 477 48 477H226Q236 477 236 467V365"
                    fill="none"
                    markerEnd="url(#tip-hot)"
                    stroke={HOSTILE}
                    strokeWidth="1.75"
                />
            </Fade>
            <Spot h={56} id="model" pick={pick} w={56} x={112} y={336} />
            <Spot id="radio" pick={pick} x={265} y={308} />
            <Spot h={44} id="network" pick={pick} w={60} x={286} y={122} />
            <Spot h={70} id="controller" pick={pick} w={110} x={290} y={176} />
            <Spot id="firmware" pick={pick} w={80} x={222} y={362} />
        </Frame>
    );
}
