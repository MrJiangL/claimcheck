# ClaimCheck

Paste a post. Get its claims checked against primary sources.

**Live demo:** https://mrjiangl.github.io/claimcheck/

Viral posts promise free credits, free cards and free everything.
ClaimCheck extracts the checkable claims, verifies each one against
official sources, and tells you what's true, what's exaggerated,
and what to do next.

- Claim extraction and reasoning powered by Grok
- Every verdict links to a primary source
- Built in public by [Lynn](https://x.com/lynn1c0), a senior frontend
  developer building AI workflows for complex B-end systems

## Try it

Open `index.html` in a browser, or deploy the folder to any static host.
Three built-in examples work without any API key:

1. "Apply to Musk for startup sponsorship" — Grok for Startups
2. "Subscribe to Claude without gift cards" — Infini Lite
3. "900 GiB of free home broadband" — free residential exits

Each example was verified by hand against official sources, with links.

## How it works

```
Post text ──▶ claim extraction ──▶ primary-source check ──▶ verdict card
              (Grok API)            (official pages first)   true / exaggerated /
                                                             false / unverifiable
```

- `index.html` — the whole UI, no build step
- `api/check.js` — serverless function that calls the Grok API
  (Vercel-style; adapt the handler signature for other platforms)

## Run with live Grok verification

1. Deploy to a platform that supports serverless functions (e.g. Vercel)
2. Set the `GROK_API_KEY` environment variable (never commit it)
3. Optionally set `GROK_MODEL` to override the default model

Without an API key the page still works in demo mode: built-in examples
show full verdicts, and custom text gets claim extraction only.

## Principles

- Check the official source before trusting a viral post
- Every conclusion keeps its evidence link
- "Cannot verify" is a valid verdict — never invent a source
- Verification is based on public sources and is not investment,
  legal or medical advice

## Roadmap

- [ ] Live Grok verification in production
- [ ] Shareable verdict cards
- [ ] Verification history
- [ ] English UI

## License

MIT
