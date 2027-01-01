import type { ReactNode } from "react";
import { Page } from "./components/page";
import { JOIN_URL, LYSIOS_URL, MAINTAIN_URL } from "./content";

const STAGES = [
    {
        name: "Start it",
        text: "Lysios and initial partners get the work moving, in the open.",
        now: true,
    },
    {
        name: "Build it together",
        text: "Robot makers, AI labs, researchers, insurers and regulators shape the work and put it to use.",
    },
    {
        name: "Hand it over",
        text: "Once the Top 10 is established, long-term stewards take charge.",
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
                    AI models now steer machines that walk, lift and fly. Keeping those machines secure is a job for everyone who builds and uses them. Somebody has to start it.
                </p>
                <Point title="Keep pace with the technology">
                    Robots, and the models that steer them, are changing fast. Security guidance that takes years to agree will describe machines people have stopped using. So we'll start small, publish early and revise often.
                </Point>
                <Point title="Build on what OWASP started">
                    <p>
                        OWASP showed that volunteers working in the open can change how a whole industry builds software. Its Top 10 gave developers and security teams a shared language. We're following that example, with help from people who have worked on OWASP projects.
                    </p>
                    <p>
                        Robots also need something OWASP wasn't designed around. It grew up with web software, and its best-known list is revised every three or four years. Robots run on AI models that can be replaced within months, and a security flaw in one can hurt somebody. That calls for a small group that can revise quickly, with robot makers and hardware specialists involved from the start.
                    </p>
                    <p>
                        OWASP has robotics projects of its own under way. We want to learn from them, and for our work to be useful to them.
                    </p>
                </Point>
                <Point title="Begin with the model, then work down">
                    We'll keep the first version light and look only at the AI model that decides what a robot does. Problems there can be tested without much hardware, so the work can move quickly. After that we'll move down the stack, through the controller and network to the firmware and hardware.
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
                    , a public benefit corporation, and initial partners. Our job is to get botsec running and keep it moving, until others are ready to take it on.
                </Point>
                <Point title="Earn the industry's support">
                    Guidance only matters if people use it. We'll bring in the companies that make robots and the models behind them as we go, along with the people who test, insure and regulate them.
                </Point>
                <Point title="Then hand it over">
                    botsec should end up with stewards who are better placed to look after it for the long term. The time to do that is once the botsec Top 10 is established. We haven't chosen anyone yet, and we'll work it out in the open.
                </Point>
                <section className="mt-16 border-line border-t pt-10">
                    <h2 className="text-2xl">The path</h2>
                    <Stages />
                </section>
                <section className="mt-16 border-line border-t pt-10">
                    <h2 className="text-2xl">Could you help maintain it?</h2>
                    <p className="mt-3 max-w-[60ch] text-muted">
                        Once the Top 10 is established, botsec will need maintainers with support from across the industry. If that could be you or your organisation, we'd like to hear from you now.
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
