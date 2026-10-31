# FoodWay API — Phase 3 Backend

Express + MongoDB backend for FoodWay with JWT cookie authentication, role-based authorization, validation, rate limiting, geospatial stall search, menu management, favorites, reviews, and admin moderation.

## Setup

```bash
cd server
npm install
cp .env.example .env
npm run seed
npm run dev
```

API: http://localhost:5000/api  
Health: http://localhost:5000/api/health

## Test accounts

After seeding:

- Admin: admin@foodway.app / Admin@12345
- Vendor: vendor@foodway.app / Vendor@12345
- Customer: customer@foodway.app / Customer@12345

Change these credentials before any deployment.

## Security

- Passwords are hashed with bcrypt.
- JWT is stored in an HTTP-only cookie.
- Authentication and admin endpoints are protected on the server.
- Auth endpoints are rate-limited.
- Uploads accept only JPG, JPEG, PNG, and WEBP files up to 3 MB.
- Stall ownership is enforced for vendor updates and menu changes.

## Main endpoints

- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me`
- GET `/api/stalls`
- GET `/api/stalls/:id`
- POST `/api/stalls`
- PATCH `/api/stalls/:id`
- DELETE `/api/stalls/:id`
- GET `/api/stalls/:id/menu`
- POST `/api/stalls/:id/menu`
- PATCH `/api/menu/:itemId`
- DELETE `/api/menu/:itemId`
- GET `/api/favorites`
- POST `/api/favorites/:stallId`
- DELETE `/api/favorites/:stallId`
- GET `/api/stalls/:id/reviews`
- POST `/api/stalls/:id/reviews`
- GET `/api/admin/overview`
- PATCH `/api/admin/stalls/:id/status`
- POST `/api/uploads/images`
