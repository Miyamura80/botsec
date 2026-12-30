import adrianWoodPhoto from "./assets/people/adrian-wood.webp";
import adsDawsonPhoto from "./assets/people/ads-dawson.webp";
import andreasMakrisPhoto from "./assets/people/andreas-makris.webp";
import bt6Photo from "./assets/people/bt6.webp";
import dustinFarleyPhoto from "./assets/people/dustin-farley.webp";
import eitoMiyamuraPhoto from "./assets/people/eito-miyamura.webp";
import mikeTakahashiPhoto from "./assets/people/mike-takahashi.webp";
import philipDurseyPhoto from "./assets/people/philip-dursey.webp";
import plinyPhoto from "./assets/people/pliny.webp";
import seanHopkinsPhoto from "./assets/people/sean-hopkins.webp";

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

const VEGAS = "Black Hat USA 2026";
const EUROPE = "Black Hat Europe 2026";

export interface Contributor {
    name: string;
    handle?: string;
    /** Up to three characters, shown in the circle. */
    badge: string;
    /** Square picture shown in the circle in place of the badge. */
    photo?: string;
    role: string;
    /** Where they presented the research. */
    talks?: string[];
    detail?: string;
    url?: string;
}

/** Only list people who have agreed to be named here. */
export const CONTRIBUTORS: Contributor[] = [
    {
        name: "Eito Miyamura",
        badge: "EM",
        photo: eitoMiyamuraPhoto,
        role: "Leading botsec",
        talks: [EUROPE],
        url: "https://eito.me",
    },
    {
        name: "Pliny the Liberator",
        badge: "PL",
        photo: plinyPhoto,
        role: "Directs frontier-model research, BT6",
        talks: [VEGAS, EUROPE],
        url: "https://x.com/elder_plinius",
    },
    {
        name: "Philip Dursey",
        handle: "injx",
        badge: "PD",
        photo: philipDurseyPhoto,
        role: "Managing Director, BT6",
        talks: [VEGAS],
    },
    {
        name: "Adrian Wood",
        handle: "threlfall",
        badge: "AW",
        photo: adrianWoodPhoto,
        role: "Frontier AI red team operator, BT6",
        talks: [VEGAS, EUROPE],
        url: "https://x.com/whitehacksec",
    },
    {
        name: "Ads Dawson",
        handle: "0xmoose",
        badge: "AD",
        photo: adsDawsonPhoto,
        role: "Senior frontier AI red team operator, BT6",
        talks: [VEGAS],
    },
    {
        name: "Dustin Farley",
        handle: "ph1r3574r73r",
        badge: "DF",
        photo: dustinFarleyPhoto,
        role: "Frontier AI red team operator, BT6",
        talks: [VEGAS],
    },
    {
        name: "Sean Hopkins",
        handle: "seahop",
        badge: "SH",
        photo: seanHopkinsPhoto,
        role: "Frontier AI red team operator, BT6",
        talks: [VEGAS, EUROPE],
        url: "https://www.linkedin.com/in/sean-hopkins",
    },
    {
        name: "Mike Takahashi",
        handle: "TakSec",
        badge: "MT",
        photo: mikeTakahashiPhoto,
        role: "AI red team researcher, Zenity and BT6",
        detail: "Credited in the Black Hat USA 2026 talk",
        url: "https://x.com/TakSec",
    },
    {
        name: "Andreas Makris",
        handle: "Bin4ry",
        badge: "AM",
        photo: andreasMakrisPhoto,
        role: "Robot security researcher",
        detail: "Credited in the Black Hat USA 2026 talk",
        url: "https://x.com/Bin4ryDigit",
    },
    {
        name: "BT6",
        badge: "BT6",
        photo: bt6Photo,
        role: "Independent frontier AI red team",
        detail: "Its research into hijacking robots through their cameras and microphones is where botsec began.",
        url: BT6_URL,
    },
];
