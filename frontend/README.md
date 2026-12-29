# botsec.org

The public site for botsec. Vite, React and Tailwind, with no backend.

```bash
bun install
bun run dev      # local server
bun run build    # static output in dist/
bun run lint
```

- `src/content.ts` holds the lists, figures and links. Most text changes happen here.
- `src/stack.ts` holds the layers and parts in the full-stack chart, and `src/logos.ts` the brand marks shown in it.
- `src/components/signal-figure.tsx` is the interactive drawing at the top of the page.
- Orange (`--color-signal`) always means untrusted. Don't use it for buttons or decoration.
- `public/og.png` is the link preview image (1200 x 630).

Only publish research figures that have already been shown publicly.

## Deployment

`.github/workflows/deploy-site.yaml` publishes this folder to GitHub Pages whenever a change to it reaches `main`. The repository's Pages source must be set to "GitHub Actions". The custom domain is set on the same settings page.
