import { type ReactNode, useEffect, useState } from "react";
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
    const { attack, wrong, defence } = threat;
    return (
        <div
            aria-atomic="true"
            aria-live="polite"
            className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2"
        >
            <p className="min-h-[4.5em] text-pretty text-muted">
                <span className="block text-ink">{attack}</span>
                {wrong}
            </p>
            <p className="min-h-[4.5em] text-pretty text-muted">
                <span className="block text-ink">Defence</span>
                {defence}
            </p>
        </div>
    );
}

function threatInHash() {
    return THREATS.find(({ id }) => window.location.hash === `#attack-${id}`)?.id;
}

/** Each choice brings the attacker in, standing where they would need to be. */
export function ThreatScene() {
    const [threat, setThreat] = useState<ThreatId>(() => threatInHash() ?? "model");
    useEffect(() => {
        const follow = () => setThreat((shown) => threatInHash() ?? shown);
        window.addEventListener("hashchange", follow);
        return () => window.removeEventListener("hashchange", follow);
    }, []);
    // Keeps the address and the contents in step without moving the page, which
    // setting the hash directly would do.
    const pick = (id: ThreatId) => {
        setThreat(id);
        window.history.replaceState(null, "", `#attack-${id}`);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
    };
    const chosen = THREATS.find(({ id }) => id === threat) ?? THREATS[0];
    return (
        <figure className="figure relative">
            {THREATS.map(({ id }) => (
                <span className="absolute top-0" id={`attack-${id}`} key={id} />
            ))}
            <svg aria-hidden="true" className="absolute size-0">
                <Tips />
            </svg>
            <Wide pick={pick} threat={threat} />
            <Tall pick={pick} threat={threat} />
            <div className="mt-6 px-5 sm:px-8">
                <fieldset className="grid grid-cols-2 gap-x-4 sm:grid-cols-5 sm:gap-x-3">
                    <legend className="sr-only">Which layer is attacked</legend>
                    {THREATS.map(({ id, layer }) => (
                        <Choice id={id} key={id} pick={pick} threat={threat}>
                            <span className="text-sm leading-tight">{layer}</span>
                        </Choice>
                    ))}
                </fieldset>
                <Readout threat={chosen} />
            </div>
        </figure>
    );
}
