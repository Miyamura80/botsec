import { LOGOS, type LogoName } from "../logos";
import { type Kind, type Layer, type Part, RELEASE_CHECKS, STACK } from "../stack";
import { StackIcon } from "./stack-icon";

const KIND_STYLE: Record<Kind, string> = {
    software: "bg-white",
    hardware: "hatched",
};

function PartLogos({ logos, named }: { logos: LogoName[]; named?: boolean }) {
    return (
        <ul
            aria-label="Common examples"
            className={`flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 ${named ? "text-ink" : "text-muted"}`}
        >
            {logos.map((logo) => {
                const { name, viewBox, path } = LOGOS[logo];
                return (
                    <li className="flex items-center gap-1.5 text-xs" key={logo} title={name}>
                        <svg
                            aria-hidden="true"
                            className="h-[18px] w-auto min-w-[18px]"
                            fill="currentColor"
                            fillRule="evenodd"
                            viewBox={viewBox}
                        >
                            <path d={path} />
                        </svg>
                        <span className={named ? undefined : "sr-only"}>{name}</span>
                    </li>
                );
            })}
        </ul>
    );
}

function InputBox({ part, wide }: { part: Part; wide: boolean }) {
    return (
        <li
            className={`flex flex-1 gap-2.5 border border-line px-3 py-2.5 ${KIND_STYLE[part.kind]}`}
        >
            <StackIcon name={part.icon} />
            <div
                className={`flex flex-1 flex-col gap-2.5 ${wide ? "sm:flex-row sm:items-center sm:justify-between" : "justify-between"}`}
            >
                <div>
                    <p className="text-sm">
                        {part.name}
                        <span className="sr-only"> ({part.kind})</span>
                    </p>
                    <p className="mt-0.5 text-muted text-xs">{part.detail}</p>
                </div>
                {part.logos && <PartLogos logos={part.logos} named={part.nameLogos} />}
            </div>
        </li>
    );
}

/** Inputs on the left feed the deployed layer on the right; stacked on phones. */
function Row({ layer }: { layer: Layer }) {
    return (
        <div className="grid gap-1.5 sm:grid-cols-[1fr_28px_208px] sm:gap-0">
            <div
                className={`flex items-center gap-2.5 border px-3 py-2.5 sm:order-3 ${layer.first ? "border-ink" : "border-[#b9babf]"}`}
            >
                <StackIcon name={layer.icon} />
                <div className="flex-1">
                    <h4 className="flex items-center justify-between gap-2 font-medium text-sm">
                        {layer.name}
                        {layer.first && (
                            <span className="bg-ink px-1.5 py-0.5 font-normal text-[11px] text-white leading-tight">
                                Version 1
                            </span>
                        )}
                    </h4>
                    <p className="mt-0.5 text-muted text-xs">{layer.role}</p>
                </div>
            </div>
            <svg
                aria-hidden="true"
                className={`hidden h-2 w-7 self-center sm:order-2 sm:block ${layer.first ? "text-ink" : "text-[#8b8c92]"}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 28 8"
            >
                <path d="M4 4h19M19.5 .5 23 4l-3.5 3.5" />
            </svg>
            <ul className="flex flex-col gap-1.5 pl-6 sm:order-1 sm:pl-0 sm:flex-row">
                {layer.inputs.map((part) => (
                    <InputBox key={part.name} part={part} wide={layer.inputs.length === 1} />
                ))}
            </ul>
        </div>
    );
}

function ColumnTitles({ from, to }: { from: string; to: string }) {
    return (
        <div
            aria-hidden="true"
            className="mb-2 hidden grid-cols-[1fr_208px] gap-7 text-muted text-xs sm:grid"
        >
            <span>{from}</span>
            <span>{to}</span>
        </div>
    );
}

export function StackMap() {
    return (
        <div>
            <ul className="mb-6 flex gap-5 text-muted text-xs">
                <li className="flex items-center gap-2">
                    <span className="size-3.5 border border-[#8b8c92] bg-white" />
                    Software
                </li>
                <li className="flex items-center gap-2">
                    <span className="hatched size-3.5 border border-[#8b8c92]" />
                    Hardware
                </li>
            </ul>

            <h3 className="sr-only">Layers of the robot</h3>
            <ColumnTitles from="What goes in" to="What gets deployed" />
            <ol className="space-y-5 sm:space-y-1.5">
                {STACK.map((layer) => (
                    <li key={layer.name}>
                        <Row layer={layer} />
                    </li>
                ))}
            </ol>
            <p className="mt-4 text-muted text-xs">
                Logos are common examples. They don't imply involvement or endorsement.
            </p>

            <h3 className="mt-12 font-medium">Checks across every layer</h3>
            <p className="mt-1 mb-5 text-muted text-sm">
                Know where each part came from before it ships, and be able to go back.
            </p>
            <ColumnTitles from="From suppliers" to="On the robot" />
            <Row layer={RELEASE_CHECKS} />
        </div>
    );
}
