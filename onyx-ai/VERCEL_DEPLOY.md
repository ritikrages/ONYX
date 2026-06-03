# Vercel deployment (onyx-ai)

## 1) Repo root for Vercel
This project should be configured with **Root Directory = `onyx-ai/`**.

## 2) Framework / build settings
- Framework preset: **Next.js**
- Build command: `pnpm build`
- Install command (if Vercel prompts): `pnpm install`

## 3) Required environment variables (Vercel -> Project Settings -> Environment Variables)
Server-side (NOT `NEXT_PUBLIC_`):
- `OPENAI_API_KEY` (required)

Optional:
- `OPENAI_MODEL` (optional; app defaults to `gpt-4o-mini`)

## 4) Deploy
1. Vercel -> **Add New Project**
2. Import from your Git repository (your selected option)
3. Ensure Root Directory is `onyx-ai/`
4. Add env vars from section 3
5. Deploy

## 5) Quick validation after deploy
- Frontend loads: visit `/`
- API health: test `/api/chat` (must have `OPENAI_API_KEY`)

## Notes / pitfalls
- The code uses `process.env.OPENAI_API_KEY` inside Next.js route handlers, so missing env vars will cause `/api/chat` to fail at runtime.

