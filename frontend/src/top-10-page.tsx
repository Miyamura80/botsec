import { Page } from "./components/page";
import { SUGGEST_RISK_URL } from "./content";

/** Widths of the blanks standing in for titles nobody has agreed yet. */
const BLANKS = [58, 44, 66, 38, 52, 62, 41, 55, 47, 36];

export function Top10Page() {
    return (
        <Page current="top-10">
            <div className="px-5 pt-14 sm:px-8 rail:pt-[120px]">
                <h1 className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    botsec Top 10
                    <span className="rounded-full border border-line px-2.5 py-0.5 font-sans text-muted text-xs tracking-normal">
                        Coming soon
                    </span>
                </h1>
                <p className="mt-6 max-w-[62ch] text-muted">
                    A short list of the biggest security risks for robots driven by AI. We haven't chosen the ten yet, so tell us what should be on it.
                </p>
                <div className="mt-8">
                    <a
                        className="inline-flex min-h-11 items-center rounded-md bg-ink px-4 text-sm text-white transition-colors hover:bg-black"
                        href={SUGGEST_RISK_URL}
                        rel="noopener"
                    >
                        Suggest a risk
                    </a>
                </div>
                <p className="mt-4 text-muted text-sm">
                    This opens a public GitHub issue, so please leave out unpatched vulnerabilities.
                </p>
                <div aria-hidden="true" className="mt-12 border-line border-t">
                    {BLANKS.map((width, i) => (
                        <div
                            className="flex min-h-14 items-center gap-6 border-line border-b"
                            key={width}
                        >
                            <span className="w-8 font-display text-muted text-xl tabular-nums">
                                {i + 1}
                            </span>
                            <span className="h-2.5 rounded-full bg-wash" style={{ width: `${width}%` }} />
                        </div>
                    ))}
                </div>
                <p className="mt-8 max-w-[62ch] text-muted text-sm">
                    OWASP and Provael are working on lists of their own.{" "}
                    <a
                        className="text-ink underline decoration-line underline-offset-4"
                        href="/#related"
                    >
                        See related work
                    </a>
                    .
                </p>
            </div>
        </Page>
    );
}
