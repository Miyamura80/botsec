export type ThreatId = "model" | "radio" | "network" | "controller" | "firmware";

export interface Threat {
    id: ThreatId;
    /** Which part of the robot's stack the attack comes in through. */
    layer: string;
    attack: string;
    wrong: string;
    /** What the drawing lights up, for screen readers. */
    route: string;
    defence: string;
}

/** General outcomes only: no attack steps, and nothing about a specific product. */
export const THREATS: Threat[] = [
    {
        id: "model",
        layer: "AI model",
        attack: "Prompt injection",
        wrong: "The model takes a stranger's words or sign as an order.",
        route: "The orange path runs from the robot's camera and microphone, through the controller to the AI model, then back through the controller to the leg motors and speaker.",
        defence: "Limit what the model can make the robot do.",
    },
    {
        id: "radio",
        layer: "Wireless",
        attack: "Wireless takeover",
        wrong: "Someone in Bluetooth or Wi-Fi range takes the controls.",
        route: "The orange path runs from someone nearby to the robot's antenna, then inside the robot to the leg motors and speaker.",
        defence: "Accept commands only from trusted devices.",
    },
    {
        id: "network",
        layer: "Network",
        attack: "Tampered instructions",
        wrong: "Orders are changed on their way to the robot.",
        route: "The orange path runs from a distant attacker to the link between the AI model and the controller, then through the controller to the leg motors and speaker.",
        defence: "Verify who sent each order, and that it arrived intact.",
    },
    {
        id: "controller",
        layer: "Controller",
        attack: "Hijacked controller",
        wrong: "The computer giving the orders is taken over.",
        route: "The orange path starts at the controller, with the attacker beside it, and runs to the leg motors and speaker.",
        defence: "Let the robot refuse unsafe orders, whoever sends them.",
    },
    {
        id: "firmware",
        layer: "Firmware",
        attack: "Malicious update",
        wrong: "Altered firmware overrides every layer above it.",
        route: "The orange path runs from an altered update to the robot's firmware, then to the leg motors and speaker.",
        defence: "Run only signed firmware, checked at every start.",
    },
];
