import { JOIN_URL } from "../content";

export function JoinButton() {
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
