@echo off
start cmd /k "cd backend && npm install && npx prisma generate && npx prisma migrate dev --name init && npm run dev"
timeout /t 2 /nobreak >nul
start cmd /k "cd frontend && npm install && npm run dev"
