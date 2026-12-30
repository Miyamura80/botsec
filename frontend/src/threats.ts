export type ThreatId = "model" | "radio" | "network" | "controller" | "firmware";

export interface Threat {
    id: ThreatId;
    /** Where the attacker is. */
    who: string;
    /** Which part of the robot's stack they come in through. */
    layer: string;
    wrong: string;
    helps: string;
}

/** General outcomes only: no attack steps, and nothing about a specific product. */
export const THREATS: Threat[] = [
    {
        id: "model",
        who: "Someone speaking",
        layer: "AI model",
        wrong: "Someone speaks or holds up a sign, and the model treats it as an order.",
        helps: "Check each instruction against what the robot is allowed to do.",
    },
    {
        id: "radio",
        who: "Someone in range",
        layer: "Nearby radio",
        wrong: "Someone within Bluetooth or Wi-Fi range connects and takes over the controls.",
        helps: "Accept only paired devices that prove who they are.",
    },
    {
        id: "network",
        who: "Someone far away",
        layer: "Network and cloud",
        wrong: "Instructions are changed on the way, or sent from a stolen cloud account.",
        helps: "Verify both ends of the link, and limit what one account can do.",
    },
    {
        id: "controller",
        who: "At the controls",
        layer: "Controller",
        wrong: "The computer or app in charge is taken over, so its orders look genuine.",
        helps: "Lock it down, and let the robot refuse orders that are unsafe.",
    },
    {
        id: "firmware",
        who: "A bad update",
        layer: "Firmware",
        wrong: "Altered firmware sits beneath everything else and can override any order.",
        helps: "Install only signed updates, and verify them each time the robot starts.",
    },
];
