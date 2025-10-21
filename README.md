# Uskribe App (Render-ready)

## Quick Start
1. Copy `.env.example` → `.env` and fill values.
2. Install: `npm i`
3. DB: `npx prisma migrate dev --name init`
4. Seed: `npm run seed`
5. Dev: `npm run dev`

## Deploy (Render)
- Build: `npm install && npx prisma generate && npm run build`
- Start: `npm start`
- After first deploy: `npx prisma migrate deploy && node -e "import('./prisma/seed.ts').then(()=>console.log('Seeded'))"`

## Endpoints
- `/pricing` → Checkout
- `/account` → Manage + cancel
- `/catalog` → Top 20 + search
- Webhook: `/api/webhooks/stripe` (Node runtime; raw body)
