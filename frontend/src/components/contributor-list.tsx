import type { ReactNode } from "react";
import { type Contributor, JOIN_URL } from "../content";
import { ORGS, type OrgName } from "../orgs";
import { ArrowOut } from "./icons";

const NAME = "decoration-line underline-offset-4 group-hover:underline";
const BADGE =
    "flex size-12 shrink-0 items-center justify-center rounded-full border border-[#8b8c92] font-display";

function OrgLogos({ orgs }: { orgs: OrgName[] }) {
    return (
        <span className="flex shrink-0 flex-col gap-2 sm:flex-row">
            {orgs.map((org) => (
                <img
                    alt={ORGS[org].name}
                    className="size-8 rounded-md border border-line"
                    height={32}
                    loading="lazy"
                    key={org}
                    src={ORGS[org].src}
                    title={ORGS[org].name}
                    width={32}
                />
            ))}
        </span>
    );
}

interface EntryProps {
    badge: ReactNode;
    url?: string;
    compact: boolean;
    orgs?: OrgName[];
    children: ReactNode;
}

function Entry({ badge, url, compact, orgs, children }: EntryProps) {
    const layout = `flex gap-4 ${compact ? "items-start" : "items-center py-4"}`;
    const body = (
        <>
            {badge}
            <span className="min-w-0 flex-1">{children}</span>
            {!compact && orgs && <OrgLogos orgs={orgs} />}
        </>
    );
    if (!url)
        return (
            <div className={layout}>
                {body}
                {!compact && <span className="size-3 shrink-0" />}
            </div>
        );
    return (
        <a className={`group ${layout}`} href={url} rel="noopener">
            {body}
            {!compact && <ArrowOut />}
        </a>
    );
}

interface ContributorListProps {
    people: Contributor[];
    /** Short tiles for the home page, without what each person has done. */
    compact?: boolean;
}

export function ContributorList({ people, compact = false }: ContributorListProps) {
    const item = compact ? "" : "border-line border-b";
    return (
        <ul className={compact ? "grid gap-x-6 gap-y-8 sm:grid-cols-3" : "border-line border-t"}>
            {people.map(({ name, handle, badge, photo, role, talks, detail, orgs, url }) => (
                <li className={item} key={name}>
                    <Entry
                        badge={
                            photo ? (
                                <img
                                    alt=""
                                    className="size-12 shrink-0 rounded-full border border-line object-cover"
                                    height={48}
                                    loading="lazy"
                                    src={photo}
                                    width={48}
                                />
                            ) : (
                                <span aria-hidden="true" className={BADGE}>
                                    {badge}
                                </span>
                            )
                        }
                        compact={compact}
                        orgs={orgs}
                        url={url}
                    >
                        <span className={url && NAME}>{name}</span>
                        {!compact && handle && (
                            <span className="ml-2 text-muted text-sm">{handle}</span>
                        )}
                        <span className="block text-muted text-sm">{role}</span>
                        {!compact && (talks || detail) && (
                            <span className="mt-1 block max-w-[60ch] text-muted text-sm">
                                {[detail, talks && `Spoke at ${talks.join(" and ")}`]
                                    .filter(Boolean)
                                    .join(". ")}
                            </span>
                        )}
                    </Entry>
                </li>
            ))}
            <li className={item}>
                <Entry
                    badge={
                        <span aria-hidden="true" className={`${BADGE} border-dashed text-muted text-xl`}>
                            +
                        </span>
                    }
                    compact={compact}
                    url={JOIN_URL}
                >
                    <span className={NAME}>You?</span>
                    <span className="block text-muted text-sm">
                        The founding group is still forming
                    </span>
                </Entry>
            </li>
        </ul>
    );
}
