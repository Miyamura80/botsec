export const JOIN_URL = "https://forms.gle/WhCV6yz7tyAYgKkq9";
export const TALK_URL = "https://www.youtube.com/watch?v=LZkdihOzfe4";
export const BT6_URL = "https://bt6.gg";

export const NAV = [
    { id: "home", label: "Home" },
    { id: "why", label: "Why" },
    { id: "programme", label: "Programme" },
    { id: "scope", label: "Scope" },
    { id: "related", label: "Related work" },
    { id: "join", label: "Join" },
];

/** Only figures shown publicly on stage belong here. */
export const FINDINGS = [
    {
        figure: "5 of 6",
        exposed: 5,
        total: 6,
        text: "auditable robot platforms accept movement commands without authentication",
    },
    {
        figure: "12 of 12",
        exposed: 12,
        total: 12,
        text: "open-source robot repositories leave DDS security switched off",
    },
    {
        figure: "8+ of 20+",
        exposed: 8,
        total: 20,
        text: "cloud vendors have two-way control of connected devices",
    },
];

export const LAYERS = [
    {
        name: "Sensors",
        role: "What the robot sees and hears",
        detail: "Cameras, microphones and LiDAR take in whatever is in the room, including text and speech an attacker put there.",
    },
    {
        name: "Model",
        role: "What it decides to do",
        detail: "The AI planner turns perception into instructions. Version 1 asks how it can be steered by the wrong person, and how to test for that repeatably.",
        first: true,
    },
    {
        name: "Runtime",
        role: "What carries the decision",
        detail: "Middleware, libraries and operating system images pass commands between the planner and the hardware.",
    },
    {
        name: "Network",
        role: "Who else can reach it",
        detail: "Fleet services, companion apps and update channels can all issue instructions from outside the robot.",
    },
    {
        name: "Firmware",
        role: "What the hardware trusts",
        detail: "Bootloaders and controller firmware decide which code is allowed to run at all.",
    },
    {
        name: "Motors",
        role: "What moves",
        detail: "The last point at which an unsafe command can be refused before it becomes motion.",
    },
];

export const RELATED = [
    {
        name: "Robotics Top 10",
        by: "OWASP",
        url: "https://owasp.org/projects/robotics-top-10",
    },
    {
        name: "Robotics Security Testing Guide",
        by: "OWASP",
        url: "https://owasp.org/projects/robotics-security-testing-guide",
    },
    {
        name: "Embodied AI Security Top 10",
        by: "Provael",
        url: "https://theproductionagent.substack.com/p/i-jailbroke-a-robots-brain-with-one",
    },
    {
        name: "Model Hardware Standard",
        by: "Anthropic, Arm, HHMI Janelia",
        url: "https://qz.com/anthropic-arm-model-hardware-standard-ai-agents-physical-devices-121626",
    },
    {
        name: "Jailbreaking LLM-controlled robots",
        by: "RoboPAIR",
        url: "https://arxiv.org/abs/2410.13691",
    },
];

export const ROLES = [
    { who: "Robot makers", brings: "Platforms, and what is practical to ship" },
    { who: "AI labs", brings: "How the models behind robots behave" },
    { who: "Security researchers", brings: "Findings, test cases and tools" },
    { who: "Insurers and buyers", brings: "What you need to see before you trust one" },
    { who: "Standards and policy", brings: "Where this fits with existing rules" },
];
