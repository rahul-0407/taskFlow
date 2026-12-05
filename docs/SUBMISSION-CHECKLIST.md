# TaskFlow Submission Checklist

Do not check off deployment, live verification, or screenshot items until you have personally executed and verified them against the deployed URLs.

## Local Build & Automated Checks
- [ ] Backend tests passed (`bun run --filter @taskflow/backend test` — re-run after final cookie/env edits)
- [x] Frontend unit tests passed (`21` passed across `6` files via `bun test`)
- [x] Workspace typecheck passed (`bun run check-types` — `6/6` packages)
- [x] Frontend production build passed (`bun run --filter @taskflow/web build`)
- [x] Backend production build passed (`bun run --filter @taskflow/backend build`)

## Browser & Responsive Verification
- [ ] Browser E2E journey verified
- [ ] Responsive UI manually checked (`1440px`, `768px`, `375px`)

## Production Deployment (Neon + Render + Vercel)
- [ ] Production database migrated safely (`bun run db:deploy`)
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] Backend health endpoint works (`GET /api/health` returns `200`)

## Live Functional Verification
- [ ] Live signup works
- [ ] Live login works
- [ ] Live logout works
- [ ] Task CRUD works
- [ ] Timer works (start, stop, reload persistence, single active timer per user)
- [ ] Time Logs work
- [ ] Calendar works
- [ ] Analytics works
- [ ] Settings works

## Submission Package
- [ ] Screenshots added to `docs/screenshots/`
- [ ] `README.md` contains the actual live URL
- [ ] GitHub repository pushed
- [ ] No secrets committed (`.env` files excluded, only `.env.example` committed)
- [ ] Submission links ready
