# botsec.org

The public site for botsec. Vite, Preact and Tailwind, with no backend.

```bash
bun install
bun run dev      # local server
bun run build    # static output in dist/
bun run lint
```

- `src/content.ts` holds the lists, figures and links. Most text changes happen here.
- `src/stack.ts` holds the layers and parts in the full-stack chart, and `src/logos.ts` the brand marks shown in it.
- `src/components/threat-scene/` is the interactive drawing at the top of the page, and `src/threats.ts` its text.
- Orange (`--color-signal`) always means untrusted. Don't use it for buttons or decoration.
- `public/og.png` is the link preview image (1200 x 630).

Only publish research figures that have already been shown publicly.

## What keeps it fast

- `prerender.ts` writes each page's finished HTML at build time, styles included. A new page needs an entry in `vite.config.ts` and `src/pages.tsx`.
- Code imports from `react`, and the build swaps in Preact.
- The fonts in `src/assets/fonts` hold Latin characters only, in weight 400, plus 500 for Hanken Grotesk.
- `Caddyfile.template` is what Railway serves the site with. It lets browsers keep built files for a year.
