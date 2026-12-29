import type { ReactNode } from "react";

interface SectionProps {
    id: string;
    tab: string;
    title: string;
    intro: ReactNode;
    children: ReactNode;
}

export function Section({ id, tab, title, intro, children }: SectionProps) {
    return (
        <section aria-labelledby={`${id}-title`} className="pt-28" id={id}>
            <p className="inline-block border-ink border-l bg-wash py-1 pr-3 pl-5 text-muted text-xs sm:pl-8">
                {tab}
            </p>
            <div className="px-5 pt-8 sm:px-8">
                <h2 id={`${id}-title`}>{title}</h2>
                <p className="mt-4 max-w-[62ch] text-muted">{intro}</p>
                <div className="mt-10">{children}</div>
            </div>
        </section>
    );
}
