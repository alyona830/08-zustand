# NoteHub

NoteHub is a Next.js (App Router) application for managing personal notes: creating, viewing,
deleting, searching and filtering notes by tag, with SEO metadata, SSR prefetching and an
automatically saved creation draft.

## Environment

Copy `.env.example` to `.env.local` and set your API token:

```
NEXT_PUBLIC_API_TOKEN=your_api_token_here
```

On Vercel, add the same `NEXT_PUBLIC_API_TOKEN` variable in Project Settings → Environment
Variables.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run start` — start the production server
- `npm run format` — format code with Prettier

## Features

- Home, notes filter (`/notes/filter/:tag`), note details (`/notes/:id`) and create
  (`/notes/action/create`) pages
- SEO metadata (`Metadata` / `generateMetadata`) with Open Graph tags on all pages
- Roboto font via `next/font/google`
- TanStack Query for data fetching, Axios for API requests, Zustand (`persist`
  middleware, localStorage) for the note creation draft
