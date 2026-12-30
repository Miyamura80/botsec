import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/newsreader";
import "./index.css";
import App from "./App.tsx";
import { ContributorsPage } from "./contributors-page.tsx";
import { Top10Page } from "./top-10-page.tsx";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

const PAGES: Record<string, typeof App> = {
    contributors: ContributorsPage,
    "top-10": Top10Page,
};
const Current = PAGES[window.location.pathname.replace(/^\/|(\.html)?\/?$/g, "")] ?? App;

createRoot(root).render(
    <StrictMode>
        <Current />
    </StrictMode>,
);
