import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { prerender } from "./prerender.ts";

const PAGES = ["index.html", "contributors.html", "top-10.html", "manifesto.html"];

// Images stay out of the script, so they load when they come into view.
const shared = { plugins: [preact()], build: { assetsInlineLimit: 0 } };

// https://vite.dev/config/
export default defineConfig({
    plugins: [...shared.plugins, tailwindcss(), prerender(PAGES, shared)],
    build: { ...shared.build, rollupOptions: { input: PAGES } },
});
