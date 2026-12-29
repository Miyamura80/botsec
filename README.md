# botsec (WIP)

Open security standards for robots: a baseline, a testing guide and public scorecards, starting with the AI model layer.

## Layout

| Folder | Contents |
|---------|-------------|
| `frontend/` | The botsec.org website |
| `docs/` | Documentation site (template content, not yet written) |
| `src/` | TypeScript tooling and config (template scaffold) |

## Run the website

```bash
cd frontend
bun install
bun run dev
```

## Checks

```bash
make ci
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
