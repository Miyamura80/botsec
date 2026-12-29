/** Icon for a source of commands, centred on the origin. */
export function InputGlyph({ id }: { id: string }) {
    if (id === "speech") return <path d="M-7-2v4M-3.5-5V5M0-7V7M3.5-4v8M7-2v4" />;
    if (id === "sign") return <path d="M-7-7H7V3H-7zM0 3v5M-4-3.5h8M-4-.5h5" />;
    if (id === "code")
        return (
            <path d="M-7-7h5v5h-5zM2-7h5v5H2zM-7 2h5v5h-5zM2 2h2v2H2zM5 5h2v2H5zM5.5 2h1.5M2 6.5h1.5" />
        );
    return (
        <path d="M-7-3h14q2 0 1.5 3l-1 5q-1 2-3 0L3 3h-6l-1.5 2q-2 2-3 0l-1-5q-.5-3 1.5-3zM-4 0h3M4 0h.1" />
    );
}
