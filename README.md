# MusicPlayer

A music player that streams 30-second previews from the [Deezer API](https://developers.deezer.com/api): charts, genre radios, artist pages and track search.

Built with React 19, TypeScript, Vite, TanStack Query, TanStack Router, Tailwind CSS v4, shadcn/ui, Lucide and Zod.

## Getting started

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the development server                 |
| `npm run build`        | Type-check and build for production (`dist`) |
| `npm run preview`      | Serve the production build locally           |
| `npm run typecheck`    | Run the TypeScript compiler                  |
| `npm run lint`         | Run ESLint                                   |
| `npm run format`       | Format all files with Prettier               |
| `npm run format:check` | Check formatting without writing             |

## How it works

- **API proxy** – Deezer doesn't allow cross-origin requests, so the app calls `/api/proxy?url=/chart`. In production this is a Vercel function (`api/proxy.ts`); Vite runs the same function in `dev` and `preview`.
- **Server state** – `src/services/api.ts` fetches and validates responses with Zod, and `src/hooks/useLoadData.ts` exposes them as TanStack Query hooks.
- **Player state** – the current track, playlist and saved tracks live in a reducer (`src/context`). `src/hooks/useAudioPlayer.ts` connects it to the `<audio>` element.
- **Expiring previews** – Deezer's preview URLs are valid for about 15 minutes. When one fails, the player fetches a fresh URL and retries once.
- **Components** – `src/components/ui` holds the shadcn/ui-based components, adapted to the project's `Component/index.tsx` layout. The theme is in `src/styles/global.css`.
