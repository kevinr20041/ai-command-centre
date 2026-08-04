# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

# Project-specific notes

- Data layer: everything reads/writes through `lib/data/index.ts`, which selects `fs-store` (dev) or `memory-store` (prod) based on `DATA_BACKEND`. Never import `local/fs-store` or `local/memory-store` directly from components or API routes — always go through `lib/data/index.ts`.
- Agent detail pages are fully generic (`app/agents/[agentId]/page.tsx`). Do not add per-agent hardcoded routes. Type-specific UI goes in `components/agents/extensions/registry.ts`.
- Discord notifications are one-way only (outgoing webhook via `lib/discord.ts`). There is no bot process.
