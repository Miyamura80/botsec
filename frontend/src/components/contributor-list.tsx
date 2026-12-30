import { type Contributor, JOIN_URL } from "../content";
import { ArrowOut } from "./icons";

const ROW = "group flex items-center gap-4 py-4";
const NAME = "decoration-line underline-offset-4 group-hover:underline";
const BADGE =
    "flex size-12 shrink-0 items-center justify-center rounded-full border font-display";

interface ContributorListProps {
    people: Contributor[];
    /** Adds what each contributor has done under their role. */
    detailed?: boolean;
}

export function ContributorList({ people, detailed }: ContributorListProps) {
    return (
        <ul className="border-line border-t">
            {people.map(({ name, badge, role, detail, url }) => (
                <li className="border-line border-b" key={name}>
                    <a className={ROW} href={url} rel="noopener">
                        <span aria-hidden="true" className={`${BADGE} border-[#8b8c92]`}>
                            {badge}
                        </span>
                        <span className="flex-1">
                            <span className={NAME}>{name}</span>
                            <span className="block text-muted text-sm">{role}</span>
                            {detailed && (
                                <span className="mt-2 block max-w-[56ch] text-muted text-sm">
                                    {detail}
                                </span>
                            )}
                        </span>
                        <ArrowOut />
                    </a>
                </li>
            ))}
            <li className="border-line border-b">
                <a className={ROW} href={JOIN_URL} rel="noopener">
                    <span aria-hidden="true" className={`${BADGE} border-[#8b8c92] border-dashed text-muted text-xl`}>
                        +
                    </span>
                    <span className="flex-1">
                        <span className={NAME}>You?</span>
                        <span className="block text-muted text-sm">
                            The founding group is still forming
                        </span>
                    </span>
                    <ArrowOut />
                </a>
            </li>
        </ul>
    );
}
