# Dashboard Zone

Admin dashboard zone for the multi-zone Next.js application.

## Features

- Analytics dashboard
- User management
- System settings
- Protected routes (requires authentication)
- Serves from `/dashboard` base path

## Development

```bash
npm run dev
```

Runs on port 3004 by default.

## Base Path

This zone is configured with `basePath: "/dashboard"` in `next.config.ts`.

## Authentication

In production, this zone should be protected by authentication middleware in the home zone.
