# Black Limitless Network

Marketing + membership/partner application site for **Black Limitless Network**.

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
   - `https://www.blacklimitless.com`
   - `https://blacklimitless.com`

## Pages

| Page | Purpose |
|------|---------|
| `index.html` | Landing |
| `register.html` / `membership.html` / `join.html` / `contact.html` | Member applications |
| `Partner.html` | Partner applications |
| `Termsofservice.html` | Privacy & terms |
