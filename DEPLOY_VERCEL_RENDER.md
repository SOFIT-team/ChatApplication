# Deploy Guide (Vercel + Render + Supabase)

This project is configured for:

- Frontend: Vercel (free)
- Backend: Render Web Service (free)
- Database: Supabase Postgres (free)

## 1. Deploy backend on Render

1. Push this repo to GitHub.
2. In Render, create `New +` -> `Web Service`.
3. Connect your repo and select:
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/api/health`

Set backend environment variables in Render:

- `PORT=10000`
- `DATABASE_URL=<your supabase pooler connection string>`
- `PGSSL=require`
- `JWT_SECRET=<strong random secret>`
- `JWT_EXPIRES_IN=7d`
- `CLIENT_URL=https://<your-vercel-domain>.vercel.app`
- `CLIENT_URLS=https://<your-vercel-domain>.vercel.app`
- `FRONTEND_URL=https://<your-vercel-domain>.vercel.app`

After deploy, confirm:

- `https://<your-render-service>.onrender.com/api/health` returns `ok`

## 2. Deploy frontend on Vercel

1. Create `New Project` in Vercel from this repo.
2. Keep framework auto-detected as Vite.
3. Add frontend environment variables:
- `VITE_API_BASE=https://<your-render-service>.onrender.com/api`
- `VITE_SOCKET_URL=https://<your-render-service>.onrender.com`

Then deploy.

## 3. Update backend CORS once Vercel URL is final

If Vercel gives a different production domain, update Render env:

- `CLIENT_URL`
- `CLIENT_URLS`
- `FRONTEND_URL`

Redeploy backend.

## 4. Verify end-to-end

1. Open your Vercel frontend URL.
2. Login with your app credentials.
3. Send a message and confirm realtime updates.
4. Upload one file and open it.

## 5. Important free-plan notes

- Render free services may sleep (cold start delay).
- Local `server/uploads` is not durable storage on cloud deployments.
- For reliable uploads in production, migrate files to Supabase Storage (recommended).
