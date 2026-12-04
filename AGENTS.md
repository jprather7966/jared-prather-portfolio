# Repository Guidelines

## Project Structure

Next.js 14 App Router, fully static. Pages live in `src/app` (`/`, `/projects`, `/contact`, `/privacy`). Shared UI is in `src/components` (shadcn/Radix primitives in `src/components/ui`), logic in `src/lib`, and all site content in `src/data` as JSON/Markdown validated by the zod schemas in `src/lib/schemas.ts`. Static assets go in `public/` (images in `public/img/`).

## Commands

`npm run dev` (local server), `npm run build` (production build), `npm run lint`, `npm run format` (Prettier + Tailwind plugin), `npm run start`.

## Coding Style

TypeScript everywhere; favor server components unless interactivity needs `"use client"`. camelCase for functions/variables, PascalCase for components. Use `cn()` from `src/lib/utils.ts` to compose Tailwind classes. Let Prettier handle formatting.

## Content & Configuration

Edit content in `src/data/*.json`; keep the shapes in `src/lib/schemas.ts` in sync when adding fields. The contact form (`src/lib/actions.ts`) needs `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` in `.env.local`; never commit `.env*` files.
