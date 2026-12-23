# ssscribe landing pages

**[www.ssscribe.app](https://www.ssscribe.app)** — live

![The messscribe landing page: the headline "voice notes, sssuddenly readable." beside Blue, the snake mascot, coiled into an s on a yellow background.](docs/hero.png)

Public-facing marketing pages for the **ssscribe** family — voice-note
transcription bots that live inside messaging apps.

| Sibling | Platform | Theme | Status |
|---|---|---|---|
| messscribe | Messenger | blue | shipped |
| whatsscribe | WhatsApp | green | planned |

Both siblings share one page component themed via CSS variables — dropping in
`whatsscribe` later is a class swap, not a fork. The green token set already
lives in `src/index.css` as `.theme-whatsscribe`; nothing renders it yet.

## Stack

- React 19 + TypeScript
- Vite 6 (SWC)
- Tailwind v4 — for the `@theme` token bridge and preflight, not utilities
- GSAP for the hero entrance, plus a spring-driven SVG snake

The site is one page with in-page anchors. Layout, colours and typography live
in `src/index.css`. The hero and final invitation share a yellow background.
Animated voice waveforms separate the sections. With reduced motion enabled,
the waveforms stay still and the full pricing receipt is visible immediately.

## Run

```bash
pnpm install --frozen-lockfile
pnpm run dev      # vite dev server on :5173
pnpm run build    # native tsc -b && vite build
pnpm run lint     # eslint
```

Analytics are optional: set `VITE_POSTHOG_KEY` (see `.env.example`) to send
pageviews and CTA clicks to PostHog EU; leave it empty and nothing is loaded.

## Brand context

[PRODUCT.md](PRODUCT.md) describes the audience and voice. [DESIGN.md](DESIGN.md)
opens with the current visual direction and preserves the original design brief
alongside its [token snapshot](DESIGN.json).

`CLAUDE.md` documents the architecture for agent-assisted work.

## License

MIT — see [LICENSE](LICENSE).
