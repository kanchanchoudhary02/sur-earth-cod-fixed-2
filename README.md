# SUR-EARTH — Complete E-commerce Project

## Structure
- `frontend/` — React + Vite storefront, UI, cart, wishlist, checkout and Fusion Music player.
- `backend/` — Node.js + Express + MongoDB API, authentication/OTP, orders, email and Juspay integration.

## Run Frontend
```bash
cd frontend
npm install
npm run dev
```

## Run Backend
```bash
cd backend
npm install
cp .env.example .env
# fill MongoDB, SMTP and Juspay credentials
npm run dev
```

See `backend/README.md` for environment variables and integration details.
