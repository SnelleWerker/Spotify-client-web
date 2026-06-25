# Spotify Tracker — Vercel + Neon

Next.js version of the Spotify subscription tracker, deployable on **Vercel** with a **Neon** PostgreSQL database.

The original PHP version remains in the parent folder for XAMPP.

---

## Folder structure

```
web/
├── app/                  → pages (dashboard, users, accounts, reset)
├── components/           → Nav, SearchBar, etc.
├── lib/                    → db, queries, payment logic, server actions
├── database.neon.sql       → PostgreSQL schema + sample data
├── .env.example
└── package.json
```

---

## 1. Set up Neon database

1. Create a project at [neon.tech](https://neon.tech)
2. Open the **SQL Editor**
3. Paste and run the contents of `database.neon.sql`
4. Copy your connection string (use the **pooled** connection string for Vercel)

It looks like:

```
postgresql://user:password@ep-xxxx.region.aws.neon.tech/neondb?sslmode=require
```

---

## 2. Run locally

```bash
cd web
npm install
```

Create `.env.local`:

```
DATABASE_URL=your_neon_connection_string_here
```

Start the dev server:

```bash
npm run dev
```

Open **http://localhost:3000**

---

## 3. Deploy to Vercel

### Option A — Vercel dashboard

1. Push the `web` folder to GitHub (or the whole repo)
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Set **Root Directory** to `web`
4. Add environment variable:
   - `DATABASE_URL` = your Neon connection string
5. Click **Deploy**

### Option B — Vercel CLI

```bash
cd web
npm i -g vercel
vercel
```

When prompted, add `DATABASE_URL`.

---

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |

---

## Features (same as PHP version)

- Dashboard with stats, reminders, payment status colors
- Search by name/username (case-insensitive)
- Scrollable table with sticky header
- Collapsible reminders
- Users CRUD (max 5 per account)
- Accounts CRUD
- Mark paid checkbox on dashboard
- Reset all payments page

---

## Tech stack

- **Next.js 15** (App Router, Server Actions)
- **Neon** (`@neondatabase/serverless`)
- **TypeScript**
- Same CSS/UI as the PHP version

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `DATABASE_URL is not set` | Add env var in Vercel project settings or `.env.local` |
| Build fails on Vercel | Ensure root directory is set to `web` |
| DB connection error | Use Neon **pooled** connection string; check `?sslmode=require` |
| Empty dashboard | Run `database.neon.sql` in Neon SQL editor |
| Slow first load | Neon free tier cold-starts after idle — normal |

---

## PHP vs Next.js

| | PHP (`/`) | Next.js (`/web`) |
|--|-----------|----------------|
| Host | XAMPP, shared hosting | Vercel |
| Database | MySQL | Neon (PostgreSQL) |
| Setup | Copy to htdocs | `npm install` + env var |

Both apps share the same features and UI.
