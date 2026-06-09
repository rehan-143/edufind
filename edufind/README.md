# EduFind 🎓

A full-stack college discovery platform that helps students explore, compare, and shortlist colleges in India — built with Next.js 14, TypeScript, and a modern data stack.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS |
| State Management | Zustand |
| ORM | Prisma 7 |
| Database | Neon PostgreSQL (serverless) |
| Authentication | NextAuth.js v5 (Google OAuth) |

---

## Features

- **College Discovery** — Browse and search colleges with filters for location, stream, fees, and rankings
- **Detailed College Pages** — In-depth info on courses, placements, facilities, and admission criteria
- **Shortlist & Compare** — Save colleges and compare them side by side
- **Google OAuth Login** — One-click sign-in with NextAuth.js and Google provider
- **Persistent User Data** — Shortlists and preferences saved to a serverless PostgreSQL database via Prisma

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Neon](https://neon.tech) PostgreSQL database
- A Google OAuth app (Client ID + Secret from [Google Cloud Console](https://console.cloud.google.com))

### 1. Clone the repository

```bash
git clone https://github.com/your-username/edufind.git
cd edufind
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root:

```env
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
DIRECT_URL="postgresql://user:password@host/dbname?sslmode=require"

# NextAuth
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

> Generate `NEXTAUTH_SECRET` with: `openssl rand -base64 32`

### 4. Push the database schema

```bash
npx prisma generate
npx prisma db push
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
edufind/
├── app/
│   ├── (auth)/              # Login / register routes
│   ├── colleges/            # College listing & detail pages
│   ├── dashboard/           # User dashboard & shortlist
│   ├── api/
│   │   ├── auth/            # NextAuth route handlers
│   │   └── ...              # Other API endpoints
│   ├── layout.tsx
│   └── page.tsx
├── components/              # Reusable UI components
├── lib/
│   ├── prisma.ts            # Prisma client singleton
│   ├── auth.ts              # NextAuth config
│   └── store/               # Zustand stores
├── prisma/
│   └── schema.prisma        # Database schema
├── public/
└── types/                   # Shared TypeScript types
```

---

## Database Schema (Overview)

```prisma
model User {
  id        String   @id @default(cuid())
  name      String?
  email     String   @unique
  image     String?
  accounts  Account[]
  sessions  Session[]
  shortlist Shortlist[]
}

model College {
  id        String   @id @default(cuid())
  name      String
  location  String
  stream    String[]
  ranking   Int?
  fees      Int?
  shortlist Shortlist[]
}

model Shortlist {
  id        String  @id @default(cuid())
  userId    String
  collegeId String
  user      User    @relation(fields: [userId], references: [id])
  college   College @relation(fields: [collegeId], references: [id])
}
```

---

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma DB GUI
npx prisma db push   # Sync schema to database
```

---

## Deployment

This project is optimized for deployment on **Vercel**:

1. Push to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add all environment variables from `.env` in the Vercel dashboard
4. Deploy — Vercel auto-detects Next.js

> Make sure to use the `DIRECT_URL` alongside `DATABASE_URL` for Prisma with Neon on serverless environments.

---

## Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you'd like to change.

---

## License

[MIT](LICENSE)