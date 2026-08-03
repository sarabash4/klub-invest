# Klub Invest CMS

Production-grade real estate platform for a construction company, split into:

- Public website for apartment and project discovery
- Admin dashboard for employee operations (projects, buildings, apartments, customers, inquiries, sales)

This repository currently contains the **foundation milestone** (architecture and setup), before feature implementation.

## Tech Stack

### Frontend

- [Next.js App Router](https://nextjs.org/docs/app)
- TypeScript (strict)
- Tailwind CSS v4
- [shadcn/ui](https://ui.shadcn.com)
- [TanStack Query](https://tanstack.com/query/latest)
- [React Hook Form](https://react-hook-form.com)
- [Zod](https://zod.dev)
- [Lucide Icons](https://lucide.dev)
- [next-themes](https://github.com/pacocoursey/next-themes)

### Backend

- [Supabase](https://supabase.com) (Auth, PostgreSQL, Storage, RLS)
- `@supabase/supabase-js`
- `@supabase/ssr`

## Architecture Rules

- `app/` contains routing concerns only (routes, layouts, loading/error boundaries)
- Business logic lives in `features/*`
- Shared reusable UI lives in `components/*`
- Data access flow:
  - Component
  - Hook
  - Service
  - Supabase client (`lib/supabase/*`)
- No direct Supabase queries inside UI components

## Folder Structure

```txt
app/
components/
  ui/
  common/
  layout/
features/
hooks/
lib/
  supabase/
providers/
services/
types/
utils/
```

## Environment Variables

Create `.env.local` from `.env.example` and configure:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Add environment variables in `.env.local`.

3. Start development server:

```bash
npm run dev
```

4. Optional checks:

```bash
npm run lint
```

## Milestone Progress

- [x] Milestone 1: Project setup and architecture foundation
- [x] Milestone 2: Supabase schema, relationships, enums, RLS policies
- [x] Milestone 3: Admin authentication and protected routes
- [x] Milestone 4: Public website (mock-data first)
- [x] Milestone 5: Supabase integration with services/hooks/query caching
- [x] Milestone 6: Admin dashboard CRUD
