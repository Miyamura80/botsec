import type { ReactNode } from "react";
import { Page } from "./components/page";
import { BT6_URL, JOIN_URL, LYSIOS_URL, MAINTAIN_URL } from "./content";

const STAGES = [
    {
        name: "Start it",
        text: "Lysios and initial partners.",
        now: true,
    },
    {
        name: "Build it together",
        text: "Robot makers, AI labs, researchers, insurers and regulators.",
    },
    {
        name: "Hand it over",
        text: "Long-term stewards, once the Top 10 is established.",
    },
];

function Point({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="mt-14">
            <h2 className="text-2xl">{title}</h2>
            <div className="mt-3 max-w-[60ch] space-y-4 text-muted">{children}</div>
        </section>
    );
}

/** The stages in order, with a line joining them and a dot on the current one. */
function Stages() {
    return (
        <ol className="mt-8 grid grid-cols-1 sm:grid-cols-3">
            {STAGES.map(({ name, text, now }) => (
                <li
                    className="relative border-line border-l pb-8 pl-6 last:border-transparent last:pb-0 sm:border-t sm:border-l-0 sm:pt-6 sm:pr-6 sm:pb-0 sm:pl-0 sm:last:border-line"
                    key={name}
                >
                    <span
                        aria-hidden="true"
                        className={`-left-[6.5px] -top-0 sm:-top-[6.5px] absolute size-3 rounded-full border border-ink sm:left-0 ${now ? "bg-ink" : "bg-white"}`}
                    />
                    <h3 className="-mt-1.5 flex flex-wrap items-center gap-2 font-display text-xl sm:mt-0">
                        {name}
                        {now && (
                            <span className="rounded-full border border-line px-2 py-0.5 font-sans text-muted text-xs">
                                We're here
                            </span>
                        )}
                    </h3>
                    <p className="mt-2 text-muted text-sm">{text}</p>
                </li>
            ))}
        </ol>
    );
}

export function ManifestoPage() {
    return (
        <Page current="manifesto">
            <article className="px-5 pt-14 sm:px-8 rail:pt-[120px]">
                <p className="text-muted text-sm">Manifesto</p>
                <h1 className="mt-3">Robots need security that keeps up</h1>
                <p className="mt-6 max-w-[62ch]">
                    AI models now steer machines that walk, lift and fly. Securing them is everyone's job. Somebody has to start.
                </p>
                <Point title="Keep pace with the technology">
                    Robots change fast. Guidance that takes years to agree describes machines nobody uses. We'll start small, publish early and revise often.
                </Point>
                <Point title="Build on what OWASP started">
                    <p>
                        OWASP proved that open, volunteer work can change an industry. We're following its lead.
                    </p>
                    <p>
                        But it grew up with web software. The newest way to attack a robot is through the AI model that steers it, and those models keep changing. Securing them takes people who test frontier models constantly. That's what Lysios and its red team,{" "}
                        <a
                            className="text-ink underline decoration-line underline-offset-4"
                            href={BT6_URL}
                            rel="noopener"
                        >
                            BT6
                        </a>
                        , do.
                    </p>
                    <p>
                        OWASP has robotics projects too. We want to learn from them and be useful to them.
                    </p>
                </Point>
                <Point title="Begin with the model, then work down">
                    Version one covers only the AI model that decides what a robot does. It can be tested quickly, without much hardware. Controllers, networks, firmware and hardware come later.
                </Point>
                <Point title="Start now, with whoever is ready">
                    botsec was started by{" "}
                    <a
                        className="text-ink underline decoration-line underline-offset-4"
                        href={LYSIOS_URL}
                        rel="noopener"
                    >
                        Lysios
                    </a>
                    , a public benefit corporation, and initial partners. Our job is to keep it moving until others take over.
                </Point>
                <Point title="Earn the industry's support">
                    Guidance nobody uses is worthless. We'll bring in the people who make robots and their models, and the people who test, insure and regulate them.
                </Point>
                <Point title="Then hand it over">
                    Once the botsec Top 10 is established, botsec should go to stewards better placed to run it. We haven't chosen anyone. We'll do that in the open.
                </Point>
                <section className="mt-16 border-line border-t pt-10">
                    <h2 className="text-2xl">The path</h2>
                    <Stages />
                </section>
                <section className="mt-16 border-line border-t pt-10">
                    <h2 className="text-2xl">Could you help maintain it?</h2>
                    <p className="mt-3 max-w-[60ch] text-muted">
                        Once the Top 10 is established, botsec will need maintainers with industry support. If that could be you, tell us now.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <a
                            className="inline-flex min-h-11 items-center rounded-md bg-ink px-4 text-sm text-white transition-colors hover:bg-black"
                            href={MAINTAIN_URL}
                            rel="noopener"
                        >
                            Get in touch
                        </a>
                        <a
                            className="inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4"
                            href={JOIN_URL}
                            rel="noopener"
                        >
                            Or help build it today
                        </a>
                    </div>
                    <p className="mt-4 text-muted text-sm">Both open a public GitHub issue.</p>
                </section>
            </article>
        </Page>
    );
}
