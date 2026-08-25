
<h1 align="center">💸 Ledger Vault</h1>


<p align="center">
	<a href="https://ledger-vault.onrender.com/" target="_blank">
		<img alt="Live Backend" src="https://img.shields.io/badge/Live%20Backend-Render-46E3B7?style=for-the-badge" />
	</a>
	<img src="https://img.shields.io/badge/Status-Production-success?style=for-the-badge"/>
	<img alt="Node" src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
	<img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
	<img alt="Express" src="https://img.shields.io/badge/Express.js-API-111111?style=for-the-badge&logo=express&logoColor=white" />
	<img alt="JWT" src="https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
</p>

Ledger Vault is a secure backend for account management, balance tracking, and money transfer workflows built with Node.js, Express, and MongoDB.

It supports:

- 🔐 Register, login, and logout with JWT auth
- 🏦 Creating and listing user accounts
- 📊 Getting balances from immutable ledger entries
- 💳 Creating transfers with idempotency protection
- 🧪 A system-user endpoint for initial-funds credit
- ✉️ Email notifications for registration and transactions

> This repository contains the backend only.

---

## Live URL 🌍

- Live Backend URL: https://ledger-vault.onrender.com/
- Local API URL: http://localhost:3000

The backend is deployed on Render, so the production API is available from the link above.

---

## Architecture 🧠

```mermaid
flowchart LR
	U[Client / Frontend] --> A[Express App]
	A --> R1[Auth Routes]
	A --> R2[Account Routes]
	A --> R3[Transaction Routes]
	R1 --> C1[Auth Controller]
	R2 --> C2[Account Controller]
	R3 --> C3[Transaction Controller]
	C1 --> M1[User Model]
	C2 --> M2[Account Model]
	C3 --> M3[Transaction + Ledger Models]
	C1 --> S1[Email Service]
	C3 --> S1
	C1 --> DB[(MongoDB)]
	C2 --> DB
	C3 --> DB
```

## Features ✨

- User Registration & Login
- JWT Authentication
- Secure Protected Routes
- Create Multiple Accounts
- Ledger-based Balance Calculation
- Money Transfers
- Idempotent Transactions
- Email Notifications
- MongoDB Atlas Integration
- Production Deployment on Render

### Core flow

- `server.js` loads environment variables, connects to MongoDB, and starts the HTTP server.
- `src/app.js` registers middleware and mounts route groups.
- Controllers handle request validation and business rules.
- Mongoose models store users, accounts, transactions, ledger entries, and blacklisted tokens.
- JWT is used for authentication, and protected routes read the token from either cookies or the `Authorization` header.

---

## Tech Stack ⚙️

### Backend Core 🧩

- Node.js for the runtime and server execution.
- Express for routing, middleware handling, and API orchestration.
- MongoDB for persistent storage of users, accounts, transactions, ledger entries, and blacklisted tokens.
- Mongoose for schema modeling, validation, and database abstraction.

### Authentication & Security 🔐

- JWT for stateless authentication.
- Cookie parser for cookie-based token transport.
- Token blacklist collection for logout invalidation.

### Business Services 💼

- Nodemailer for registration and transaction emails.
- Idempotency handling for safe repeated transfer requests.
- Ledger-based balance computation for consistent account totals.

### Deployment 🚀

- Backend deployed on Render
- MongoDB hosted on MongoDB Atlas
---

## Project Structure 📁

```text
Backend/
├─ server.js
├─ package.json
└─ src/
	 ├─ app.js
	 ├─ config/
	 │  └─ db.js
	 ├─ controllers/
	 │  ├─ account.controller.js
	 │  ├─ auth.controller.js
	 │  └─ transaction.controller.js
	 ├─ middleware/
	 │  └─ auth.middleware.js
	 ├─ models/
	 │  ├─ account.model.js
	 │  ├─ blackList.model.js
	 │  ├─ ledger.model.js
	 │  ├─ transaction.model.js
	 │  └─ user.model.js
	 ├─ routes/
	 │  ├─ account.routes.js
	 │  ├─ auth.routes.js
	 │  └─ transaction.routes.js
	 └─ services/
			└─ email.service.js
```

---

## Local Setup 🛠️

### 1) Install dependencies

```bash
cd Backend
npm install
```

### 2) Create `.env`

Create a `.env` file inside `Backend/`.

Minimum required:

