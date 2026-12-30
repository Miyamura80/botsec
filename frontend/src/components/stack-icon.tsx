const PATHS = {
    cloud: "M7 18h10.5a3.5 3.5 0 0 0 .5-7A6 6 0 0 0 6.5 10 4 4 0 0 0 7 18z",
    server: "M4 5h16v6H4zM4 13h16v6H4zM7 8h2M7 16h2M12 8h5M12 16h5",
    phone: "M7.5 3h9v18h-9zM11 18h2",
    package: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
    planner: "M5 9h14v10H5zM12 9V5M10.5 4.5h3M9 13v2M15 13v2M2.5 12.5v3M21.5 12.5v3",
    exchange: "M4 9h15M15 5l4 4-4 4M20 16H5M9 12l-4 4 4 4",
    terminal: "M3 5h18v14H3zM7 10l3 2.5L7 15M12.5 15H17",
    layers: "M12 4l9 4.5-9 4.5-9-4.5zM3 12.5l9 4.5 9-4.5M3 16l9 4.5 9-4.5",
    chip: "M7 7h10v10H7zM10 10h4v4h-4zM10 7V3.5M14 7V3.5M10 20.5V17M14 20.5V17M7 10H3.5M7 14H3.5M20.5 10H17M20.5 14H17",
    power: "M12 3v8M7 6.5a7.5 7.5 0 1 0 10 0",
    code: "M3 5h18v14H3zM10 9.5L7 12l3 2.5M14 9.5l3 2.5-3 2.5",
    key: "M12 8.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM11 11.5l8.5 8.5M16 16.5l2.5-2.5",
    plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
    camera: "M3 7.5h4.5L9 5h6l1.5 2.5H21V19H3zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z",
    microphone: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7",
    clock: "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM12 7v5l3.5 2",
    motor: "M5 7h12v10H5zM17 10h4M17 14h4M8 17v3M14 17v3M8 7V4M14 7V4M8 13.5l2-3 2 3 2-3",
    restore: "M4.5 9A8 8 0 1 1 4 13M4 4.5V9h4.5M9 12.5l2.2 2.2L15.5 10",
    document: "M6 3h8l4 4v14H6zM14 3v4h4M9 14l2 2 4-4",
    factory: "M3 20V10l5 3.5V10l5 3.5V4h3l1 16zM17 12h4v8H3M7 17h2M12 17h2",
};

export type StackIconName = keyof typeof PATHS;

export function StackIcon({ name }: { name: StackIconName }) {
    return (
        <svg
            aria-hidden="true"
            className="size-5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.25"
            viewBox="0 0 24 24"
        >
            <path d={PATHS[name]} />
        </svg>
    );
}
