# Amiro Tech Solutions Website

A production-ready foundation for a premium software and AI solutions website built with Vite, React, and TypeScript.

## Project structure

- src/app: application entry points and top-level app composition
- src/components: reusable UI components
- src/data: structured website content
- src/pages: page-level route components
- src/routes: route selection and metadata handling
- src/styles: global theme and base styles

## Scripts

- npm run dev: start the Vite development server
- npm run build: build the production bundle
- npm run lint: run ESLint
- npm run format: format the codebase with Prettier

## 2026 redesign notes

- Design system: `src/styles/base.css` (tokens + shared components), `layout.css`, `sections.css`, `pages.css`, `chat.css`. Fonts are self-hosted via Fontsource (no external requests).
- Logo: `src/components/brand/Logo.tsx` (live component) and `public/amiro-*.svg` (standalone files, text outlined).
- **Amiro AI assistant**: `src/components/chat/`. Works out of the box using the site's own content (`chatKnowledge.ts`; edit answers there).
  To use a real LLM: set `VITE_CHAT_API=true` at build time and `ANTHROPIC_API_KEY` (optional `CHAT_MODEL`) on the server; endpoint is `api/chat.js`. Add a rate-limit rule for `/api/chat` before going live.
- Any button can open the assistant with `openChat()` from `components/chat/ChatWidget`.
