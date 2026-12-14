# ग्राम पंचायत पटना – Digital Village Portal (Next.js)

Official bilingual (**हिन्दी & English**) Digital Village Website and Admin Management Portal for **Gram Panchayat Patna**, Block Barhalganj, District Gorakhpur, Uttar Pradesh (PIN 273402).

## Features
- **Bilingual (`next-intl`)**: Full Hindi (`/hi`, default) and English (`/en`) routing and centralized dictionaries (`messages/hi.json`, `messages/en.json`).
- **Complete Public Pages**: Home, About Village, Gram Panchayat, Development Works, Government Schemes, Meetings & Notices, Photo & Video Gallery (with lightbox & category filters), Education, Temples & Places, Citizen Services (online complaints + tracking ID), Important Government Links, and Contact Us.
- **PostgreSQL + Prisma Schema**: 20 normalized models in `prisma/schema.prisma` + `prisma/seed.ts`.
- **Admin Portal (`/admin`)**: JWT cookie authentication, bilingual dashboard, full CRUD for Notices, Meetings, Development Projects, Media Uploads (`/api/upload`), and Citizen Complaint status management.
- **Privacy & Verification**: Citizen mobile numbers and private complaint details are never exposed on public endpoints.

## Setup Instructions
1. Copy `.env.example` to `.env` and configure `DATABASE_URL` and `JWT_SECRET`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Generate Prisma Client, run migrations, and seed:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```
4. Start development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   npm run start
   ```
