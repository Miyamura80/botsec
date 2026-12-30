import { useEffect } from "react";
import { ContributorList } from "./components/contributor-list";
import { ArrowOut } from "./components/icons";
import { JoinButton } from "./components/join-button";
import { Page } from "./components/page";
import { ProgrammeLoop } from "./components/programme-loop";
import { Section } from "./components/section";
import { StackMap } from "./components/stack-map";
import { ThreatScene } from "./components/threat-scene/threat-scene";
import { VideoPreview } from "./components/video-preview";
import {
    BT6_URL,
    CONTRIBUTORS,
    FINDINGS,
    PRIVATE_JOIN_URL,
    RELATED,
    ROLES,
    SPONSOR_URL,
    VIDEOS,
} from "./content";

function Hero() {
    return (
        <section aria-labelledby="home-title" className="pt-14 rail:pt-[120px]" id="home">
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
            <div className="mt-12 sm:mt-16">
                <ThreatScene />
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
                        <div aria-hidden="true" className={`flex flex-wrap content-end sm:h-9 gap-1.5 ${total > 12 ? "max-w-[174px]" : ""}`}>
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
                , presented at Black Hat Europe in December 2026.
            </p>
        </>
    );
}

function Demos() {
    return (
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
            {VIDEOS.map((video) => (
                <VideoPreview key={video.id} {...video} />
            ))}
        </ul>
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
                        <span className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                            <span className="decoration-line underline-offset-4 group-hover:underline">
                                {name}
                            </span>
                            <span className="text-muted text-sm">{by}</span>
                        </span>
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
            <p className="mt-4 text-muted text-sm">
                This opens a public GitHub issue. To join privately,{" "}
                <a
                    className="text-ink underline decoration-line underline-offset-4"
                    href={PRIVATE_JOIN_URL}
                    rel="noopener"
                >
                    use the form
                </a>
                .
            </p>
            <p className="mt-10 text-muted text-sm">
                botsec is still an experiment. If you'd like to support it early,{" "}
                <a
                    className="underline decoration-line underline-offset-4 hover:text-ink"
                    href={SPONSOR_URL}
                    rel="noopener"
                >
                    talk to us about sponsoring
                </a>
                .
            </p>
        </>
    );
}

export default function App() {
    // Arriving from another page, the browser looks for the section before it
    // has rendered.
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }, []);

    return (
        <Page>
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
                id="demos"
                intro="Two recordings of robots following instructions from the wrong source. One is on real hardware, the other is a simulation."
                tab="Demos"
                title="What can go wrong"
            >
                <Demos />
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
                intro="A robot is a stack of software and hardware from many suppliers, and the long-term remit is all of it. The first version covers the AI planner. Foundation model companies are moving into robotics, so a handful of models could end up steering many different robots."
                tab="Scope"
                title="The full stack, starting with the model"
            >
                <StackMap />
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
                id="contributors"
                intro="botsec is just getting started. These are the first to put work in."
                tab="Contributors"
                title="Who is building it"
            >
                <ContributorList compact people={CONTRIBUTORS} />
                <p className="mt-10 text-sm">
                    <a
                        className="underline decoration-line underline-offset-4"
                        href="/contributors"
                    >
                        See what each has done
                    </a>
                </p>
            </Section>
            <Section
                id="join"
                intro="The founding group is being put together now. If you build, break, buy or regulate robots, tell us what you would bring."
                tab="Join"
                title="Help write the first version"
            >
                <Roles />
            </Section>
        </Page>
    );
}
