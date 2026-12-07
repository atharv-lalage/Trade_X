# TradeX — Technical Documentation

## 1. Project Overview

**TradeX** is a full-stack stock trading simulation platform built on the MERN stack. It allows users to create an account, view Indian stock market quotes (NSE/BSE), execute simulated buy/sell orders, and manage their portfolio — all through a modern, responsive web interface. When Yahoo Finance quotes are unavailable, the backend uses mock quotes.

### What Makes This Project Stand Out
- Uses Yahoo Finance for stock and index quotes, with **marked mock quotes as a fallback** when the provider is unavailable.
- **Socket.io updates** broadcast indices and a fixed set of stock quotes to connected clients every 15 seconds.
- **Secure cookie-based authentication** (httpOnly JWT cookies) that works seamlessly across two separate React applications running on different ports.
- **Joi request-body validation** on signup, login, and order creation.
- Proper **weighted average cost calculation** when buying the same stock multiple times.
- **Simulated Buy & Sell flow** with holding-quantity validation; order placement is blocked when only mock market data is available.

---

## 2. Architecture

```
┌─────────────────────┐     ┌─────────────────────┐
│   Frontend (React)  │     │   Dashboard (React)  │
│   Port 3000         │     │   Port 3001          │
│                     │     │                      │
│  Landing Page       │     │  Watchlist, Holdings  │
│  Signup / Login     │     │  Orders, Positions    │
│  About, Pricing     │     │  Funds, Charts        │
└────────┬────────────┘     └────────┬─────────────┘
         │  HTTP + Cookies           │  HTTP + Cookies
         │                           │  WebSocket (Socket.io)
         └───────────┬───────────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │   Backend (Express)   │
         │   Port 3002           │
         │                       │
         │  REST API             │
         │  Socket.io Server     │
         │  JWT Auth             │
         │  Joi Validation       │
         └───────────┬───────────┘
                     │
          ┌──────────┴──────────┐
          ▼                     ▼
  ┌──────────────┐    ┌─────────────────┐
  │   MongoDB    │    │  Yahoo Finance  │
  │   Atlas      │    │  API (External) │
  │              │    │                 │
  │  Users       │    │  Live Quotes    │
  │  Holdings    │    │  NIFTY / SENSEX │
  │  Orders      │    │  Stock Search   │
  │  Positions   │    │                 │
  └──────────────┘    └─────────────────┘
```

### Why Three Separate Applications?
The project is split into three independent applications:
1. **Frontend (Port 3000)**: The public-facing marketing website. Anyone can visit it. Contains the home page, about, pricing, support, and the signup/login flow.
2. **Dashboard (Port 3001)**: The private, authenticated trading interface. Only logged-in users can access it. Contains the watchlist, portfolio, order execution, and real-time market data.
3. **Backend (Port 3002)**: The API server that serves both the frontend and the dashboard. Handles authentication, database operations, Yahoo Finance integration, and Socket.io broadcasting.

This separation mirrors how real companies build products — e.g., Zerodha has a public website (zerodha.com) and a separate trading app (Kite). It also demonstrates the ability to share authentication state across different origins using secure cookies.

---

## 3. Tech Stack Breakdown

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend UI | React.js 18 | Component-based UI rendering |
| Routing | React Router v7 (frontend), v6 (dashboard) | SPA navigation without page reloads |
| HTTP Client | Axios | API requests with `withCredentials` for cookie support |
| Real-Time | Socket.io Client | WebSocket connection for live market data |
| Charts | Chart.js + react-chartjs-2 | Portfolio visualization (Doughnut, Bar charts) |
| UI Library | Material UI (MUI) | Icons, tooltips, and pre-built components |
| Server | Express.js 5 | REST API framework |
| Real-Time Server | Socket.io | WebSocket server for broadcasting market data |
| Database | MongoDB Atlas + Mongoose | Cloud-hosted NoSQL database with ODM |
| Auth | JWT + bcryptjs | Token-based authentication with password hashing |
| Validation | Joi | Request-body validation for signup, login, and order creation |
| Market Data | yahoo-finance2 v3 | Yahoo Finance quotes and search, with mock quote fallback for quote failures |

