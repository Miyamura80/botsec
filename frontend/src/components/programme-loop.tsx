const STEPS = [
    {
        id: "baseline",
        name: "Baseline",
        text: "The core requirements a robot should meet.",
        glyph: "M10 6h20v28H10zM14 13h3M20 13h6M14 20h3M20 20h6M14 27h3M20 27h6",
    },
    {
        id: "testing-guide",
        name: "Testing guide",
        text: "Audits anyone can repeat and get the same answer.",
        glyph: "M16 6h8M18 6v10L9 32q-1 2 1 2h20q2 0 1-2L22 16V6M13 26h14",
    },
    {
        id: "scorecards",
        name: "Scorecards",
        text: "Independent results, published with the reasons.",
        glyph: "M6 34h28M10 34V22h5v12M18 34V8h5v26M26 34V16h5v18",
    },
];

export function ProgrammeLoop() {
    return (
        <div>
            <ol className="grid gap-8 sm:grid-cols-3 sm:gap-0">
                {STEPS.map(({ id, name, text, glyph }, i) => (
                    <li
                        className="flex gap-5 sm:block sm:scroll-mt-40"
                        id={`programme-${id}`}
                        key={id}
                    >
                        <div className="flex items-center">
                            <span className="grid size-16 shrink-0 place-items-center rounded-full border border-[#8b8c92] bg-white">
                                <svg
                                    aria-hidden="true"
                                    className="size-8"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeLinejoin="round"
                                    strokeWidth="1.25"
                                    viewBox="0 0 40 40"
                                >
                                    <path d={glyph} />
                                </svg>
                            </span>
                            {i < STEPS.length - 1 && (
                                <svg
                                    aria-hidden="true"
                                    className="hidden h-2 flex-1 text-[#8b8c92] sm:block"
                                    fill="none"
                                    preserveAspectRatio="xMaxYMid slice"
                                    stroke="currentColor"
                                    viewBox="0 0 180 8"
                                >
                                    <path d="M-200 4h378M174 .5 178 4l-4 3.5" />
                                </svg>
                            )}
                        </div>
                        <div className="sm:mt-5 sm:pr-8">
                            <h3 className="font-medium">{name}</h3>
                            <p className="mt-1 text-muted text-sm">{text}</p>
                        </div>
                    </li>
                ))}
            </ol>
            <p className="mt-8 flex items-center gap-3 border-line border-t pt-4 text-muted text-sm">
                <svg
                    aria-hidden="true"
                    className="size-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    viewBox="0 0 16 16"
                >
                    <path d="M13 8a5 5 0 1 1-1.5-3.5M12 1.5v3.5H8.5" />
                </svg>
                What the scorecards find shapes the next baseline.
            </p>
        </div>
    );
}
