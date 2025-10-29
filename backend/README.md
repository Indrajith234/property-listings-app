# Backend - Property App (Express + Prisma + PostgreSQL)

## Setup
1. Copy `.env.example` to `.env` and set your DATABASE_URL (postgres user, password, host, port, db).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run migration to create tables:
   ```bash
   npx prisma migrate dev --name init
   ```
5. Seed sample data (optional):
   ```bash
   node prisma/seed.js
   ```
6. Start dev server:
   ```bash
   npm run dev
   ```
API will be available at `http://localhost:4000/api/properties`.