---

## 4. Key Features — Deep Dive

### 4.1 Authentication System

**Flow:**
```
User submits login form
        │
        ▼
Frontend sends POST /login with { email, password }
        │
        ▼
Joi middleware validates email format + password exists
        │  (rejects with 400 if invalid)
        ▼
AuthController checks email exists in MongoDB
        │
        ▼
bcrypt.compare() verifies password against hashed version
        │
        ▼
JWT token created with userId, set as httpOnly cookie
        │
        ▼
Cookie automatically sent with every future request
```

**Why httpOnly Cookies instead of localStorage?**
- `httpOnly` cookies **cannot be accessed by JavaScript** (`document.cookie` won't return it), which prevents XSS (Cross-Site Scripting) attacks from stealing tokens.
- `localStorage` tokens are vulnerable — any injected script can read `localStorage.getItem("token")` and steal the user's session.
- In development, cookies use `sameSite: "lax"` and work across localhost ports. In production (`NODE_ENV=production`), cookies use `sameSite: "none"` and `secure: true` so the separately hosted apps can send credentials over HTTPS.

**Design Rationale:** *httpOnly cookies were selected over localStorage for JWT storage because localStorage is accessible to any client-side JavaScript, exposing it to XSS vulnerabilities. httpOnly cookies are hidden from client-side JS and automatically attached to matching cross-origin requests, simplifying authentication header management.*

---

### 4.2 Real-Time Data with Socket.io

**How it works:**

```
Backend (Server)                          Dashboard (Client)
      │                                        │
      │  ┌─ Every 15 seconds ──────────┐       │
      │  │                              │       │
      │  │  Fetch NIFTY 50 + SENSEX    │       │
      │  │  Fetch 10 stock prices      │       │
      │  │                              │       │
      │  └──────────────────────────────┘       │
      │                                        │
      ├──── io.emit("indicesUpdate") ──────────►│  TopBar updates
      │                                        │
      ├──── io.emit("stocksUpdate") ───────────►│  WatchList updates
      │                                        │
      │  On new client connection:              │
      ├──── broadcastMarketData() ─────────────►│  Immediate data
      │                                        │
```

The backend fetches index quotes and a fixed list of ten stock quotes from Yahoo Finance every 15 seconds, then broadcasts the results to connected clients over Socket.io. It also broadcasts immediately when a client connects. This removes repeated market-data HTTP requests from the dashboard, but the backend still polls the external quote provider on that interval.

If a quote request fails or returns unusable data, the backend supplies a fluctuating mock quote and marks it with `isMockData: true`. The dashboard displays a market-data-unavailable warning and disables order placement for that quote.

**WebSocket behavior:**
- A persistent Socket.io connection delivers `indicesUpdate` and `stocksUpdate` events.
- Updates are broadcast to all connected clients; they are not personalized by user or watchlist.
- The server broadcasts on a fixed 15-second interval, regardless of whether prices changed.
- Connection status indicator (green/red dot) shows users the live state.

**Design Rationale:** *Socket.io keeps the dashboard from polling the backend for market updates. The backend still polls Yahoo Finance every 15 seconds and broadcasts each batch to all connected clients.*

---

### 4.3 Order Execution & Portfolio Management

**Buy Flow:**
```
User clicks "Buy" on RELIANCE.NS (Qty: 5, Price: ₹1,436)
        │
        ▼
Joi validates: symbol exists, qty > 0, price > 0, mode = BUY
        │
        ▼
JWT cookie verified → userId extracted
        │
        ▼
Backend checks that the current quote is not mock data
        │
        ▼
Order saved to MongoDB: { userId, symbol, name, qty, price, mode: "BUY" }
        │
        ▼
Check if user already holds RELIANCE.NS
        │
   ┌────┴────┐
   │         │
  Yes        No
   │         │
   ▼         ▼
Update:    Create:
Weighted   { symbol: "RELIANCE.NS",
Average      qty: 5,
Calculation  avg: 1436 }
```

**Weighted Average Cost Formula:**
When a user buys the same stock again, the average cost is recalculated:
```
newAvg = (existingAvg × existingQty + newPrice × newQty) / (existingQty + newQty)
```

**Example:**
- First buy: 5 shares of RELIANCE at ₹1,436 → avg = ₹1,436
- Second buy: 3 shares of RELIANCE at ₹1,500 → avg = (1436×5 + 1500×3) / (5+3) = **₹1,460**

**Sell Flow:**
```
User clicks "Sell" on a holding (Holdings page or Watchlist)
        │
        ▼
SellActionWindow opens (red-themed modal)
        │
        ▼
Fetches live market price + user's current holding qty
        │
        ▼
User enters quantity to sell (defaults to full holding)
        │
        ▼
Client-side validation: qty ≤ holdingQty, qty > 0
        │
        ▼
Joi validates: symbol, qty (positive int), price (positive), mode = SELL
        │
        ▼
Backend checks holdings: does user own enough shares?
        │
   ┌────┴────┐
   │         │
  qty > 0   qty = 0
   │         │
   ▼         ▼
 Update:   Delete:
 Reduce    Remove holding
 qty       from database
```

**Two Ways to Sell:**
1. **From Watchlist** — Hover over a stock → click the red "Sell" button.
2. **From Holdings Page** — Each holding row has a red "Sell" button for quick exit.

**Context Provider Architecture:**
The `GeneralContextProvider` wraps the entire dashboard (WatchList + all Routes), exposing `openBuyWindow()` and `openSellWindow()` to any child component via React's Context API. Opening one window automatically closes the other.

```
<GeneralContextProvider>        ← Provides buy/sell window controls
  <WatchList />                 ← ✅ Can open Buy & Sell
  <div className="content">
    <Holdings />                ← ✅ Can open Sell
    <Orders />                  ← ✅ Inside context
    <Funds />                   ← ✅ Inside context
  </div>
  {isBuyWindowOpen && <BuyActionWindow />}
  {isSellWindowOpen && <SellActionWindow />}
</GeneralContextProvider>
```

The dashboard initializes the order price from a quote, but the price field is editable. The backend validates that the submitted price is positive and that market data is available; it does not compare the submitted price with the current quote. Orders are simulated and do not execute on an exchange.

**Design Rationale:** *The transaction engine uses weighted average cost accounting. Sell quantities are checked in the UI and again against the user's holdings on the server, while React Context manages global execution modal state.*

---

### 4.4 Joi Request Validation

**Why Joi?**
Manual validation (`if (!email || !password)`) is:
- Error-prone and inconsistent.
- Hard to maintain across multiple routes.
- Doesn't provide detailed, user-friendly error messages.

**How it's implemented:**
```javascript
// Define the schema once
const orderSchema = Joi.object({
  symbol: Joi.string().trim().uppercase().required(),
  qty: Joi.number().integer().positive().min(1).required(),
  price: Joi.number().positive().required(),
  mode: Joi.string().valid("BUY", "SELL").required(),
});

// Use as middleware — one line in the route
app.post("/newOrder", validate(orderSchema), async (req, res) => {
  // req.body is guaranteed to be clean and valid here
});
```

**What it catches:**
| Input | Error Message |
|-------|--------------|
| `qty: -5` | "Quantity must be greater than 0" |
| `qty: 2.5` | "Quantity must be a whole number" |
| `mode: "EXCHANGE"` | "Mode must be either BUY or SELL" |
| `email: "notanemail"` | "Please provide a valid email address" |
| `password: "ab"` | "Password must be at least 6 characters" |
| Unknown fields | Automatically stripped (security) |

Joi is applied to the signup, login, and order request bodies. Other endpoints, including market-data reads, do not pass through this Joi middleware.

**Design Rationale:** *The validation middleware rejects invalid request bodies and strips unknown body fields on the routes where it is enabled. This should not be read as validation on every API endpoint or as a substitute for authorization checks.*

---

### 4.5 Live Price Enrichment

When the dashboard requests holdings (`GET /allHoldings`), the backend doesn't just return the static data from MongoDB. It:

1. Fetches the user's holdings from the database (symbol, qty, avg cost).
2. Requests a quote for each stock through the backend quote helper. If Yahoo Finance is unavailable, the helper returns a marked mock quote.
3. Calculates P&L, net change %, and day change % dynamically.
4. Returns the enriched data to the frontend. Consequently, displayed P&L can be based on mock prices while the provider is unavailable.

Prices are not stored in the holdings collection; the page calculates P&L from the quote returned for each request.

---

## 5. Database Schema Design

```
┌──────────────┐       ┌──────────────────┐
│    Users     │       │    Holdings      │
├──────────────┤       ├──────────────────┤
│ _id          │◄──────│ userId (ref)     │
│ email        │       │ symbol           │
│ username     │       │ name             │
│ password     │       │ qty              │
│ createdAt    │       │ avg              │
└──────────────┘       │ createdAt        │
       │               └──────────────────┘
       │
       │               ┌──────────────────┐
       ├───────────────►│    Orders        │
       │               ├──────────────────┤
       │               │ userId (ref)     │
       │               │ symbol           │
       │               │ name             │
       │               │ qty              │
       │               │ price            │
       │               │ mode (BUY/SELL)  │
       │               │ status           │
       │               │ createdAt        │
       │               └──────────────────┘
       │
       │               ┌──────────────────┐
       └───────────────►│   Positions     │
                       ├──────────────────┤
                       │ userId (ref)     │
                       │ symbol           │
                       │ name             │
                       │ product (MIS/CNC)│
                       │ qty              │
                       │ avg              │
                       │ createdAt        │
                       └──────────────────┘
```

**Key Design Decision:** All collections have a `userId` field referencing the User collection. This ensures **data isolation** — User A can never see User B's holdings or orders. This is achieved using a compound unique index:
```javascript
HoldingsSchema.index({ userId: 1, symbol: 1 }, { unique: true });
```
This also prevents duplicate holdings — a user can only have one holding entry per stock symbol.

---

## 6. API Endpoints

### Authentication
| Method | Endpoint | Middleware | Description |
|--------|----------|------------|-------------|
| POST | `/signup` | `validate(signupSchema)` | Create account + set JWT cookie |
| POST | `/login` | `validate(loginSchema)` | Verify credentials + set JWT cookie |
| POST | `/logout` | — | Clear JWT cookie |
| GET | `/verify` | — | Check if JWT cookie is valid |

### Market Data
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/quote/:symbol` | Get a quote for one stock; response includes `isMockData` |
| GET | `/api/quotes?symbols=X,Y` | Get quotes for multiple stocks; each result includes `isMockData` |
| GET | `/api/indices` | Get NIFTY 50 and SENSEX quotes |
| GET | `/api/search?q=tata` | Search for stocks by name/symbol |

### Portfolio (Requires Authentication)
| Method | Endpoint | Middleware | Description |
|--------|----------|------------|-------------|
| GET | `/allHoldings` | JWT cookie | Get user's holdings enriched with quotes (which may be mock) |
| GET | `/allPositions` | JWT cookie | Get user's positions enriched with quotes (which may be mock) |
| GET | `/allOrders` | JWT cookie | Get user's order history |
| POST | `/newOrder` | JWT cookie + `validate(orderSchema)` | Execute a buy/sell order |

### WebSocket Events
| Event | Direction | Data |
|-------|-----------|------|
| `indicesUpdate` | Server → Client | `{ nifty: {...}, sensex: {...} }` |
| `stocksUpdate` | Server → Client | `[{ symbol, name, price, change, ... }]` |

---

## 7. Security Measures

| Threat | Protection |
|--------|-----------|
| XSS (token theft) | `httpOnly: true` cookie — JS cannot access the token |
| CSRF | Development cookies use `sameSite: "lax"`; production cross-site cookies use `sameSite: "none"` with `secure: true`. No CSRF-token middleware is configured. |
| Password cracking | Passwords are hashed with `bcryptjs` |
| Request-body integrity | Joi validates signup, login, and order bodies and strips unknown fields on those routes |
| Unauthorized portfolio access | Portfolio queries are scoped to the `userId` extracted from the JWT |
| CORS abuse | CORS allows localhost origins plus origins configured through `FRONTEND_URL` and `DASHBOARD_URL` |

---

## 8. Technical FAQ & Architectural Trade-offs

**Q: Why did you choose MongoDB over SQL for this project?**
> Stock portfolios have a flexible schema — different stocks have different attributes. MongoDB's document model lets me store and query user-specific data efficiently. The compound index `{ userId, symbol }` gives me fast lookups for "does this user already hold this stock?" — which is critical for the buy/sell flow.

**Q: How does authentication work across two different React apps?**
> In development, both apps use localhost on different ports, and Axios sends cookies with `withCredentials: true`. In production, the backend sets `secure: true` and `sameSite: "none"` when `NODE_ENV=production`; the frontend origins must also be configured in the backend CORS allowlist.

**Q: What happens if the Yahoo Finance API goes down?**
> Quote requests use `Promise.allSettled()` for groups of symbols. The shared quote helper returns mock data when Yahoo Finance fails, and marks the quote with `isMockData`. Holdings and positions can therefore be enriched using mock prices; the order endpoint rejects trades when its quote is mock.

**Q: How would you scale this for production?**
> 1. Replace the backend's 15-second Yahoo Finance polling with a proper market data feed.
> 2. Add Redis for caching frequently requested stock prices.
> 3. Use Socket.io rooms to send each user only the stocks they're watching (currently broadcasts everything).
> 4. Deploy the three apps behind an Nginx reverse proxy on a single domain with path-based routing.
> 5. Add explicit CSRF protection appropriate for the production cookie configuration.

**Q: Why Socket.io instead of Server-Sent Events (SSE)?**
> Socket.io provides bidirectional communication — right now I only push data, but if I add features like "alert me when RELIANCE crosses ₹1,500", the client would need to send messages to the server too. Socket.io also handles reconnection, fallback to polling, and room-based broadcasting out of the box.

---

## 9. Key Technical Accomplishments

- Built a **full-stack MERN trading simulation** that retrieves Yahoo Finance stock and index quotes and falls back to marked mock quotes when the provider is unavailable.
- Implemented **Socket.io market-data delivery**: the backend polls Yahoo Finance every 15 seconds and broadcasts quote updates to connected clients.
- Designed a **secure, cross-origin authentication system** using JWT stored in httpOnly cookies with bcrypt password hashing, supporting seamless session sharing across two independent React applications.
- Built a **Joi-powered validation middleware** for signup, login, and order request bodies.
- Engineered a **dynamic portfolio view** that enriches holdings with fetched quotes (which may be mock data during provider outages) and calculates P&L using weighted average cost methodology.
- Developed **user-scoped database schemas** with compound unique indexes in MongoDB, ensuring complete data isolation between users.
- Implemented a **complete Buy & Sell trading flow** with dual entry points (watchlist and holdings table), client-server holding validation, and React Context-based modal state management.

---

## 10. Running the Project

```bash
# Terminal 1 — Backend (must start first)
cd backend
npm install
npm start                 # Runs on http://localhost:3002

# Terminal 2 — Frontend Landing Page
cd frontend
npm install
npm start                 # Runs on http://localhost:3000

# Terminal 3 — Trading Dashboard
cd dashboard
npm install
npm start                 # Runs on http://localhost:3001
```

### Environment Variables (backend/.env)
```
MONGO_URL=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret_key
PORT=3002
```

### Optional React App Environment Variables
Set these when the local URLs differ from the defaults, or when building for deployment:

```env
# frontend
REACT_APP_API_URL=http://localhost:3002
REACT_APP_DASHBOARD_URL=http://localhost:3001

# dashboard
REACT_APP_API_URL=http://localhost:3002
REACT_APP_FRONTEND_URL=http://localhost:3000
```

In production, also set backend `NODE_ENV=production`, `FRONTEND_URL`, and `DASHBOARD_URL`. See the [deployment guide](./DEPLOYMENT_GUIDE.md).
