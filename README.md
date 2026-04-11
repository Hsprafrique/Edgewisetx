# edgewisetx

**Where communities live, grow, and connect.**

Live at → [edgewisetx.live](https://edgewisetx.live)

---

## Tech Stack

- **Frontend** — React 18, Vite, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend** — Supabase (Postgres + Auth + Storage)
- **Auth** — Google OAuth, GitHub OAuth, Email/Password
- **Deploy** — Vercel

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/edgewisetx.git
cd edgewisetx
npm install
```

### 2. Create a Supabase project

1. Go to [app.supabase.com](https://app.supabase.com) and create a new project
2. In the SQL Editor, paste and run the contents of `supabase/schema.sql`
3. Go to **Authentication → Providers** and enable:
   - **Google** (add your Google OAuth Client ID + Secret)
   - **GitHub** (add your GitHub OAuth App Client ID + Secret)

### 3. Set up environment variables

```bash
cp .env.example .env
```

Fill in:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Find these in Supabase → **Project Settings → API**.

### 4. Configure OAuth redirect URLs

In Supabase → **Authentication → URL Configuration**, add:

```
https://edgewisetx.live/auth/callback
http://localhost:5173/auth/callback
```

Add the same in your Google Cloud Console and GitHub OAuth App settings.

### 5. Run locally

```bash
npm run dev
```

---

## Deployment (Vercel)

1. Push to GitHub (`edgewisetx` repo)
2. Import repo in [vercel.com](https://vercel.com)
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy → connect `edgewisetx.live` in Vercel's Domains settings

Build command: `npm run build` | Output directory: `dist`

---

## Database Tables

| Table | Description |
|---|---|
| `jobs` | Job listings posted by authenticated users |
| `blog_posts` | Blog content (admin-created, published flag) |
| `startups` | Spotlight listings with voting & boosting |
| `communities` | Community listings |
| `contact_messages` | Contact form submissions |

---

## Contributing

Pull requests welcome. Open an issue first for major changes.

---

© 2025 edgewisetx — Built by Sam Ivere (HSPR Technologies)
