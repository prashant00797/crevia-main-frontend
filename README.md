# Crevia Frontend Web

![Status](https://img.shields.io/badge/status-in%20development-orange)

The web client for Crevia (Creator OS), built with React, TypeScript, Shadcn and Vite.

## Tech Stack

- **React 19** with **TypeScript**
- **Vite** as the build tool and dev server
- **Tailwind CSS 4** for styling
- **shadcn/ui** (radix-nova style) on **Radix UI** primitives
- **lucide-react** for icons
- **React Compiler** (via Babel) for automatic optimization

Vite serves the app locally with hot module replacement.

### Available Scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Type-check and build for production  |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint across the project        |

## Project Structure

```
src/
├── components/     # Feature & UI components
│   ├── AppShell/       # Sidebar, mobile navbar
│   ├── Auth/           # Login / signup forms
│   ├── ContentBoard/   # Kanban-style content board
│   ├── Dashboard/      # Dashboard widgets
│   ├── ErrorPages/     # 404 and service-failure pages
│   ├── NewContentModal/ # New content creation modal
│   ├── Settings/       # Profile & password settings
│   └── ui/             # shadcn/ui primitives
├── pages/          # Route-level pages
├── lib/            # Shared utilities
├── App.tsx         # Root component
├── main.tsx        # App entry point
└── index.css       # Global styles & Tailwind setup
```

The path alias `@` maps to `src/` (configured in `vite.config.ts` and `tsconfig`).

---

_This README will be expanded as the project develops._
