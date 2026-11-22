# Agentic Data Labs

Agentic Data Labs is a Next.js website for AI agents, data engineering, analytics, products, and courses.

## Local development

Use Node.js 20 or newer (Node 20 LTS is recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

This repository uses **OpenNext for Cloudflare Workers**. Next.js is built first, then OpenNext adapts the output for the Cloudflare Workers runtime.

```bash
npm install
npx @opennextjs/cloudflare build
```

The generated Worker entry point is `.open-next/worker.js`; static assets are written to `.open-next/assets`.

## Deploy to Cloudflare Workers

Connect this GitHub repository to your Cloudflare Workers Builds project and use:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npx @opennextjs/cloudflare build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Node.js version | `20` |

The Worker name and runtime settings are defined in `wrangler.jsonc`. The configured name is `agentic-data-labs-site`; it must match the intended Worker name in your Cloudflare account. If your existing Worker has a different name, update the `name` field in `wrangler.jsonc` to match it.

You can also deploy locally with:

```bash
npm run deploy
```

## Website content

Edit `lib/data.js` to update the contact form endpoint, email, social links, team, solutions, products, courses, and technology list.

Before launch, replace the example Formspree form ID, placeholder social links, team profiles, and other sample contact details with your real values.

## Notes

- `next.config.mjs` is configured for the OpenNext Cloudflare adapter and no longer uses `output: "export"`.
- `open-next.config.ts` configures the Cloudflare adapter.
- `wrangler.jsonc` defines the Worker entry point, static assets binding, compatibility flag, and observability.
- Keep secrets out of source control. Use Cloudflare secrets or environment variables for private configuration.
