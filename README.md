# <img src="frontend/public/favicon.svg" width="32" align="top" alt=""> botsec (WIP)

An open community working out what a secure robot looks like, how to test for it, and how to share the results, for anyone who builds, breaks, buys or regulates robots.

<picture>
<source media="(max-width: 600px)" srcset="media/hero-phone.png">
<img src="media/hero.png" alt="Speech in the room, text on a sign, a QR code and the operator all reach a robot dog's camera and microphone. They pass through its AI model, and the untrusted ones, in orange, end up driving some of its twelve motors.">
</picture>

Anything the robot sees or hears can end up moving it. Orange is untrusted.

**[botsec.org](https://botsec.org)** · **[Get involved](https://forms.gle/WhCV6yz7tyAYgKkq9)**

## Quickstart

Paste this to your agent:

```text
Set up botsec (https://github.com/Miyamura80/botsec) for me.
If I only want to read about it, open https://botsec.org and stop there.
If you run on my computer, clone the repo and start the website (needs Bun):
  cd frontend
  bun install
  bun run dev
Then show me http://localhost:5173 and help me suggest a change.
Most lists and links are in frontend/src/content.ts. Follow CONTRIBUTING.md.
```

## Programme

Three pieces of work, developed in the open. Each one depends on the last, and what the scorecards find shapes the next baseline.

<p>
<img src="media/programme-baseline.png" width="260" alt="First, the baseline: the core requirements a robot should meet.">
<img src="media/programme-testing-guide.png" width="260" alt="Second, the testing guide: audits anyone can repeat and get the same answer.">
<img src="media/programme-scorecards.png" width="260" alt="Third, the scorecards: independent results, published with the reasons.">
</p>

<details>
<summary>Scope: the six layers of a robot, starting with the AI planner</summary>

<br>

| Layer | Role | What goes in |
|---|---|---|
| Cloud and fleet | Remote operations | Cloud services and APIs |
| Operator apps | Control interfaces | App packages and SDKs |
| **AI planner (version 1)** | Action proposals | Hosted model API |
| Onboard runtime | Local services | OS and middleware, compute and connectivity |
| Firmware and boot | Startup and updates | Boot and controller firmware, device trust |
| Physical I/O | Sensing and motion | Sensor modules, actuation hardware |

[See the full chart](https://botsec.org/#scope)

</details>

## Get involved

The founding group is being put together now. [Tell us what you would bring](https://forms.gle/WhCV6yz7tyAYgKkq9).

| Who | What you bring |
|---|---|
| Robot makers | Platforms, and what is practical to ship |
| AI labs | How the models behind robots behave |
| Security researchers | Findings, test cases and tools |
| Insurers and buyers | What you need to see before you trust one |
| Standards and policy | Where this fits with existing rules |

## Limits

| If you want | Today |
|---|---|
| The baseline, testing guide or scorecards | Not in this repo yet |
| The whole robot covered | That is the long-term remit. The first version covers the AI planner |
| Documentation | `docs/` is still template content |
| Other work on robot security | botsec is independent of it. See [related work](https://botsec.org/#related) |

## Reference

<details>
<summary>What is in this repo</summary>

<br>

| Folder | Contents |
|---|---|
| [`frontend/`](frontend/README.md) | The botsec.org website: Vite, React and Tailwind, with no backend |
| `docs/` | Documentation site (template content, not yet written) |
| `src/` | TypeScript tooling and config (template scaffold) |

</details>

<details>
<summary>Website commands</summary>

<br>

Run these in `frontend/`:

| Command | What it does |
|---|---|
| `bun install` | Installs dependencies |
| `bun run dev` | Starts a local server |
| `bun run build` | Writes the static site to `dist/` |
| `bun run lint` | Runs the linter |

</details>

## Status

The website is live. The founding group is forming, and the first version is still to be written.

[Contributing](CONTRIBUTING.md) · [Security policy](SECURITY.md) · [MIT license](LICENSE)
