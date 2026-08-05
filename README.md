# HAC BOQ Extraction Platform

Enterprise React application for uploading tender documents, running BOQ extraction pipelines, downloading results, and accessing the AI chat assistant.

## Tech Stack

- React 19 + TypeScript (strict mode)
- Vite
- Tailwind CSS + shadcn/ui
- Lucide React icons
- Sonner toasts + next-themes dark mode

## Project Structure

```
src/
├── features/          # Domain modules (upload, results, chat)
├── components/layout/ # Shared app shell
├── components/ui/     # shadcn/ui primitives
├── services/          # Pure API layer (no React)
├── config/            # Env vars and constants
├── lib/               # Utilities
└── types/             # Shared TypeScript types
```

## Coding Conventions

- **Feature-based organization** — each tab owns its components, hooks, and types
- **Services layer** — all API calls live in `src/services/`, never in components
- **Hooks own state** — components are presentational; business logic stays in hooks
- **Discriminated unions** — use typed state machines instead of scattered booleans
- **Named exports only** — no default exports except Vite entry points
- **Path alias** — import via `@/` instead of deep relative paths

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Production build
npm run typecheck  # TypeScript validation
npm run lint       # ESLint
```

## Environment Variables

Copy `.env` and adjust if needed:

```
VITE_API_BASE=https://9n5gr7w7tc.execute-api.us-east-1.amazonaws.com/dev
VITE_Q_BUSINESS_URL=https://7li6kpf6.chat.qbusiness.us-east-1.on.aws/
```

## Reference

The original single-file prototype is preserved as `index (3).html` for behavior reference.
