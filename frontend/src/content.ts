export const REPO_URL = "https://github.com/Miyamura80/botsec";
export const JOIN_URL = `${REPO_URL}/issues/new?template=join.md`;
export const PRIVATE_JOIN_URL = "https://forms.gle/WhCV6yz7tyAYgKkq9";
export const TALK_URL = "https://www.youtube.com/watch?v=LZkdihOzfe4";
export const BT6_URL = "https://bt6.gg";

export const NAV = [
    { id: "home", label: "Home" },
    { id: "why", label: "Why" },
    { id: "programme", label: "Programme" },
    { id: "scope", label: "Scope" },
    { id: "related", label: "Related work" },
    { id: "contributors", label: "Contributors" },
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

export interface Contributor {
    name: string;
    /** Up to three characters, shown in the circle. */
    badge: string;
    role: string;
    detail: string;
    url: string;
}

/** Only list people who have agreed to be named here. */
export const CONTRIBUTORS: Contributor[] = [
    {
        name: "Eito Miyamura",
        badge: "EM",
        role: "Leading botsec",
        detail: "Presented the research at Black Hat Europe with BT6, and builds this site.",
        url: "https://eito.me",
    },
    {
        name: "BT6",
        badge: "BT6",
        role: "Independent frontier AI red team",
        detail: "Its research into hijacking robots through their cameras and microphones is where botsec began.",
        url: BT6_URL,
    },
];
