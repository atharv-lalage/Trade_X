# TradeX 📈

TradeX is a modern, full-stack stock trading platform that allows users to manage their portfolios, track real-time stock market data, and execute simulated trades seamlessly.

## 📚 Documentation & System Design

- 📄 [**Full Technical Architecture Document**](./TECHNICAL_DOCUMENT.md) — System architecture, httpOnly JWT security, Socket.io real-time engine, weighted average cost formulas, Joi schema validation, and technical FAQ.
- 🚀 [**Cloud Deployment Guide**](./DEPLOYMENT_GUIDE.md) — Step-by-step instructions for deploying to Render (Backend) and Vercel (Frontend & Dashboard) with cross-origin cookie setup.

## 🚀 Features

- **Market Data and WebSocket Updates**: Yahoo Finance quotes for stocks and indices are broadcast to the dashboard via **Socket.io** every 15 seconds. If Yahoo Finance is unavailable, the backend falls back to mock quotes; stock quote responses identify mock data, and orders are paused until real quotes are available.
- **Secure Authentication**: JWT-based authentication system with secure HTTP-only cookies and bcrypt password hashing.
- **Request Validation**: **Joi** validates signup, login, and order request bodies.
- **Dynamic Dashboard**:
  - **Watchlist**: Search and add live stocks to your watchlist with real-time price updates.
  - **Buy & Sell**: Place simulated orders from the watchlist or Holdings page using a quoted price, with server-side market-data availability and holding-quantity checks. The submitted price is not revalidated against a fresh quote by the backend.
  - **Holdings & Positions**: Tracks investments and calculates margins and P&L using returned market quotes, which may be mock prices while Yahoo Finance is unavailable.
  - **Funds**: Dynamic margin and balance calculations based on your actual portfolio.
- **Modern UI/UX**: Responsive and sleek React-based user interfaces for both the main landing page and the trading dashboard.

## 🛠️ Tech Stack

### Frontend
- **React.js** (Frontend Landing Page & Trading Dashboard)
- **Socket.io Client** for real-time WebSocket data
- **React Router** for seamless navigation
- **Axios** for API requests
- **Chart.js** for visual portfolio analytics

### Backend
- **Node.js & Express.js**
- **Socket.io** for real-time market data broadcasting
- **MongoDB & Mongoose** (Database & User-scoped Schemas)
- **yahoo-finance2** (Yahoo Finance quotes, with a mock-data fallback when unavailable)
- **Joi** for request validation
- **JSON Web Tokens (JWT)** for Authentication

## 📂 Project Structure

The project is divided into three main applications:
1. `backend/`: The Express backend server that manages the database, API endpoints, and authentication.
2. `frontend/`: The public-facing landing page where users can learn about TradeX, view pricing, and log in or sign up.
3. `dashboard/`: The secure, authenticated trading dashboard for active users to manage their portfolio.

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- A [MongoDB](https://www.mongodb.com/) cluster (or local instance)

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd TradeX
```

### 2. Setup the Backend
```bash
cd backend
npm install
```
- Create a `.env` file inside the `backend` directory with the following variables:
  ```env
  MONGO_URL=your_mongodb_connection_string
  TOKEN_KEY=your_super_secret_jwt_key
  PORT=3002
  ```
- Start the backend server:
  ```bash
  npm start
  ```

### 3. Setup the Frontend (Landing Page)
Open a new terminal window:
```bash
cd frontend
npm install
npm start
```
*The frontend will run on `http://localhost:3000`*

### 4. Setup the Dashboard
Open a third terminal window:
```bash
cd dashboard
npm install
npm start
```
*The dashboard will run on `http://localhost:3001`*

For local development, the React apps default to the local backend and their respective local app URLs. To use different URLs, set these Create React App variables before building or starting the apps:

- `frontend`: `REACT_APP_API_URL`, `REACT_APP_DASHBOARD_URL`
- `dashboard`: `REACT_APP_API_URL`, `REACT_APP_FRONTEND_URL`

For production, also configure the backend's `FRONTEND_URL` and `DASHBOARD_URL` for CORS. See the [deployment guide](./DEPLOYMENT_GUIDE.md) for the full setup.

## 💡 How to Use
1. Start all three servers as detailed above.
2. Visit `http://localhost:3000` and click on **Sign up for free** to create an account.
3. Once logged in, click **Dashboard** in the navigation bar.
4. Search for an NSE/BSE stock (e.g., `RELIANCE.NS`, `TCS.NS`) and add it to your watchlist.
5. Hover over a stock and click **Buy** to purchase shares at live market price.
6. Navigate to the **Holdings** page to see your portfolio with real-time P&L.
7. Click the **Sell** button on any holding to sell shares — or use the Sell button in the watchlist.
