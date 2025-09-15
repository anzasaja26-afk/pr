# Backend added to your frontend project

What's included:
- backend/ (Express + sqlite3) with routes for auth, beneficiaries, and food parcels.
- backend_adapters/ has example adapter JS files (admin-login.adapter.js, admin-register.adapter.js) you can use to switch frontend to the server-backed auth.
- data.sqlite will be created automatically on first run.

How to run locally:
1. Install Node.js (v18+). Open a terminal and run:
   cd backend
   npm install
   npm start
2. Open http://localhost:3000 - your frontend will be served and the API available under /api/*

Notes:
- Your current frontend uses localStorage for auth and data. To use the server-backed routes, replace the original `admin-login.js` and `admin-register.js` with the adapters in `backend_adapters/` (or include them after the originals).
- I kept the frontend files untouched; adapters let you switch gradually.

If you want, I can automatically replace the login/register scripts inside the HTML files so your app uses the server immediately — tell me and I'll do it now.
