# Agentic Data Labs

Agentic Data Labs is a Next.js website for AI agents, data engineering, analytics, products, and courses.

## Local development

Use Node.js 20 or newer (Node 20 LTS is recommended).

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production build

This repository uses **Next.js static export**. The existing site routes, client-side interactions, animations, and external form integrations are retained; Next.js writes the deployable static site to `out/`.

```bash
npm ci
npm run build
```

Do not use the OpenNext/Workers build command for this project. It is configured for Cloudflare Pages static hosting.

## Deploy to Cloudflare Pages

Create or update a Cloudflare Pages project connected to this GitHub repository with these settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | `/` |
| Environment variable | `NODE_VERSION=20` |

Cloudflare Pages automatically deploys each push to the production branch and creates preview deployments for other branches (depending on your Pages branch settings).

## Website content

Edit `lib/data.js` to update the contact form endpoint, email, social links, team, solutions, products, courses, and technology list.

Before launch, replace the example Formspree form ID, placeholder social links, team profiles, and other sample contact details with your real values.

## Notes

- `next.config.mjs` enables `output: "export"`, trailing-slash routes, and unoptimized Next.js images for static hosting.
- No Cloudflare Worker entry point or OpenNext adapter is required for this Pages deployment.
- Keep secrets out of source control. Use Cloudflare Pages environment variables for any future build-time configuration.
