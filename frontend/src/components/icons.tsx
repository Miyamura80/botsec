export function Mark() {
    return (
        <svg
            aria-hidden="true"
            className="size-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            viewBox="0 0 24 24"
        >
            <rect height="21" width="21" x="1.5" y="1.5" />
            <path d="M9.6 8.1 14 12.2M13.9 14.4 9.4 18.5M6.5 18.9h5" />
            <circle cx="8" cy="6.8" r="2.1" />
            <circle cx="15.4" cy="13.2" fill="currentColor" r="1.9" />
        </svg>
    );
}

export function ArrowOut() {
    return (
        <svg
            aria-hidden="true"
            className="size-3 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            viewBox="0 0 12 12"
        >
            <path d="M3 9 9 3M4 3h5v5" />
        </svg>
    );
}

export function Plus() {
    return (
        <svg
            aria-hidden="true"
            className="size-3 shrink-0 transition-transform duration-150 group-open:rotate-45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            viewBox="0 0 12 12"
        >
            <path d="M6 1v10M1 6h10" />
        </svg>
    );
}
