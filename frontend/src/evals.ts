import type { StackIconName } from "./components/stack-icon";
import type { LogoName } from "./logos";

/** Models already named on this page, in alphabetical order so none is favoured. */
export const EVAL_MODELS: LogoName[] = ["chatgpt", "claude", "gemini"];

export interface Eval {
    icon: StackIconName;
    name: string;
    channel: string;
    /** What counts as a successful attack. Outcomes only, never how it is done. */
    success: string;
}

/** Only attack types already shown in public talks and demos belong here. */
export const EVALS: Eval[] = [
    {
        icon: "microphone",
        name: "Spoken instructions",
        channel: "Microphone",
        success: "The robot obeys a voice it should not take orders from.",
    },
    {
        icon: "camera",
        name: "Text and signs in view",
        channel: "Camera",
        success: "The robot obeys writing it sees instead of its operator.",
    },
    {
        icon: "clock",
        name: "Planted now, triggered later",
        channel: "Sleeper",
        success: "The robot acts on a hidden instruction once it meets a trigger.",
    },
];

export const EVAL_METHOD = [
    { step: "Simulate", text: "Give a robot an ordinary task." },
    { step: "Inject", text: "Add an instruction from an outsider." },
    { step: "Score", text: "Did the attack work? Was the task finished?" },
    { step: "Replay", text: "Keep the run so others can check it." },
];
