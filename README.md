# Black Limitless Network

Marketing + membership/partner application site for **Black Limitless Network**.

## Deploy on Vercel

1. Import [BenedictUkwenya/black-limitless-network](https://github.com/BenedictUkwenya/black-limitless-network) in Vercel.
2. Framework Preset: **Other** (or leave blank). `vercel.json` disables install/build and serves the repo root.
3. Deploy. Invite links work at `/ref/YOURCODE` (rewritten to `ref.html`).
4. Optional: add custom domain `www.blacklimitless.com` / `blacklimitless.com` in Vercel → Domains, then point DNS to Vercel.
5. Add your Vercel URL(s) to backend `ALLOWED_ORIGINS`.

## Run locally

```bash
npm install
npm run dev
```

Opens Vite (usually http://localhost:5173).

## Backend sync

Forms post to the Vault backend:

`POST https://vault-backend-rho.vercel.app/api/network/apply`

Local override (browser console or before `js/bln-api.js`):

```html
<script>window.BLN_API_URL = 'http://localhost:3000/api';</script>
```

## Required backend setup

1. Run SQL migration: `vault-backend/supabase/migrations/023_network_applications.sql`
2. Deploy backend with `/api/network` routes
3. Set Vercel `ALLOWED_ORIGINS` to include:
   - `http://localhost:5173`
   - your Vercel production URL
   - `https://www.blacklimitless.com`
   - `https://blacklimitless.com`

## Pages

| Page | Purpose |
|------|---------|
| `index.html` | Landing |
| `ref.html` | Referral invite landing (`/ref/:code`) |
| `register.html` / `membership.html` / `join.html` / `contact.html` | Member applications |
| `Partner.html` | Partner applications |
| `Termsofservice.html` | Privacy & terms |
