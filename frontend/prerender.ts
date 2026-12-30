import { readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build, type InlineConfig, type Plugin } from "vite";

/** Opens a page on this site before it is clicked, where the browser can. */
const NEXT_PAGES = JSON.stringify({
    prerender: [{ where: { href_matches: "/*" }, eagerness: "moderate" }],
});

/**
 * Writes each page's finished HTML into the built files, styles included, so
 * the first response is enough to show it. The script then only adds behaviour.
 * `shared` must hold every setting that affects asset names.
 */
export function prerender(pages: string[], shared: InlineConfig): Plugin {
    let out = "";
    return {
        name: "prerender",
        apply: "build",
        configResolved(config) {
            out = join(config.root, config.build.outDir);
        },
        async closeBundle() {
            const server = `${out}-ssr`;
            await build({
                ...shared,
                configFile: false,
                logLevel: "warn",
                build: {
                    ...shared.build,
                    ssr: "src/render.tsx",
                    outDir: server,
                    emptyOutDir: true,
                    copyPublicDir: false,
                },
            });
            const { render } = (await import(
                pathToFileURL(join(server, "render.js")).href
            )) as { render: (path: string) => string };
            await Promise.all(pages.map((page) => finish(join(out, page), render(`/${page}`))));
            await rm(server, { recursive: true });
        },
    };
}

async function finish(file: string, body: string) {
    let html = await readFile(file, "utf8");
    const swap = (from: string | RegExp, to: string) => {
        const next = html.replace(from, () => to);
        if (next === html) throw new Error(`prerender: ${from} not found in ${file}`);
        html = next;
    };

    const sheet = /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/;
    const css = await readFile(join(file, "..", html.match(sheet)?.[1] ?? ""), "utf8");
    // No font preloads: they would share the connection with the page itself and
    // hold back its first view.
    swap(sheet, `<style>${css}</style>`);
    swap('<script type="module"', '<script type="module" fetchpriority="low"');
    swap("</head>", `<script type="speculationrules">${NEXT_PAGES}</script></head>`);
    swap('<div id="root"></div>', `<div id="root">${body}</div>`);
    await writeFile(file, html);
}
