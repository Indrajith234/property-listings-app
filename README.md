■ Property App — Full Stack Real Estate Platform 
A modern Property Listing Web App built using React, Node.js, Express, and PostgreSQL (with Prisma ORM). This app allows users to browse, add, and manage properties with a clean UI and a robust backend API. 
■ Tech Stack 
Frontend: 
- React + Vite 
- Tailwind CSS 
- Axios for API calls 
Backend: 
- Node.js + Express.js 
- PostgreSQL (via Prisma ORM) 
- CORS + dotenv for environment setup 
 ■ Features 
   ■ Add, view, update, and delete property listings 
   ■ Filter and search properties easily 
   ■ Responsive UI (mobile + desktop) 
   ■ RESTful API with JSON responses 
   ■ Fully deployed using Render (Backend) and Vercel (Frontend) 
 ■ Setup Instructions 
   1.Clone the Repository 
   git clone https://github.com/YOUR_USERNAME/property-app-modern.git 
   cd property-app-modern
  
   2.Setup Backend 
   cd backend 
   npm install 
   npx prisma generate 
   npm run dev 
   Create .env: 
   DATABASE_URL=postgresql://postgres:password@localhost:5432/realestate_db?schema=public PORT=4000
  
   3.Setup Frontend 
   cd ../frontend 
   npm install 
   npm run dev 
   Create .env: 
   VITE_API_BASE=http://localhost:4000
■ Deployment 
   - Backend: Render 
   - Frontend: Vercel 
   CORS Setup: 
   app.use(cors({ origin: ['https://your-frontend.vercel.app'], methods: ['GET', 'POST', 'PUT', 'DELETE
■ Future Enhancements 
   - User authentication (JWT) 
   - Image upload for properties 
   - Admin dashboard 
   - Cloud database (Neon / Supabase) 
■ Author 
  Jithu 
  ■  officiallyindrajith@gmail.com 
  ■  https://www.linkedin.com/in/indrajithparthasarathy 
  ■  If you like this project, please give it a star on GitHub !

■ LinkedIn or Portfolio Link 
■ If you like this project, please give it a star on GitHub!
