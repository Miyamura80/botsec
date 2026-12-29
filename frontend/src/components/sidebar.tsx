import { useEffect, useState } from "react";
import { JOIN_URL, NAV } from "../content";
import { Mark } from "./icons";

function useActiveSection() {
    const [active, setActive] = useState(NAV[0].id);
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActive(entry.target.id);
                }
            },
            { rootMargin: "-30% 0px -65% 0px" },
        );
        for (const { id } of NAV) {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        }
        return () => observer.disconnect();
    }, []);
    return active;
}

export function Sidebar() {
    const active = useActiveSection();
    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-line border-b bg-white px-5 sm:px-8 xl:h-screen xl:max-h-[900px] xl:w-[170px] xl:flex-col xl:items-start xl:border-b-0 xl:bg-transparent xl:px-0 xl:pt-[124px] xl:pb-10">
            <div className="xl:w-full xl:bg-white xl:pb-4">
                <a className="flex min-h-11 items-center gap-2 font-display xl:min-h-0 text-xl leading-none" href="#home">
                    <Mark />
                    botsec <span className="text-muted">(WIP)</span>
                </a>
                <nav aria-label="Main" className="mt-7 hidden xl:block">
                    <ul className="text-sm">
                        {NAV.map(({ id, label }) => (
                            <li key={id}>
                                <a
                                    aria-current={active === id ? "true" : undefined}
                                    className="block py-[3px] text-muted transition-colors hover:text-ink aria-[current]:text-ink"
                                    href={`#${id}`}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            <a
                className="flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 xl:hidden"
                href={JOIN_URL}
                rel="noopener"
            >
                Get involved
            </a>
            <p className="hidden items-center gap-2 bg-white text-muted text-xs xl:flex">
                <span className="size-1.5 rounded-full border border-ink" />
                Founding group forming
            </p>
        </header>
    );
}
