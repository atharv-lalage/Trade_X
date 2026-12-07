# TradeX Deployment Guide

This guide describes one deployment setup: the Express API on Render and the two Create React App applications on Vercel. Provider plans and dashboard labels can change; use the equivalent settings if you choose other hosts.

## 1. Configure the environment

Deployment URL, CORS, and cookie support are already implemented in the code. Configure the following values in the hosting providers; do not replace localhost URLs in source files.

### Backend environment

Set these in the backend service:

| Variable | Value |
|---|---|
| `MONGO_URL` | MongoDB connection string |
| `TOKEN_KEY` | Strong, private JWT signing secret |
| `NODE_ENV` | `production` |
| `FRONTEND_URL` | Exact deployed frontend origin, without a trailing slash |
| `DASHBOARD_URL` | Exact deployed dashboard origin, without a trailing slash |

`FRONTEND_URL` and `DASHBOARD_URL` accept comma-separated origins. The backend uses them for both HTTP CORS and Socket.io CORS. `PORT` is supplied by Render; the application defaults to `3002` when it is not set.

With `NODE_ENV=production`, authentication cookies use `secure: true` and `sameSite: "none"`. Use HTTPS for the API and both React apps. Some browsers or privacy settings may block cross-site cookies; test sign-in in the browsers you intend to support.

### React app build environment

Set these variables separately for each Vercel project. Create React App embeds `REACT_APP_*` values at build time, so changing a value requires a new build/deployment.

| Project | Variable | Value |
|---|---|---|
| Frontend | `REACT_APP_API_URL` | Backend origin, without a trailing slash |
| Frontend | `REACT_APP_DASHBOARD_URL` | Dashboard origin |
| Dashboard | `REACT_APP_API_URL` | Backend origin, without a trailing slash |
| Dashboard | `REACT_APP_FRONTEND_URL` | Frontend origin |

For local development, the apps default to `http://localhost:3002` for the backend, `http://localhost:3001` for the dashboard, and `http://localhost:3000` for the frontend.

## 2. Deploy the backend to Render

1. Create a Render **Web Service** connected to this GitHub repository.
2. Set **Root Directory** to `backend`.
3. Use **Build Command** `npm install`.
4. Use **Start Command** `node index.js`.
5. Add the backend environment variables above. The frontend and dashboard origins can be filled in after those apps are deployed.
6. Deploy the service and copy its HTTPS origin, for example `https://tradex-backend.onrender.com`.

The backend connects to MongoDB before starting and can start without a database connection for market-data routes. Authentication and portfolio routes require a working MongoDB connection.

## 3. Deploy the frontend to Vercel

1. Create a Vercel project connected to the repository.
2. Set **Root Directory** to `frontend` and framework to **Create React App** (if prompted).
3. Set `REACT_APP_API_URL` to the Render backend origin.
4. Set `REACT_APP_DASHBOARD_URL` to the dashboard's expected Vercel origin.
5. Deploy and copy the frontend origin, for example `https://tradex-home.vercel.app`.

## 4. Deploy the dashboard to Vercel

1. Create another Vercel project connected to the same repository.
2. Set **Root Directory** to `dashboard` and framework to **Create React App** (if prompted).
3. Set `REACT_APP_API_URL` to the Render backend origin.
4. Set `REACT_APP_FRONTEND_URL` to the frontend origin.
5. Deploy and copy the dashboard origin, for example `https://tradex-dashboard.vercel.app`.

## 5. Finish CORS configuration and redeploy

In the Render service's environment settings, set:

- `FRONTEND_URL` to the exact frontend origin.
- `DASHBOARD_URL` to the exact dashboard origin.
- `NODE_ENV` to `production`.

Save the changes and allow Render to restart the backend. If the frontend or dashboard origins change, update these values and redeploy/restart the backend. If a React app's API or cross-app URL changes, rebuild that Vercel project with the new variable.

## 6. Verify the deployment

1. Open the frontend and create an account or sign in.
2. Open the dashboard and check that authentication is retained.
3. Confirm market data loads and the Socket.io connection indicator reports a connection.
4. Test logout and verify that the session ends.
5. If authentication fails, check the exact CORS origins, HTTPS, `NODE_ENV`, cookie behavior in the browser, and that both React apps use the correct backend origin.

Yahoo Finance is an external dependency and may be unavailable or return unusable quotes. In that case the backend returns marked mock quotes, and order placement is disabled/rejected until real quote data is available. These are simulated trades; the application does not place orders with an exchange.
