# FoodWay Production Checklist

## Security

- [ ] Use a new, long random `JWT_SECRET` for production
- [ ] Never commit `.env`
- [ ] Set `NODE_ENV=production`
- [ ] Set `CLIENT_URL` to the exact deployed frontend origin
- [ ] Use HTTPS for both frontend and backend
- [ ] Confirm cookies are `httpOnly`, `secure`, and `sameSite: none` for cross-site deployment
- [ ] Keep authentication rate limiting enabled
- [ ] Confirm Helmet is active
- [ ] Change all seeded account passwords
- [ ] Restrict Atlas Network Access to required IPs or use cloud integration

## Database

- [ ] Use a dedicated production Atlas database/user
- [ ] Do not reuse development credentials
- [ ] Enable Atlas backups if available
- [ ] Verify `2dsphere` index exists on stalls
- [ ] Run the seed script only in development, or use controlled production seeding

## Frontend

- [ ] Set `VITE_API_URL` to the deployed backend URL
- [ ] Test login, logout, and refresh persistence
- [ ] Test favorites persistence
- [ ] Test review submission
- [ ] Test map markers and geolocation fallback
- [ ] Check mobile, tablet, and desktop layouts
- [ ] Verify all images have alt text

## Backend

- [ ] `/api/health` returns success
- [ ] CORS allows only the deployed frontend
- [ ] Admin routes reject non-admin users
- [ ] Vendor routes reject non-owners
- [ ] Upload rejects unsupported file types and oversized files
- [ ] API logs do not expose passwords or tokens

## Deployment

- [ ] Frontend deployed to Vercel/Netlify
- [ ] Backend deployed to Render/Railway
- [ ] Backend health check configured
- [ ] Custom domains use HTTPS
- [ ] Production environment variables configured in hosting dashboard
- [ ] Repository does not contain secrets
