#FOODWAY

[![Architecture diagram of unnatisaraswat/foodway](https://gitdiagram.com/unnatisaraswat/foodway/diagram.png)](https://gitdiagram.com/unnatisaraswat/foodway?utm_source=readme&utm_medium=picture)

<img width="6465" height="9344" alt="diagram (1)" src="https://github.com/user-attachments/assets/a17d47db-f27d-419e-8a24-4bfcf36c962c" />

Your City. Your Cravings. One Map.

FoodWay is a full-stack street-food discovery platform built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB Atlas, Leaflet, and OpenStreetMap.

## Features

- Discover approved street-food stalls
- Search by dish, stall name, or area
- Filter by cuisine, price, rating, and availability
- Sort by popularity, rating, price, or distance
- Interactive Leaflet map with clustered FoodWay markers
- Stall details, menus, galleries, directions, and reviews
- JWT cookie authentication
- Persistent favorites for logged-in users
- Vendor dashboard for stall and menu management
- Admin dashboard for stall approval and review moderation
- Role-based authorization enforced on the backend

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router, Framer Motion, Lucide |
| Maps | Leaflet, React Leaflet, OpenStreetMap, leaflet.markercluster |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT HTTP-only cookies, bcrypt |
| Validation | Express Validator |
| Tests | Jest, Supertest |

## Local setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
npm run seed
npm run dev
```

Backend: http://localhost:5000/api  
Health: http://localhost:5000/api/health

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Frontend: http://localhost:5173

## Environment variables

### server/.env

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your-mongodb-atlas-uri
JWT_SECRET=long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### client/.env

```env
VITE_API_URL=http://localhost:5000/api
```

## Demo accounts

After `npm run seed`:

| Role | Email | Password |
|---|---|---|
| Admin | admin@foodway.app | Admin@12345 |
| Vendor | vendor@foodway.app | Vendor@12345 |
| Customer | customer@foodway.app | Customer@12345 |

Change these credentials before deploying.

## API overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Stalls and menus

- `GET /api/stalls`
- `GET /api/stalls/:id`
- `POST /api/stalls`
- `PATCH /api/stalls/:id`
- `DELETE /api/stalls/:id`
- `GET /api/stalls/:id/menu`
- `POST /api/stalls/:id/menu`
- `PATCH /api/menu/:itemId`
- `DELETE /api/menu/:itemId`

### Favorites and reviews

- `GET /api/favorites`
- `POST /api/favorites/:stallId`
- `DELETE /api/favorites/:stallId`
- `GET /api/stalls/:id/reviews`
- `POST /api/stalls/:id/reviews`

### Vendor and admin

- `GET /api/vendor/stalls`
- `GET /api/admin/overview`
- `GET /api/admin/stalls`
- `PATCH /api/admin/stalls/:id/status`
- `GET /api/admin/reviews`
- `DELETE /api/admin/reviews/:reviewId`
- `GET /api/categories`
- `POST /api/categories`
- `POST /api/uploads/images`

## Deployment

Recommended architecture:

- Frontend: Vercel
- Backend: Render or Railway
- Database: MongoDB Atlas

### Backend deployment

1. Create a Render Web Service from the `server` folder.
2. Build command: `npm install`
3. Start command: `npm start`
4. Health check path: `/api/health`
5. Add environment variables:
   - `NODE_ENV=production`
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CLIENT_URL=https://your-frontend-domain`

### Frontend deployment

1. Create a Vercel project from the `client` folder.
2. Add environment variable:
   - `VITE_API_URL=https://your-api-domain/api`
3. Deploy.

## Security notes

- Passwords are hashed with bcrypt.
- JWTs are stored in HTTP-only cookies.
- CORS is restricted to the configured frontend origin.
- Helmet adds production security headers.
- Authentication endpoints are rate-limited.
- Vendor and admin permissions are enforced server-side.
- Image uploads are limited to JPG, JPEG, PNG, and WEBP up to 3 MB.

## Data disclaimer

Stalls, ratings, reviews, distances, availability, and images in the seed data are demonstration data only and do not represent verified real-world vendors.
