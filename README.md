# WESTTRON Engineering CMS

Premier indigenous oil & gas engineering services platform for Nigeria's energy sector. Built with Next.js 15, Prisma, Better Auth, and Cloudinary.

## 🏗️ Architecture Overview

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Database:** Neon PostgreSQL (Serverless, pooled connections)
- **ORM:** Prisma 6 (schema-first, type-safe queries)
- **Authentication:** Better Auth (email/password, session-based, Edge-compatible middleware)
- **File Storage:** Cloudinary (auto-optimized image uploads)
- **Email:** Resend (contact form enquiries)
- **Hosting:** Vercel (auto-deploy on push, edge runtime)
- **Styling:** Tailwind CSS v4 + Lucide Icons + Framer Motion animations
- **Audit System:** Immutable append-only audit log for all admin actions

## 📁 Project Structure

westtron-web/
├── prisma/
│ ├── schema.prisma # Database schema (source of truth)
│ ├── seed.ts # Initial data (services, projects, certs)
│ └── register-admin.ts # Admin user creation (DO NOT COMMIT)
├── src/
│ ├── app/
│ │ ├── (public)/ # Public-facing pages (Home, About, Services, etc.)
│ │ ├── (admin)/ # Protected admin dashboard + CMS
│ │ ├── api/ # API routes (auth, contact, cloudinary test)
│ │ └── login/ # Admin authentication page
│ ├── components/ # Reusable UI (animations, mobile nav, forms)
│ ├── lib/ # Core utilities
│ │ ├── auth.ts # Better Auth server config
│ │ ├── auth-client.ts # Client-side auth instance
│ │ ├── audit.ts # Immutable audit recorder + ctx mapper
│ │ ├── cloudinary.ts # Image upload helper
│ │ ├── prisma.ts # Singleton Prisma client
│ │ └── session.ts # Admin session resolver + IP/UA extraction
│ └── middleware.ts # Edge-safe auth guard (cookie-only check)
├── .env # Local environment variables (gitignored)
├── tailwind.config.ts # Theme tokens (primary, accent, fonts)
└── package.json

## 🚀 Getting Started (New Developer Onboarding)

### Prerequisites

- Node.js ≥ 20.x
- npm ≥ 10.x
- Git
- A Neon PostgreSQL account (free tier sufficient)
- A Cloudinary account (free tier sufficient)
- A Resend account (free tier: 100 emails/day)
- A Vercel account (free tier sufficient)

### Step 1: Clone & Install

```bash
git clone https://github.com/Issyone02/westtron-web.git
cd westtron-web
npm install



Create .env from the template below. Never commit this file.
cp .env.example .env



Variable
Source
Notes
DATABASE_URL
Neon Dashboard → Connection Details → Pooled
Must include ?sslmode=require
BETTER_AUTH_URL
Your deployment URL
http://localhost:3000 for dev; https://westtron-web.vercel.app for prod
NEXT_PUBLIC_APP_URL
Same as above
Used by client-side auth fallback
BETTER_AUTH_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
64-char hex string
CLOUDINARY_CLOUD_NAME
Cloudinary Dashboard → Account Details
e.g., ydtb2i538x
CLOUDINARY_API_KEY
Cloudinary Dashboard → Account Details
Numeric key
CLOUDINARY_API_SECRET
Cloudinary Dashboard → Account Details
Click "Reveal" to copy
RESEND_API_KEY
Resend Dashboard → API Keys
Starts with re_
EMAIL_FROM
Verified sender in Resend
Must be verified domain or onboarding@resend.dev
EMAIL_TO
Recipient for contact enquiries
e.g., westtronengrltd@gmail.com




# Push schema to Neon (creates all tables)
npm run db:push

# Seed initial content (8 services, 7 projects, 4 certificates)
npm run db:seed

# Create admin user (sets password hash in DB)
npm run db:register



⚠️ Security Note: prisma/register-admin.ts contains a hardcoded default password. This file is gitignored. For production/client handoff, generate a new password locally and update via Prisma Studio or a temporary local script. Never commit credentials.


Step 4: Start Development Server
npm run dev


Open http://localhost:3000. Admin login: admin@westtron-engineering.com.ng / password set during db:register.
🌐 Production Deployment
Vercel Setup
Push main branch to GitHub — Vercel auto-deploys.
In Vercel → Settings → Environment Variables, add all vars from Step 2 (Production environment).
Set Build Command to: npm run vercel-build (auto-syncs schema on every deploy).
Domain: Add westtron-engineering.com.ng in Vercel → Domains, then configure DNS per Vercel's instructions.
Schema Sync Strategy
Every production deploy runs prisma db push --skip-generate before next build. This ensures the live database always matches the committed schema. Never run db push manually against production unless debugging — let the CI handle it.
🔐 Security Model
Authentication
Better Auth with Argon2 password hashing
Session cookies: secure: true, sameSite: lax, httpOnly: true
Middleware uses Edge-runtime cookie check only (no DB call on Edge)
Full session validation happens in requireAdmin() on each protected page (Node runtime)
Audit Logging (Immutable)
Every admin action (login, CRUD, toggle) is recorded via recordAudit()
Table has no update/delete paths in application code
Logs include: who, when, what, target, IP, user-agent
Viewer at /dashboard/audit is read-only by design
Secrets Management
All secrets stored in Vercel Environment Variables (encrypted at rest)
.env files are gitignored
No credentials in source code, commit history, or build artifacts
Cloudinary API keys rotated via Cloudinary dashboard if compromised
🧪 Testing Checklist Before Launch
npm run build passes locally with zero errors
Contact form sends email via Resend (verify domain if using custom @westtron-engineering.com.ng)
Admin login works on production URL
Image upload succeeds (Cloudinary → DB → public render)
Gallery page loads (even if empty)
Audit Logs records an action after performing any CMS operation
Certificate expiry agenda shows correct warnings
Calendar highlights days with activity and filters correctly
Mobile bottom nav works on iOS Safari + Android Chrome
Turnstile enabled on contact form (if configured)

```
