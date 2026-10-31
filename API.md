# FoodWay API Documentation

Base URL: `/api`

All responses use:

```json
{ "success": true, "message": "", "data": {} }
```

Errors use:

```json
{ "success": false, "message": "", "errors": [] }
```

## Authentication

### Register

`POST /auth/register`

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "password": "StrongPass123",
  "role": "user"
}
```

Roles: `user`, `vendor`. Admin accounts should be created through seeding or an existing admin.

### Login

`POST /auth/login`

```json
{ "email": "aarav@example.com", "password": "StrongPass123" }
```

Returns an HTTP-only `foodway_token` cookie.

### Current user

`GET /auth/me`

Requires authentication.

### Logout

`POST /auth/logout`

Clears the authentication cookie.

## Stalls

### List stalls

`GET /stalls`

Query parameters:

- `q` — search name, dish, area, or category
- `category`
- `priceRange` — `budget`, `moderate`, `premium`
- `minRating`
- `sort` — `popularity`, `rating`, `price`, `distance`
- `page`
- `limit`
- `latitude`, `longitude`, `maxDistance` — enables geospatial distance results

### Get stall

`GET /stalls/:id`

Returns the stall and its menu.

### Create stall

`POST /stalls`

Vendor or admin only.

### Update stall

`PATCH /stalls/:id`

Owner or admin only.

### Delete stall

`DELETE /stalls/:id`

Owner or admin only.

## Menu

- `GET /stalls/:id/menu`
- `POST /stalls/:id/menu`
- `PATCH /menu/:itemId`
- `DELETE /menu/:itemId`

Menu writes require the stall owner or an admin.

## Favorites

- `GET /favorites`
- `POST /favorites/:stallId`
- `DELETE /favorites/:stallId`

Requires authentication.

## Reviews

- `GET /stalls/:id/reviews`
- `POST /stalls/:id/reviews`

Review body:

```json
{ "rating": 5, "comment": "Excellent pani puri and quick service." }
```

One review per user per stall.

## Vendor

- `GET /vendor/stalls`

Returns stalls owned by the authenticated vendor plus basic engagement statistics.

## Admin

- `GET /admin/overview`
- `GET /admin/stalls`
- `PATCH /admin/stalls/:id/status`
- `GET /admin/reviews`
- `DELETE /admin/reviews/:reviewId`

All admin routes require the `admin` role.

## Uploads

`POST /uploads/images`

Vendor or admin only. Send `multipart/form-data` with a field named `image`. Accepted formats: JPG, JPEG, PNG, WEBP. Maximum size: 3 MB.