```env
MONGO_URI=mongodb://127.0.0.1:27017/backend-ledger
JWT_SECRET=your-super-secret
PORT=3000
CLIENT_ORIGIN=http://localhost:5173
```

Optional email config:

```env
EMAIL_USER=your-email@gmail.com
CLIENT_ID=google-oauth-client-id
CLIENT_SECRET=google-oauth-client-secret
REFRESH_TOKEN=google-oauth-refresh-token
```

### 3) Run the server

```bash
# development
npm run dev

# production
npm start
```

The server starts on `http://localhost:3000` by default.

Health check:

- `GET /` → `Ledger Service is up and running`

---

## Authentication 🔐

On successful register or login:

- A JWT is set as the `token` cookie
- The same token is returned in the JSON response

Protected routes accept the token via:

- Cookie: `token=<jwt>`
- Header: `Authorization: Bearer <jwt>`

Logout blacklists the token in MongoDB for around 3 days.

---

## API Reference 🚀

Base URL:

- Local: `http://localhost:3000`
- Live: replace with your production URL

### Auth

#### Register

- `POST /api/auth/register`

Body:

```json
{
	"email": "user@example.com",
	"password": "secret123",
	"name": "User"
}
```

#### Login

- `POST /api/auth/login`

Body:

```json
{
	"email": "user@example.com",
	"password": "secret123"
}
```

#### Logout

- `POST /api/auth/logout`

---

### Accounts 🔎

#### Create account

- `POST /api/accounts/`

Returns the created account document.

#### List my accounts

- `GET /api/accounts/`

#### Get account balance

- `GET /api/accounts/balance/:accountId`

Balance is computed from ledger aggregation:

- `balance = totalCredit - totalDebit`

---

### Transactions 💳

#### Create transfer

- `POST /api/transactions/`

Body:

```json
{
	"fromAccount": "<accountId>",
	"toAccount": "<accountId>",
	"amount": 100,
	"idempotencyKey": "unique-string-per-request"
}
```

Notes:

- `idempotencyKey` must be unique.
- If the same key is reused, the API returns the existing completed transaction or a processing status.
- The transfer flow intentionally includes a short delay to simulate real processing.

#### Create initial funds

- `POST /api/transactions/system/initial-funds`

Body:

```json
{
	"toAccount": "<accountId>",
	"amount": 500,
	"idempotencyKey": "unique-string-per-request"
}
```

This route requires the authenticated user to have `systemUser: true`.

---

## Quick cURL Examples 📌

### Register

```bash
curl -i -X POST http://localhost:3000/api/auth/register \
	-H "Content-Type: application/json" \
	-d "{\"email\":\"user@example.com\",\"password\":\"secret123\",\"name\":\"User\"}"
```

### Login and save cookies

```bash
curl -i -c cookies.txt -X POST http://localhost:3000/api/auth/login \
	-H "Content-Type: application/json" \
	-d "{\"email\":\"user@example.com\",\"password\":\"secret123\"}"
```

### Create account

```bash
curl -i -b cookies.txt -X POST http://localhost:3000/api/accounts/
```

### List accounts

```bash
curl -i -b cookies.txt http://localhost:3000/api/accounts/
```

### Create transaction

```bash
curl -i -b cookies.txt -X POST http://localhost:3000/api/transactions/ \
	-H "Content-Type: application/json" \
	-d "{\"fromAccount\":\"FROM_ID\",\"toAccount\":\"TO_ID\",\"amount\":100,\"idempotencyKey\":\"txn-001\"}"
```

---

## Key Behaviors ✅

- Port is configurable through `PORT` and defaults to `3000`.
- Ledger entries are designed to be immutable.
- Token blacklist uses a TTL index.
- Transactions are idempotent by `idempotencyKey`.
- Email is sent after successful registration and transaction completion.
- The live backend is deployed at `https://ledger-vault.onrender.com/`.

---

## Troubleshooting 🧰

- MongoDB connection fails: verify `MONGO_URI` and ensure MongoDB is running.
- `401 Unauthorized`: pass the cookie token or the `Authorization` header.
- Email errors: verify the optional OAuth variables, or disable email for local testing.

---
## Author 👨‍💻

**Avinash Kumar**

- 🎓 B.Tech CSE (DSAI), IIIT Ranchi
- 💻 Full Stack Developer | Open Source Contributor
- 🌐 GitHub: https://github.com/Avinash-sdbegin
- 💼 LinkedIn: https://www.linkedin.com/in/avinash-kumar-32020232a/

---
