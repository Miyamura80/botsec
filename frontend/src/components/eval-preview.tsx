import { JOIN_URL } from "../content";
import { EVAL_METHOD, EVAL_MODELS, EVALS } from "../evals";
import { LOGOS } from "../logos";
import { ArrowOut } from "./icons";
import { StackIcon } from "./stack-icon";

/**
 * The headline chart before anything has run. Slots are open lanes, not bars,
 * so an empty one cannot be read as a score. Add bars only with real results.
 */
function EmptyIndex() {
    return (
        <figure className="border border-line">
            <figcaption className="flex items-start justify-between gap-4 px-4 pt-4 sm:px-5">
                <div>
                    <h3 className="font-medium">Attack success rate, all evals</h3>
                    <p className="mt-0.5 text-muted text-sm">
                        % of attempts that work.{" "}
                        <span className="whitespace-nowrap">Lower is better.</span>
                    </p>
                </div>
                <p className="flex shrink-0 items-center gap-2 border border-ink px-2 py-0.5 text-xs">
                    <span className="size-1.5 rounded-full border border-ink" />
                    In progress
                </p>
            </figcaption>
            <div className="flex gap-3 px-4 pt-8 pb-4 sm:px-5">
                <div
                    aria-hidden="true"
                    className="-my-2 flex h-40 w-9 shrink-0 flex-col justify-between text-right text-muted text-xs leading-4"
                >
                    <span>100%</span>
                    <span>0%</span>
                </div>
                <ul className="grid flex-1 grid-cols-3">
                    {EVAL_MODELS.map((model) => {
                        const { name, src } = LOGOS[model];
                        return (
                            <li className="group flex flex-col-reverse" key={model}>
                                <img
                                    alt={name}
                                    className="mx-auto mt-3 size-7 object-contain"
                                    src={src}
                                    title={name}
                                />
                                <span className="grid h-36 place-items-center border-[#8b8c92] border-t border-t-line border-b text-center text-muted text-xs">
                                    <span className="grid h-full w-full place-items-center border-line border-l border-dashed px-2 group-first:border-l-0">
                                        Not run yet
                                    </span>
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </figure>
    );
}

function EvalList() {
    return (
        <ul className="border-line border-t">
            {EVALS.map(({ icon, name, channel, success }) => (
                <li className="border-line border-b" key={name}>
                    <details className="group">
                        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 py-2 [&::-webkit-details-marker]:hidden">
                            <StackIcon name={icon} />
                            <span className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                                <span className="decoration-line underline-offset-4 group-hover:underline">
                                    {name}
                                </span>
                                <span className="text-muted text-sm">{channel}</span>
                            </span>
                            <svg
                                aria-hidden="true"
                                className="size-3 shrink-0 group-open:rotate-180"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                viewBox="0 0 12 12"
                            >
                                <path d="M2 4l4 4 4-4" />
                            </svg>
                        </summary>
                        <dl className="grid grid-cols-1 gap-4 pt-1 pb-5 pl-8 text-sm sm:grid-cols-2 sm:gap-8">
                            <div>
                                <dt>The attack works if</dt>
                                <dd className="mt-0.5 text-muted">{success}</dd>
                            </div>
                            <div>
                                <dt>Planned measures</dt>
                                <dd className="mt-0.5 text-muted">
                                    Attack success rate, %. Lower is better.
                                </dd>
                                <dd className="text-muted">
                                    Original task completed, %. Higher is better.
                                </dd>
                            </div>
                        </dl>
                    </details>
                </li>
            ))}
        </ul>
    );
}

export function EvalPreview() {
    return (
        <div>
            <EmptyIndex />
            <p className="mt-3 text-muted text-xs">
                Logos are example models, in alphabetical order. They don't imply
                involvement or endorsement.
            </p>

            <h3 className="mt-8 mb-3 font-medium">Broken down by attack</h3>
            <EvalList />

            <h3 className="mt-8 font-medium">Same harness for every model</h3>
            <ol className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                {EVAL_METHOD.map(({ step, text }) => (
                    <li className="border-[#8b8c92] border-t pt-2 text-sm" key={step}>
                        {step}
                        <p className="mt-0.5 text-muted">{text}</p>
                    </li>
                ))}
            </ol>
            <p className="mt-5 text-muted text-sm">
                This is the planned method. We intend to publish the test cases, scoring and
                settings with the results.
            </p>
            <a
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm underline decoration-line underline-offset-4"
                href={JOIN_URL}
                rel="noopener"
            >
                Help build these evals on GitHub
                <ArrowOut />
            </a>
        </div>
    );
}
