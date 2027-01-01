import App from "./App.tsx";
import { ContributorsPage } from "./contributors-page.tsx";
import { ManifestoPage } from "./manifesto-page.tsx";
import { Top10Page } from "./top-10-page.tsx";

const PAGES: Record<string, typeof App> = {
    contributors: ContributorsPage,
    manifesto: ManifestoPage,
    "top-10": Top10Page,
};

export function pageAt(path: string) {
    return PAGES[path.replace(/^\/|(\.html)?\/?$/g, "")] ?? App;
}
