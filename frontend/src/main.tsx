import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import { pageAt } from "./pages.tsx";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

const Current = pageAt(window.location.pathname);

const loaded = () => {
    document.documentElement.dataset.loaded = "";
};
if (document.readyState === "complete") loaded();
else window.addEventListener("load", loaded, { once: true });

// The build fills the page in ahead of time; the dev server does not.
if (root.firstElementChild) hydrateRoot(root, <Current />);
else createRoot(root).render(<Current />);
