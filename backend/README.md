# Sur-Earth — Complete E-commerce Backend

## Stack
- React + Vite storefront
- Node.js + Express API
- MongoDB + Mongoose
- JWT authentication
- Email OTP with Nodemailer
- Juspay HyperCheckout payment sessions + webhook/order-status verification
- Order management, stock validation, customer accounts, addresses, wishlist/cart on frontend
- Original `Fusion Music` loop included at `public/assets/music/fusion-music.wav`

## Local setup
1. Copy `server/.env.example` to `server/.env`.
2. Create a MongoDB database and set `MONGODB_URI`.
3. Add SMTP credentials for OTP and order emails.
4. Create a Juspay sandbox account/merchant and put the API key, Merchant ID and Payment Page Client ID in the env file. Juspay's Session API returns the payment link used by checkout.
5. From `server/`, run `npm install` then `npm run seed` and `npm run dev`.
6. From the project root, run `npm install` and `npm run dev`.

Frontend Vite dev server proxies `/api` to `http://localhost:5000`.

## Production
- Build frontend with `npm run build`.
- Run the API server with the same `dist` folder available at project root; it serves the SPA for non-API GET routes.
- Configure `FRONTEND_URL` to the public HTTPS storefront URL.
- Configure the Juspay webhook URL as `https://YOUR-DOMAIN/api/orders/webhook/juspay` and authenticate it in the Juspay dashboard according to the merchant's webhook settings.
- Use `JUSPAY_ENV=production` only after the merchant is live and credentials are supplied.

## Important
The repository contains integration code, not real merchant credentials. Payment processing and email delivery become live only after the owner's MongoDB, SMTP and Juspay credentials are supplied.
