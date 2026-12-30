import { ContributorList } from "./components/contributor-list";
import { JoinButton } from "./components/join-button";
import { Page } from "./components/page";
import { CONTRIBUTORS, REPO_URL } from "./content";

export function ContributorsPage() {
    return (
        <Page current="contributors">
            <div className="px-5 pt-14 sm:px-8 xl:pt-[120px]">
                <h1>Contributors</h1>
                <p className="mt-6 max-w-[64ch] text-muted">
                    The people working on botsec.
                </p>
                <div className="mt-10">
                    <ContributorList people={CONTRIBUTORS} />
                </div>
                <div className="mt-8">
                    <JoinButton />
                </div>
                <p className="mt-4 text-muted text-sm">
                    Several people here are also BT6 operators. Logos show past and present affiliations, events and awards, and don't imply endorsement.
                    Changes to this site are listed{" "}
                    <a
                        className="text-ink underline decoration-line underline-offset-4"
                        href={`${REPO_URL}/graphs/contributors`}
                        rel="noopener"
                    >
                        on GitHub
                    </a>
                    .
                </p>
            </div>
        </Page>
    );
}
