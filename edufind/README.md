# EduFind 🎓

A full-stack college discovery platform that helps students explore, compare, and shortlist colleges in India. Enter your JEE Advanced rank to see which IIT branches you can get, or ask the built-in AI chatbot.

**Live site:** add your Vercel link here

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State Management | Zustand |
| ORM | Prisma 7 |
| Database | Neon PostgreSQL (serverless) |
| Authentication | NextAuth.js (Google OAuth) |
| AI Chatbot | Google Gemini API (`@google/genai`) |

---

## Features

- **College Discovery** — Browse and search 29 colleges, including all 23 IITs, with filters for type, state, fees, and ratings
- **JoSAA 2026 Cutoffs** — Final-round closing ranks for every IIT branch by category (OPEN, EWS, OBC-NCL, SC, ST), with a gender-neutral / female-only toggle on each college page
- **Rank Predictor** — Enter your JEE Advanced rank, category, and gender to see the IIT branches you can likely get, with a rough chance estimate
- **AI Chatbot** — A chat bubble on every page that suggests IIT branches from your rank and answers follow-up questions, using the same cutoff data as the predictor
- **Detailed College Pages** — Overview, courses, cutoffs, placements, and reviews
- **Compare Colleges** — Compare colleges side by side
- **Saved Colleges** — Save colleges to your account, stored in the database
- **Google OAuth Login** — One-click sign-in with NextAuth.js

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Neon](https://neon.tech) PostgreSQL database
- A Google OAuth app (Client ID + Secret from [Google Cloud Console](https://console.cloud.google.com))
- A free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey) (for the chatbot)

### 1. Clone the repository

```bash
git clone https://github.com/rehan-143/edufind.git
cd edufind/edufind
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root (never commit it):

```env
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"

# NextAuth
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Chatbot (Google Gemini)
GEMINI_API_KEY="your-gemini-api-key"
GEMINI_MODEL="your-gemini-model-id"
```

> Generate `NEXTAUTH_SECRET` with: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`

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
├── prisma/
│   └── schema.prisma        # Database schema
├── scripts/
│   └── build-cutoffs.js     # Converts JoSAA CSV into src/data/iitCutoffs.ts
├── data-raw/
│   └── iit-2026.csv         # Raw JoSAA 2026 opening/closing ranks (IITs)
└── src/
    ├── app/
    │   ├── api/             # Auth, saved colleges, and chat API routes
    │   ├── colleges/        # College listing & detail pages
    │   ├── predictor/       # Rank predictor
    │   ├── chat/            # Full-page chatbot
    │   ├── compare/
    │   ├── saved/
    │   └── layout.tsx
    ├── components/          # UI components (colleges, chat, compare, layout)
    ├── data/                # colleges.ts and iitCutoffs.ts
    ├── hooks/
    ├── lib/                 # Auth, Prisma client, predictIit.ts
    ├── store/               # Zustand stores
    ├── styles/
    └── types/
```

---

## Database Schema (Overview)

```prisma
model User {
  id            String         @id @default(cuid())
  name          String?
  email         String         @unique
  image         String?
  accounts      Account[]
  sessions      Session[]
  savedColleges SavedCollege[]
}

model SavedCollege {
  id        String   @id @default(cuid())
  userId    String
  collegeId Int
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([userId, collegeId])
}
```

The schema also has the standard NextAuth `Account`, `Session`, and `VerificationToken` models. College details and cutoffs live in `src/data/`, not in the database.

---

## Updating the Cutoff Data

1. On the JoSAA opening and closing rank page, pick the year, the last round, and Institute Type IIT, then save the table as `data-raw/iit-2026.csv`.
2. Run `node scripts/build-cutoffs.js`. It rewrites `src/data/iitCutoffs.ts`.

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

## Data Accuracy

- Closing ranks come from the official JoSAA 2026 final-round data. They change every year and are only a guide, so always confirm on [josaa.nic.in](https://josaa.nic.in).
- IIT Bombay's placement figures come from its official 2023-24 placement report. Placement, package, rating, and fee values for the other colleges are approximate and labeled as such in the app.
- The chatbot only has data for IITs and can make mistakes, so double-check anything important.

---

## Deployment

This project is optimized for deployment on **Vercel**:

1. Push to GitHub
2. Import the repo on [vercel.com](https://vercel.com) (set the Root Directory to `edufind` if the app sits in a subfolder)
3. Add all environment variables from `.env.local` in the Vercel dashboard
4. Deploy — Vercel auto-detects Next.js

---

## Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you'd like to change.

---

## License

[MIT](LICENSE)