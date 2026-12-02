westtron-web/
├── prisma/
│ ├── schema.prisma # Complete DB schema with all entities
│ ├── seed.ts # Verified WESTTRON content from PDF
│ └── migrations/
├── src/
│ ├── app/ # Next.js App Router
│ │ ├── (public)/ # Public-facing pages
│ │ │ ├── page.tsx # Homepage (Mobile-First)
│ │ │ ├── services/
│ │ │ ├── projects/
│ │ │ ├── contact/
│ │ │ └── layout.tsx # Bottom Nav + Header
│ │ ├── (admin)/ # CMS Dashboard
│ │ │ ├── dashboard/
│ │ │ ├── services/
│ │ │ ├── projects/
│ │ │ └── layout.tsx # Admin Sidebar + Auth Guard
│ │ ├── api/ # Server Actions & API Routes
│ │ ├── auth/ # Better Auth routes
│ │ ├── globals.css # Tailwind + Mobile Base Styles
│ │ └── layout.tsx # Root Layout (Fonts, Metadata)
│ ├── components/
│ │ ├── ui/ # shadcn/ui primitives
│ │ ├── mobile/ # BottomNav, SafeArea, TouchUtils
│ │ ├── sections/ # Hero, ServicesGrid, ProjectCard
│ │ └── forms/ # ContactForm, TurnstileWidget
│ ├── lib/
│ │ ├── auth.ts # Better Auth config + RBAC
│ │ ├── db.ts # Prisma client singleton
│ │ ├── cloudinary.ts # Image upload/optimization
│ │ ├── email.ts # Resend transactional emails
│ │ └── utils.ts # Formatters, validators
│ └── types/ # TypeScript interfaces
├── public/
│ ├── images/ # Static assets (logo, permits)
│ └── fonts/ # Inter + Jakarta Sans (preloaded)
├── .env.local # Environment variables template
├── tailwind.config.ts # Mobile breakpoints + brand colors
├── next.config.mjs # Security headers + image domains
└── package.json
