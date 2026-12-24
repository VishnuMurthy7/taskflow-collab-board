# Deployment
Frontend: Vercel, root directory `client`, build `npm run build`, output `dist`.
Backend: Render, root directory `server`, build `npm install`, start `npm start`.
Database: MongoDB Atlas. Add backend env vars `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (Vercel URL), `NODE_ENV=production`, `COOKIE_SECURE=true`. Set frontend `VITE_API_URL` to Render backend URL. Enable HTTPS and verify credentialed CORS/cookie settings in production.
