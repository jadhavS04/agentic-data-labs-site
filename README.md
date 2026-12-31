# Agentic Data Labs — Independent Applied AI Engineering Lab / Portfolio Sandbox

Built by **Shubham Jadhav** as an **Independent Applied AI Engineering Lab & Portfolio Sandbox** (`https://agenticdatalabs.in/`) showcasing live deployed AI systems, backend architectures, and open source repositories (`https://github.com/jadhavS04`).

**Flagship live system:** [Apliora AI](https://apliora.agenticdatalabs.in/) ([GitHub repo](https://github.com/jadhavS04/job-email-agent)) — an AI career application workspace built with FastAPI, React, Gemini Vision, Neon PostgreSQL, Supabase private storage, Gmail OAuth (`gmail.send`), and Razorpay webhooks.

## Technology

- Next.js 15 and React 19
- OpenNext adapter (`staticAssetsIncrementalCache`) for Cloudflare Workers
- Interactive browser sandbox calling live `https://api.agenticdatalabs.in/api/ready` + deterministic JS skill-gap engine

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm install
npx @opennextjs/cloudflare build
```
