import { type ReactNode, useState } from "react";
import { THREATS, type Threat, type ThreatId } from "../../threats";
import { type PickProps, Tall, Wide } from "./drawings";
import { Tips } from "./parts";

/** One choice. A native radio, so arrow keys and focus come for free. */
function Choice({
    id,
    threat,
    pick,
    children,
}: PickProps & { id: ThreatId; children: ReactNode }) {
    return (
        <label className="relative flex min-h-11 cursor-pointer items-start border-line border-t-2 py-2 text-muted has-checked:border-signal hover:text-ink has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-ink has-focus-visible:outline-offset-2">
            <input
                checked={threat === id}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
                name="threat"
                onChange={() => pick(id)}
                type="radio"
                value={id}
            />
            {children}
        </label>
    );
}

function Readout({ threat }: { threat: Threat }) {
    const { layer, wrong, helps } = threat;
    return (
        <div
            aria-atomic="true"
            aria-live="polite"
            className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2"
        >
            <p className="min-h-[4.5em] text-pretty sm:min-h-[6em] md:min-h-0">
                <span className="sr-only">{layer}. </span>
                <span className="block text-muted text-sm">What goes wrong</span>
                {wrong}
            </p>
            <p className="min-h-[4.5em] text-pretty sm:min-h-[6em] md:min-h-0">
                <span className="block text-muted text-sm">What helps</span>
                {helps}
            </p>
        </div>
    );
}

/** Each choice brings the attacker in, standing where they would need to be. */
export function ThreatScene() {
    const [threat, pick] = useState<ThreatId>("model");
    const chosen = THREATS.find(({ id }) => id === threat) ?? THREATS[0];
    return (
        <figure className="figure">
            <svg aria-hidden="true" className="absolute size-0">
                <Tips />
            </svg>
            <Wide pick={pick} threat={threat} />
            <Tall pick={pick} threat={threat} />
            <div className="mt-6 px-5 sm:px-8">
                <fieldset className="grid grid-cols-2 gap-x-4 sm:grid-cols-5 sm:gap-x-3">
                    <legend className="sr-only">
                        Who is attacking, and from where
                    </legend>
                    {THREATS.map(({ id, who, layer }) => (
                        <Choice id={id} key={id} pick={pick} threat={threat}>
                            <span className="flex w-full flex-col gap-1 text-sm leading-tight">
                                <span>{who}</span>
                                <span className="text-muted">{layer}</span>
                            </span>
                        </Choice>
                    ))}
                </fieldset>
                <Readout threat={chosen} />
            </div>
        </figure>
    );
}
