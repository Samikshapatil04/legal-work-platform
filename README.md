# Legal Hero Section — Next.js 14

Replication of the "Legal Work Platform" floating hero section from the Round-1 assignment.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (arbitrary values, dark mode via `class`)
- **Framer Motion** — floating animations, entrance animations, hover effects
- **Lucide React** — icons
- **Plus Jakarta Sans** — Google Font

## Features
- ✅ Split layout: text left, floating pills right
- ✅ Responsive (mobile stacks gracefully)
- ✅ Reusable `FloatingCard` component with `color`, `rotation`, `icon`, `label` props
- ✅ `PortalCard` variant for the John Doe message card
- ✅ Background blob shapes with blur
- ✅ 🌙 Dark Mode toggle (persisted in localStorage)
- ✅ ✨ Floating animations (per-card, staggered)
- ✅ ⚡ Entrance animations with Framer Motion (staggered fade-in-up)
- ✅ Hover scale + shadow effects on all cards

---

## 🚀 Run Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Start dev server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📤 Push to GitHub

```bash
# Inside the project folder
git init
git add .
git commit -m "feat: legal hero section with dark mode and animations"

# Create a repo on GitHub (github.com → New repository → copy the URL)
git remote add origin https://github.com/YOUR_USERNAME/legal-hero.git
git branch -M main
git push -u origin main
```

---

## ▲ Deploy to Vercel (Recommended)

**Option A — Via Vercel CLI:**
```bash
npm i -g vercel
vercel
# Follow prompts: link to existing project or create new
# For production:
vercel --prod
```

**Option B — Via Vercel Dashboard (easiest):**
1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo
3. Framework auto-detected as **Next.js** — click **Deploy**
4. Done! You'll get a live URL like `https://legal-hero.vercel.app`

> **Why Vercel?** Yes, Vercel is the best option for Next.js — it's made by the same team, has zero-config deploys, automatic HTTPS, CDN, and preview URLs for every push.

---

## Project Structure

```
legal-hero/
├── app/
│   ├── globals.css        # Tailwind base + CSS variables (light/dark)
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/
│   ├── FloatingCard.tsx   # Reusable pill card component
│   ├── PortalCard.tsx     # Variant: John Doe message card
│   ├── HeroSection.tsx    # Full hero layout
│   └── ThemeToggle.tsx    # Light/Dark mode button
├── tailwind.config.ts
├── next.config.js
└── package.json
```
