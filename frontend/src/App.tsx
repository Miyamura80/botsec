import { ArrowOut, Plus } from "./components/icons";
import { ProgrammeLoop } from "./components/programme-loop";
import { Section } from "./components/section";
import { Sidebar } from "./components/sidebar";
import { SignalFigure } from "./components/signal-figure";
import {
    BT6_URL,
    FINDINGS,
    JOIN_URL,
    LAYERS,
    RELATED,
    ROLES,
    TALK_URL,
} from "./content";

function JoinButton() {
    return (
        <a
            className="inline-flex min-h-11 items-center rounded-md bg-ink px-4 text-sm text-white transition-colors hover:bg-black"
            href={JOIN_URL}
            rel="noopener"
        >
            Get involved
        </a>
    );
}

function Hero() {
    return (
        <section aria-labelledby="home-title" className="pt-14 xl:pt-[120px]" id="home">
            <div className="px-5 sm:px-8">
                <h1 id="home-title">Open security standards for robots</h1>
                <p className="mt-6 max-w-[64ch] text-muted">
                    Robots now take their orders from AI models, and those models act on
                    whatever the robot sees and hears. A sentence spoken nearby or a
                    printed sign can be enough to move one.
                </p>
                <p className="mt-4 max-w-[64ch] text-muted">
                    botsec is an open community working out what a secure robot looks
                    like, how to test for it, and how to share the results.
                </p>
                <div className="mt-6">
                    <JoinButton />
                </div>
            </div>
            <div className="mt-16">
                <SignalFigure />
            </div>
        </section>
    );
}

function Findings() {
    return (
        <>
            <ul className="grid gap-10 sm:grid-cols-3 sm:gap-8">
                {FINDINGS.map(({ figure, exposed, total, text }) => (
                    <li key={figure}>
                        <div aria-hidden="true" className={`flex h-9 flex-wrap content-end gap-1.5 ${total > 12 ? "max-w-[174px]" : ""}`}>
                            {Array.from({ length: total }, (_, i) => (
                                <span
                                    className={`size-3 rounded-full border ${i < exposed ? "border-signal bg-signal" : "border-[#8b8c92]"}`}
                                    key={i}
                                />
                            ))}
                        </div>
                        <p className="mt-4 font-display text-2xl">{figure}</p>
                        <p className="mt-1 text-muted text-sm">{text}</p>
                    </li>
                ))}
            </ul>
            <p className="mt-10 text-muted text-sm">
                From an audit by{" "}
                <a className="text-ink underline decoration-line underline-offset-4" href={BT6_URL}>
                    BT6
                </a>
                , presented at Black Hat Europe in December 2026.{" "}
                <a className="text-ink underline decoration-line underline-offset-4" href={TALK_URL}>
                    Watch the earlier Las Vegas talk
                </a>
                .
            </p>
        </>
    );
}

function Layers() {
    return (
        <div className="border-line border-t">
            {LAYERS.map(({ name, role, detail, first }) => (
                <details className="group border-line border-b" key={name} name="layers" open={first}>
                    <summary className="flex min-h-12 cursor-pointer list-none items-center gap-4">
                        <span className="w-20 shrink-0">{name}</span>
                        <span className="flex-1 text-muted text-sm">{role}</span>
                        {first && (
                            <span className="rounded-sm border border-ink px-1.5 text-xs">
                                Version 1
                            </span>
                        )}
                        <Plus />
                    </summary>
                    <p className="max-w-[58ch] pb-5 text-muted text-sm sm:pl-24">{detail}</p>
                </details>
            ))}
        </div>
    );
}

function Related() {
    return (
        <ul className="border-line border-t">
            {RELATED.map(({ name, by, url }) => (
                <li className="border-line border-b" key={url}>
                    <a
                        className="group flex min-h-12 items-center gap-4 py-2"
                        href={url}
                        rel="noopener"
                    >
                        <span className="flex-1 decoration-line underline-offset-4 group-hover:underline">
                            {name}
                        </span>
                        <span className="text-right text-muted text-sm">{by}</span>
                        <ArrowOut />
                    </a>
                </li>
            ))}
        </ul>
    );
}

function Roles() {
    return (
        <>
            <ul className="border-line border-t">
                {ROLES.map(({ who, brings }) => (
                    <li
                        className="flex min-h-12 flex-col justify-center border-line border-b py-2 sm:flex-row sm:items-center sm:justify-between"
                        key={who}
                    >
                        <span>{who}</span>
                        <span className="text-muted text-sm">{brings}</span>
                    </li>
                ))}
            </ul>
            <div className="mt-8">
                <JoinButton />
            </div>
        </>
    );
}

export default function App() {
    return (
        <div className="overflow-x-clip">
            <div className="mx-auto max-w-[800px] xl:grid xl:max-w-[1208px] xl:grid-cols-[196px_800px_1fr]">
                <Sidebar />
                <main className="border-line pb-32 xl:border-x">
                    <Hero />
                    <Section
                        id="why"
                        intro="Robot safety has long meant guards, speed limits and stop buttons. Those protect people from a robot that fails. They say less about one that is following somebody else's instructions."
                        tab="Why"
                        title="Robots are easy to command"
                    >
                        <Findings />
                    </Section>
                    <Section
                        id="programme"
                        intro="Three pieces of work, developed in the open. Each one depends on the last."
                        tab="Programme"
                        title="Agree it, test it, publish it"
                    >
                        <ProgrammeLoop />
                    </Section>
                    <Section
                        id="scope"
                        intro="The long-term remit is the whole robot. The first version covers the model, the newest layer and the one that turns words into movement."
                        tab="Scope"
                        title="Starting with the model"
                    >
                        <Layers />
                    </Section>
                    <Section
                        id="related"
                        intro="Others are working on parts of this problem. botsec is independent of these projects, and they are worth your time."
                        tab="Related work"
                        title="Already under way"
                    >
                        <Related />
                    </Section>
                    <Section
                        id="join"
                        intro="The founding group is being put together now. If you build, break, buy or regulate robots, tell us what you would bring."
                        tab="Join"
                        title="Help write the first version"
                    >
                        <Roles />
                    </Section>
                </main>
            </div>
            <footer className="border-line border-t bg-wash">
                <div className="mx-auto flex max-w-[800px] justify-between gap-4 px-5 py-10 text-muted text-sm sm:px-8 xl:max-w-[1208px] xl:px-0">
                    <span>botsec, security for physical AI</span>
                    <a className="hover:text-ink" href="#home">
                        Back to top
                    </a>
                </div>
            </footer>
        </div>
    );
}
