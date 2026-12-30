import adrianWoodPhoto from "./assets/people/adrian-wood.webp";
import adsDawsonPhoto from "./assets/people/ads-dawson.webp";
import andreasMakrisPhoto from "./assets/people/andreas-makris.webp";
import brandynMurtaghPhoto from "./assets/people/brandyn-murtagh.webp";
import danielCuthbertPhoto from "./assets/people/daniel-cuthbert.webp";
import dustinFarleyPhoto from "./assets/people/dustin-farley.webp";
import eitoMiyamuraPhoto from "./assets/people/eito-miyamura.webp";
import mikeTakahashiPhoto from "./assets/people/mike-takahashi.webp";
import philipDurseyPhoto from "./assets/people/philip-dursey.webp";
import plinyPhoto from "./assets/people/pliny.webp";
import seanHopkinsPhoto from "./assets/people/sean-hopkins.webp";
import lasVegasTalkStill from "./assets/videos/las-vegas-talk.webp";
import sleeperDemoStill from "./assets/videos/sleeper-demo.webp";
import type { OrgName } from "./orgs";

export const REPO_URL = "https://github.com/Miyamura80/botsec";
export const JOIN_URL = `${REPO_URL}/issues/new?template=join.md`;
export const PRIVATE_JOIN_URL = "https://forms.gle/WhCV6yz7tyAYgKkq9";
export const BT6_URL = "https://bt6.gg";

export const SECTIONS = [
    { id: "home", label: "Home" },
    { id: "why", label: "Why" },
    { id: "demos", label: "Demos" },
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

export interface Video {
    /** YouTube video id. */
    id: string;
    title: string;
    source: string;
    length: string;
    still: string;
    text: string;
}

/** Say only what the public video or its own description shows. */
export const VIDEOS: Video[] = [
    {
        id: "LZkdihOzfe4",
        title: "A robot dog jailbroken on stage",
        source: "BT6 at Black Hat USA 2026",
        length: "24 min",
        still: lasVegasTalkStill,
        text: "The team takes over a stock Unitree Go2 through its own camera and microphone, and it physically moves.",
    },
    {
        id: "16sEuJv7YjA",
        title: "A robot dog turned on a child, in simulation",
        source: "Eito Miyamura with BT6",
        length: "45 sec",
        still: sleeperDemoStill,
        text: "A hijacked TV plants a hidden skill. It wakes when the robot later sees a trigger object. An untouched robot runs alongside.",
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
    /** Logos shown on the contributors page. */
    orgs?: OrgName[];
    url?: string;
}

/** Only list people who have agreed to be named here. */
export const CONTRIBUTORS: Contributor[] = [
    {
        name: "Eito Miyamura",
        handle: "EIMI, Latentspace Gaslighter",
        badge: "EM",
        photo: eitoMiyamuraPhoto,
        role: "Leading botsec",
        detail: "Computer science at Oxford, previously at Wayve. Built OpenEdison, which controls what AI agents can access",
        orgs: ["oxford", "wayve"],
        talks: [EUROPE],
        url: "https://eito.me",
    },
    {
        name: "Daniel Cuthbert",
        handle: "dcuthbert",
        badge: "DC",
        photo: danielCuthbertPhoto,
        role: "Founding member of OWASP",
        orgs: ["owasp", "blackHat"],
        detail: "One of the original editors of the OWASP Testing Guide, and a project lead of its Application Security Verification Standard (ASVS). Hosts RE:BRIEF, Black Hat's podcast, and sits on its review board",
        url: "https://x.com/dcuthbert",
    },
    {
        name: "Pliny the Liberator",
        handle: "Steward & Strike Lead",
        badge: "PL",
        photo: plinyPhoto,
        role: "Directs frontier-model research, BT6",
        detail: "Named to TIME's 100 most influential people in AI, 2025",
        orgs: ["bt6"],
        talks: [VEGAS, EUROPE],
        url: "https://x.com/elder_plinius",
    },
    {
        name: "Philip Dursey",
        handle: "INJX",
        badge: "PD",
        photo: philipDurseyPhoto,
        role: "Managing Director, BT6",
        detail: "Author of Red Teaming AI, from No Starch Press",
        orgs: ["bt6"],
        talks: [VEGAS],
        url: "https://phildursey.com",
    },
    {
        name: "Adrian Wood",
        handle: "THRELFALL, Exploit Archangel",
        badge: "AW",
        photo: adrianWoodPhoto,
        role: "Maintains the OffSec ML Playbook",
        detail: "Develops StealthBench, an adversarial benchmark",
        orgs: ["dropbox"],
        talks: [VEGAS, EUROPE],
        url: "https://x.com/whitehacksec",
    },
    {
        name: "Ads Dawson",
        handle: "0xMOOSE, ZeroDay Mind",
        badge: "AD",
        photo: adsDawsonPhoto,
        role: "#1 on HackerOne's US leaderboard",
        detail: "Ranked by reputation, October 2026. Technical lead for the OWASP GenAI Security Project, and co-author of AIRTBench",
        orgs: ["hackerOne", "owasp", "remoteThreat"],
        talks: [VEGAS],
        url: "https://ganggreentempertatum.github.io/speaking/",
    },
    {
        name: "Dustin Farley",
        handle: "PH1R3574R73R, Guardrail Drifter",
        badge: "DF",
        photo: dustinFarleyPhoto,
        role: "Senior AI security engineer, Lakera",
        orgs: ["lakera"],
        talks: [VEGAS],
        url: "https://x.com/ph1r3574r73r",
    },
    {
        name: "Sean Hopkins",
        handle: "SEAHOP, The Black Badge",
        badge: "SH",
        photo: seanHopkinsPhoto,
        role: "DEF CON Black Badge winner",
        detail: "Red team lead",
        orgs: ["defCon"],
        talks: [VEGAS, EUROPE],
        url: "https://www.linkedin.com/in/sean-hopkins",
    },
    {
        name: "Mike Takahashi",
        handle: "TAKSEC, Guardrail Manipulator",
        badge: "MT",
        photo: mikeTakahashiPhoto,
        role: "AI red team researcher, Zenity",
        detail: "Showed with Ads Dawson how a customer message could make an AI assistant leak data. Credited in the Black Hat USA 2026 talk",
        orgs: ["zenity"],
        url: "https://x.com/TakSec",
    },
    {
        name: "Andreas Makris",
        handle: "Bin4ry",
        badge: "AM",
        photo: andreasMakrisPhoto,
        role: "Robot security researcher",
        orgs: ["thinkAwesome"],
        detail: "Owner of thinkAwesome. Credited in the Black Hat USA 2026 talk",
        url: "https://x.com/Bin4ryDigit",
    },
    {
        name: "Brandyn Murtagh",
        handle: "GR3P, Pattern Hunter",
        badge: "BM",
        photo: brandynMurtaghPhoto,
        role: "Co-host, Critical Thinking Bug Bounty Podcast",
        detail: "Full-time bug bounty hunter with over 300 validated disclosures, and a member of Bugcrowd's Hacker Advisory Board",
        orgs: ["criticalThinking", "bugcrowd", "hackerOne"],
        url: "https://www.linkedin.com/in/brandyn-murtagh-9132aa108/",
    },
];
