# Next.js Multi-Zone Monorepo

## Overview

- Multi-zone Next.js workspace demonstrating microfrontend-style separation.
- Five independently deployable zones share routing via the home hub.
- Uses npm workspaces, TypeScript, and consistent UI patterns.

## Zones at a Glance

| Zone | Port | Base Path | Purpose |
|------|------|-----------|---------|
| Home | 3000 | `/` | Entry point, rewrites, shared navigation |
| Blog | 3001 | `/blog` | Content publishing |
| Shop | 3002 | `/shop` | Product browsing and cart |
| Docs | 3003 | `/docs` | Technical documentation |
| Dashboard | 3004 | `/dashboard` | Admin analytics and management |

## Getting Started

### Prerequisites

- Node.js >= 18.17.0
- npm >= 9.0.0

### Install & Run All Zones

```bash
npm install
npm run dev
```

Access the home zone at `http://localhost:3000` with seamless navigation to every sub-zone.

### Workspace Scripts

```bash
npm run dev:home        # runs home on port 3000
npm run dev:blog        # runs blog on port 3001
npm run dev:shop        # runs shop on port 3002
npm run dev:docs        # runs docs on port 3003
npm run dev:dashboard   # runs dashboard on port 3004
npm run build           # builds every workspace
npm run lint            # lints the workspace
```

## Project Structure

```text
multi-zone/
├── home/          # routing hub with rewrites and shared middleware
├── blog/          # content publishing zone (basePath `/blog`)
├── shop/          # ecommerce zone (basePath `/shop`)
├── docs/          # documentation zone (basePath `/docs`)
├── dashboard/     # admin zone (basePath `/dashboard`)
├── package.json   # npm workspace configuration
└── README.md      # consolidated reference
```

## Architecture Highlights

- `home/next.config.ts` rewrites `/blog`, `/shop`, `/docs`, and `/dashboard` to the matching zone servers.
- Each zone sets `basePath` and `assetPrefix` in its own `next.config.ts`, allowing independent builds behind a shared origin.
- `home/src/middleware.ts` is the centralized place for authentication, logging, and cross-zone policies.
- Zones remain autonomous: each can scale, deploy, and evolve independently while sharing a unified navigation experience.

### Request Flow Example

1. Browser requests `http://localhost:3000/shop`.
2. Home zone middleware runs (auth, logging, headers).
3. Rewrites proxy the call to the Shop zone on port 3002.
4. Shop renders the response; the browser keeps the original `localhost:3000/shop` URL.

## Deployment Cheat Sheet

- **Vercel**: Deploy each zone separately; update `home/next.config.ts` rewrites with the deployed domain for every zone.
- **Docker Compose**: Build each workspace into a service exposing ports 3000–3004 and set environment variables so the home zone rewrites target service hostnames.
- **Kubernetes**: Deploy each zone as its own Deployment/Service and configure an Ingress to route `/blog`, `/shop`, `/docs`, and `/dashboard` to the respective services.

## Contribution Workflow

- Fork the repo, run `npm install`, and work from feature branches such as `feature/...` or `fix/...`.
- Follow TypeScript best practices, keep components small, and respect existing file organization.
- Validate changes with `npm run dev`, `npm run build`, and `npm run lint`.
- Use Conventional Commits and ensure documentation updates accompany relevant changes.

## Troubleshooting & Tips

- A duplicated path segment (e.g., `/docs/docs/...`) means the `Link` includes the zone `basePath`; use relative paths like `href="/getting-started"` inside the docs zone.
- If a zone 404s, confirm its dev server is running and that `home/next.config.ts` points rewrites at the correct port.
- Clear stuck dev processes with `npx kill-port 3000 3001 3002 3003 3004`.
- Prefer absolute URLs (`http://localhost:3000/...`) for cross-zone links during local development to bypass basePath quirks.

## Resources

- [Next.js Multi-Zone Documentation](https://nextjs.org/docs/app/building-your-application/deploying/multi-zone)
- [npm Workspaces Guide](https://docs.npmjs.com/cli/v7/using-npm/workspaces)
- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)
