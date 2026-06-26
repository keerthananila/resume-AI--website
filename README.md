# ResumeAI Pro 🚀

**AI-Powered Resume & Portfolio Builder** — Build ATS-optimized resumes and stunning portfolio websites powered by GPT-4o.

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma-2D3748)](https://prisma.io)

---

## ✨ Features

### 🤖 AI Features (GPT-4o-mini)
- Resume Summary Generation
- ATS Score Checker (0–100 with detailed feedback)
- AI Keyword Suggestions per job title
- Skill Gap Analysis with course recommendations
- AI Cover Letter Generator
- AI Portfolio Content Generator

### 📄 Resume Builder
- 5 professional templates: Modern, Professional, Minimal, Corporate, Creative
- Live preview with instant rendering
- Drag-and-drop section ordering
- Custom fonts (8 options) & accent colors (10 options)
- PDF download + Print support
- All sections: Personal, Summary, Experience, Education, Skills, Projects, Certifications, Achievements

### 🌐 Portfolio Builder
- 5 themes: Dark, Light, Gradient, Glassmorphism, Developer
- AI content generation (hero, about, projects, SEO)
- Custom URL slug (`/p/your-name`)
- One-click publish/unpublish
- Real-time live preview

### 📊 Analytics
- Portfolio view tracking
- Download & contact request counts
- 7-day view trend chart
- AI usage breakdown (pie chart)
- Per-portfolio performance comparison

### 🛡️ Admin Dashboard
- Full user management table with search
- Platform-wide stats
- AI token usage monitoring
- Subscription plan distribution

### 🔐 Authentication
- Email + Password signup/login
- Google OAuth
- Forgot Password / Reset Password flow
- JWT sessions with protected routes

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, Server Components) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS + Framer Motion |
| Auth | NextAuth.js v4 |
| ORM | Prisma + PostgreSQL |
| AI | OpenAI GPT-4o-mini |
| Charts | Recharts |
| PDF | jsPDF + html2canvas |
| Deployment | Vercel |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/resumeai-pro.git
cd resumeai-pro
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# PostgreSQL (use Supabase, Neon, or local)
DATABASE_URL="postgresql://user:password@host:5432/resumeai_pro"

# NextAuth
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth (console.cloud.google.com)
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"

# OpenAI (platform.openai.com)
OPENAI_API_KEY="sk-..."
```

### 3. Database Setup

```bash
npm run db:migrate     # Run migrations
npm run db:seed        # Create templates + admin user
```

**Default Admin:** `admin@resumeai.pro` / `Admin@123456`

### 4. Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Production Deployment (Vercel)

```bash
npm install -g vercel
vercel login
vercel --prod
```

Set environment variables in **Vercel Dashboard → Settings → Environment Variables**.

> **Tip:** Use [Neon](https://neon.tech) or [Supabase](https://supabase.com) for free PostgreSQL hosting.

---

## 🗂️ Project Structure

```
resumeai-pro/
├── app/
│   ├── (auth)/                    # Auth pages (login, register, forgot-password)
│   ├── (dashboard)/               # Protected dashboard
│   │   ├── dashboard/             # Overview with stats & recent items
│   │   ├── resume/                # Resume list + builder ([id] edit, new)
│   │   ├── portfolio/             # Portfolio list + builder ([id] edit, new)
│   │   ├── analytics/             # Analytics with recharts
│   │   ├── admin/                 # Admin panel (ADMIN role only)
│   │   └── settings/             # User profile + subscription
│   ├── api/
│   │   ├── auth/                  # NextAuth + register + forgot/reset password
│   │   ├── resumes/               # CRUD (GET, POST, [id]: GET/PUT/DELETE)
│   │   ├── portfolios/            # CRUD + public lookup
│   │   ├── ai/                    # resume, ats, cover-letter, keywords, skill-gap, portfolio
│   │   ├── analytics/[portfolioId]# View tracking
│   │   ├── admin/                 # users, analytics (ADMIN only)
│   │   └── user/profile/          # Profile update
│   ├── p/[slug]/                  # Public portfolio pages (SEO-ready)
│   ├── not-found.tsx              # Custom 404
│   ├── global-error.tsx           # Error boundary
│   ├── sitemap.ts                 # Auto sitemap
│   └── robots.ts                  # Robots.txt
├── components/
│   ├── dashboard/                 # sidebar, header, overview, analytics, admin, settings
│   ├── resume/                    # resume-builder, resume-preview (5 templates), resumes-list
│   └── portfolio/                 # portfolio-builder (AI gen + live preview), portfolios-list
├── lib/
│   ├── auth.ts                    # NextAuth config (Google + Credentials)
│   ├── openai.ts                  # 6 AI helper functions
│   ├── prisma.ts                  # Prisma singleton
│   ├── rate-limit.ts              # In-memory rate limiter
│   └── utils.ts                   # cn(), generateSlug(), constants
├── prisma/
│   ├── schema.prisma              # Full schema (8 models)
│   └── seed.ts                    # Seeds templates + admin user
├── types/
│   └── next-auth.d.ts             # Session type augmentation
├── middleware.ts                   # Route protection
├── vercel.json                     # Vercel deployment config
└── .env.example                    # Environment template
```

---

## 🗄️ Database Schema

| Model | Description |
|-------|-------------|
| `User` | Auth + profile, role (USER/ADMIN) |
| `Account` | OAuth provider links |
| `Session` | JWT sessions |
| `VerificationToken` | Password reset tokens |
| `Resume` | Full resume data (JSON sections) |
| `Portfolio` | Full portfolio data (JSON sections) |
| `Template` | Resume template metadata |
| `Analytics` | Per-portfolio event tracking |
| `Subscription` | Plan (FREE/PRO/ENTERPRISE) |
| `AIUsage` | Token usage tracking per user |

---

## 🎨 Resume Templates

| Template | Style |
|----------|-------|
| **Modern** | Colored header line, pill skill tags |
| **Professional** | Two-column with skill progress bars |
| **Minimal** | Ultra-clean, typography-first |
| **Corporate** | Traditional formal format |
| **Creative** | Gradient accents, bold typography |

## 🌐 Portfolio Themes

| Theme | Style |
|-------|-------|
| **Dark** | Deep `#080B14` with indigo accents |
| **Light** | Clean white, professional |
| **Gradient** | Deep purple-to-indigo gradient |
| **Glassmorphism** | Frosted glass panels on dark navy |
| **Developer** | GitHub-inspired `#0d1117` green |

---

## 🔒 Security

- Passwords hashed with bcrypt (12 rounds)
- JWT tokens with NEXTAUTH_SECRET
- Route-level middleware protection
- Role-based access control (USER / ADMIN)
- In-memory rate limiting on AI endpoints
- Email enumeration prevention on forgot-password

---

## 📄 License

MIT © ResumeAI Pro
