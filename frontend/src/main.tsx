import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/newsreader";
import "./index.css";
import App from "./App.tsx";
import { ContributorsPage } from "./contributors-page.tsx";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

const isContributors = /^\/contributors(\.html)?\/?$/.test(window.location.pathname);

createRoot(root).render(
    <StrictMode>
        {isContributors ? <ContributorsPage /> : <App />}
    </StrictMode>,
);
