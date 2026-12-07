# Agentic Data Labs

The company website for Agentic Data Labs, an AI technology company developing specialist agents, intelligent automation, computer vision and data-driven products.

**Flagship product:** [FreeEmployee](https://agenticdatalabs.in/products/freeemployee/) — a specialist AI workforce concept for individuals, where customers can assign focused digital tasks to AI employees and review the resulting deliverables.

## Technology

- Next.js 15 and React 19
- OpenNext adapter for Cloudflare Workers
- Framer Motion
- Custom CSS design system

## Local development

Use Node.js 20 or newer (Node 20 LTS is recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

This repository uses **OpenNext for Cloudflare Workers**.

```bash
npm install
npx @opennextjs/cloudflare build
```

The generated Worker entry point is `.open-next/worker.js`; static assets are written to `.open-next/assets`.

## Deploy to Cloudflare Workers

Connect this GitHub repository to your existing Cloudflare Workers Builds project. Keep the production branch set to `main`.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npx @opennextjs/cloudflare build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Node.js version | `20` |

The Worker name and runtime settings are defined in `wrangler.jsonc`. Do not change the Worker name, domain bindings, environment variables or Cloudflare project settings as part of a website-content update without first verifying the existing production configuration.

You can also deploy locally with:

```bash
npm run deploy
```

## Website content

- `lib/data.js`: capabilities, products and technology list.
- `app/page.js`: homepage and flagship product presentation.
- `app/[section]/[slug]/page.js`: generated capability and product detail pages.
- `app/layout.js`: shared navigation, metadata and footer.
- `app/globals.css`: global design system and responsive styles.

## Safety and release workflow

- Make website changes on a feature branch and review them in a pull request before merging.
- Keep `main` as the production branch.
- Do not commit secrets or private customer information.
- Verify the Cloudflare Worker build and preview before merging changes into production.
