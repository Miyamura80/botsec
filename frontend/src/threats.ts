export type ThreatId = "model" | "radio" | "network" | "controller" | "firmware";

export interface Threat {
    id: ThreatId;
    /** Which part of the robot's stack the attack comes in through. */
    layer: string;
    attack: string;
    wrong: string;
    defence: string;
}

/** General outcomes only: no attack steps, and nothing about a specific product. */
export const THREATS: Threat[] = [
    {
        id: "model",
        layer: "AI model",
        attack: "Prompt injection",
        wrong: "The model takes a stranger's words or sign as an order.",
        defence: "Limit what the model can make the robot do.",
    },
    {
        id: "radio",
        layer: "Wireless",
        attack: "Wireless takeover",
        wrong: "Someone in Bluetooth or Wi-Fi range takes the controls.",
        defence: "Accept commands only from trusted devices.",
    },
    {
        id: "network",
        layer: "Network",
        attack: "Tampered instructions",
        wrong: "Orders are changed on their way to the robot.",
        defence: "Verify who sent each order, and that it arrived intact.",
    },
    {
        id: "controller",
        layer: "Controller",
        attack: "Hijacked controller",
        wrong: "The computer giving the orders is taken over.",
        defence: "Let the robot refuse unsafe orders, whoever sends them.",
    },
    {
        id: "firmware",
        layer: "Firmware",
        attack: "Malicious update",
        wrong: "Altered firmware overrides every layer above it.",
        defence: "Run only signed firmware, checked at every start.",
    },
];
