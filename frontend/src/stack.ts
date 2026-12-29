import type { StackIconName } from "./components/stack-icon";

export type Kind = "software" | "hardware";

export interface Part {
    kind: Kind;
    icon: StackIconName;
    name: string;
    detail: string;
}

export interface Layer {
    icon: StackIconName;
    name: string;
    role: string;
    first?: boolean;
    inputs: Part[];
}

/** Ordered from furthest from the robot to the parts that touch the world. */
export const STACK: Layer[] = [
    {
        icon: "cloud",
        name: "Cloud and fleet",
        role: "Remote operations",
        inputs: [
            {
                kind: "software",
                icon: "server",
                name: "Cloud services and APIs",
                detail: "Fleet API, identity provider, updates",
            },
        ],
    },
    {
        icon: "phone",
        name: "Operator apps",
        role: "Control interfaces",
        inputs: [
            {
                kind: "software",
                icon: "package",
                name: "App packages and SDKs",
                detail: "Android app, operator console, SDKs",
            },
        ],
    },
    {
        icon: "planner",
        name: "AI planner",
        role: "Action proposals",
        first: true,
        inputs: [
            {
                kind: "software",
                icon: "exchange",
                name: "Hosted model API",
                detail: "Inference requests and responses",
            },
        ],
    },
    {
        icon: "terminal",
        name: "Onboard runtime",
        role: "Local services",
        inputs: [
            {
                kind: "software",
                icon: "layers",
                name: "OS and middleware",
                detail: "OS images, libraries, ROS 2 / DDS",
            },
            {
                kind: "hardware",
                icon: "chip",
                name: "Compute and connectivity",
                detail: "Processor, accelerator, radios",
            },
        ],
    },
    {
        icon: "power",
        name: "Firmware and boot",
        role: "Startup and updates",
        inputs: [
            {
                kind: "software",
                icon: "code",
                name: "Boot and controller firmware",
                detail: "Bootloader, motor and sensor firmware",
            },
            {
                kind: "hardware",
                icon: "key",
                name: "Device trust",
                detail: "Secure element or TPM if present, keys and certificates",
            },
        ],
    },
    {
        icon: "plug",
        name: "Physical I/O",
        role: "Sensing and motion",
        inputs: [
            {
                kind: "hardware",
                icon: "camera",
                name: "Sensor modules",
                detail: "Camera, microphone, LiDAR, IMU",
            },
            {
                kind: "hardware",
                icon: "motor",
                name: "Actuation hardware",
                detail: "Motor drives, controllers, encoders",
            },
        ],
    },
];

/** Supplier checks that apply to every layer and feed the release check. */
export const RELEASE_CHECKS: Layer = {
    icon: "restore",
    name: "Deployment and recovery",
    role: "Verified updates, known-good release kept",
    inputs: [
        {
            kind: "software",
            icon: "document",
            name: "Software provenance",
            detail: "Build and dependency records, SBOM, signing",
        },
        {
            kind: "hardware",
            icon: "factory",
            name: "Factory provenance",
            detail: "Part origin, device identity, key custody",
        },
    ],
};
