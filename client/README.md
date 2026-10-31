# FoodWay — Phase 4 Frontend (Live API)

This version connects the React frontend to the FoodWay Express/MongoDB backend.

## Setup

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Ensure the backend is running on port 5000, or update `VITE_API_URL`.

## Live features

- Register, login, logout, and session restoration through JWT HTTP-only cookies
- Stall listings, search, filters, sorting, and details from MongoDB
- Persistent account favorites
- Review fetching and submission
- Map markers built from live stall coordinates
- Distance-aware results when browser location is permitted
