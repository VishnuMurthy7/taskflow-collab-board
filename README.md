# TaskFlow — Real-Time Collaborative Project Manager
**Code A Nova | Full Stack Development | Approved Internship Brief**

TaskFlow is a MERN Kanban starter. Teams can register, create boards, manage columns and tasks, drag tasks between columns, and receive board-scoped Socket.io updates.

## Technology
- React 18 + Vite + Tailwind CSS
- dnd-kit drag and drop
- Node.js + Express
- MongoDB Atlas + Mongoose
- Socket.io board rooms
- JWT in httpOnly cookies; Passport strategy scaffolding
- Zustand state store
- Jest + Supertest test scaffold

## Requirements
- Node.js 20+
- MongoDB Atlas database (recommended) or local MongoDB replica set
- VS Code

## 1. Configure backend
Open a VS Code terminal in this project:
```powershell
cd server
Copy-Item .env.example .env
npm install
```
Edit `server/.env`. Set `MONGODB_URI` to your MongoDB Atlas connection string and replace `JWT_SECRET` with a long random secret.
```powershell
npm run dev
```
Backend: http://localhost:5000
Health check: http://localhost:5000/health

## 2. Configure frontend
Open a second terminal:
```powershell
cd client
Copy-Item .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## 3. Try the application
1. Register a new account.
2. Create a board.
3. Add columns and tasks.
4. Open the same board in another browser tab and log in as a second user.
5. Move or create tasks; board members currently connected to that board receive Socket.io updates.

## MongoDB transactions
Task movement uses a Mongoose session transaction. MongoDB transactions require a replica set. MongoDB Atlas supports this; a standalone local MongoDB server does not. If using local MongoDB, configure a single-node replica set before testing task moves.

## API overview
- POST `/api/auth/register`, POST `/api/auth/login`, POST `/api/auth/logout`, GET `/api/auth/me`
- GET/POST `/api/boards`
- GET `/api/boards/:boardId`
- POST `/api/boards/:boardId/columns`, PATCH/DELETE `/api/columns/:columnId`
- POST `/api/columns/:columnId/tasks`, PATCH/DELETE `/api/tasks/:taskId`
- PATCH `/api/tasks/:taskId/move`
- Socket.io events: `board:join`, `board:leave`, `task:created`, `task:updated`, `task:moved`, `task:deleted`, `column:updated`, `column:deleted`, `user:joined`

## Deployment
- Frontend: Vercel, root `client`, build `npm run build`, output `dist`.
- Backend: Render, root `server`, build `npm install`, start `npm start`.
- Database: MongoDB Atlas.
Set production `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `COOKIE_SECURE=true`, and HTTPS. Configure the Vercel URL in backend CORS.

## Important limitations to finish before final submission
This is an educational starter, not a fully hardened production product. The included Passport local/JWT strategy scaffolding is not yet wired as an alternate login flow; the REST auth endpoints use bcrypt + JWT directly. Board membership/invitations and shareable links, presence UI, dark mode, robust conflict resolution, full Jest/Supertest coverage, and production security review are extension tasks. Do not claim these are complete until implemented and tested.
