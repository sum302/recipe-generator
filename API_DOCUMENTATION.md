# API Documentation — Recipe Generator & Manager

Base URL: `http://localhost:5000/api`

All protected routes require the header:

```
Authorization: Bearer <jwt_token>
```

---

## Authentication

### Register User

```
POST /auth/register
```

**Body (JSON):**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Login

```
POST /auth/login
```

**Body (JSON):**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):** Same structure as register.

### Get Current User

```
GET /auth/me
```

**Auth:** Required

**Response (200):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "favorites": [],
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
}
```

---

## Recipes

### Get All Recipes

```
GET /recipes
```

**Query Parameters:**

| Param           | Type   | Description                          |
|-----------------|--------|--------------------------------------|
| `search`        | string | Search by title or description       |
| `category`      | string | Filter by category                   |
| `difficulty`    | string | Easy, Medium, or Hard                |
| `maxCookingTime`| number | Max cooking time in minutes          |
| `sort`          | string | `newest`, `oldest`, `alphabetical`   |
| `page`          | number | Page number (default: 1)             |
| `limit`         | number | Items per page (default: 10, max: 50)|

**Response (200):**

```json
{
  "success": true,
  "data": [ /* array of recipes */ ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### Get Recipe by ID

```
GET /recipes/:id
```

### Create Recipe

```
POST /recipes
```

**Auth:** Required

**Body (multipart/form-data):**

| Field          | Type     | Required |
|----------------|----------|----------|
| `title`        | string   | Yes      |
| `description`  | string   | Yes      |
| `ingredients`  | JSON array string | Yes |
| `instructions` | JSON array string | Yes |
| `cookingTime`  | number   | Yes      |
| `difficulty`   | string   | Yes      |
| `category`     | string   | Yes      |
| `image`        | file/URL | No       |

### Update Recipe

```
PUT /recipes/:id
```

**Auth:** Required (owner only)

Same body as create.

### Delete Recipe

```
DELETE /recipes/:id
```

**Auth:** Required (owner only)

### Get Categories

```
GET /recipes/categories/list
```

**Response (200):**

```json
{
  "success": true,
  "data": ["Breakfast", "Dinner", "Dessert"]
}
```

### Get My Recipes

```
GET /recipes/my/recipes
```

**Auth:** Required

Supports `page` and `limit` query params.

---

## Users

### Get Profile

```
GET /users/profile
```

**Auth:** Required

### Update Profile

```
PUT /users/profile
```

**Auth:** Required

**Body (JSON):**

```json
{
  "name": "New Name",
  "email": "newemail@example.com"
}
```

### Get Dashboard

```
GET /users/dashboard
```

**Auth:** Required

**Response (200):**

```json
{
  "success": true,
  "data": {
    "totalRecipes": 5,
    "favoriteCount": 3,
    "recentRecipes": [ /* last 5 recipes */ ],
    "activity": {
      "recipesLast7Days": 2,
      "recipesLast30Days": 4,
      "memberSince": "2026-01-01T00:00:00.000Z"
    }
  }
}
```

### Get Favorites

```
GET /users/favorites
```

**Auth:** Required

### Add to Favorites

```
POST /users/favorites/:id
```

**Auth:** Required

### Remove from Favorites

```
DELETE /users/favorites/:id
```

**Auth:** Required

---

## AI Generator

### Generate Recipe

```
POST /ai/generate
```

**Auth:** Required

**Body (JSON):**

```json
{
  "ingredients": "chicken, rice, garlic, soy sauce"
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "name": "Garlic Soy Chicken Rice",
    "ingredients": ["2 chicken breasts", "1 cup rice", "..."],
    "instructions": ["Step 1...", "Step 2..."],
    "cookingTime": "35 minutes",
    "nutritionalInfo": {
      "calories": "450 kcal",
      "protein": "30g",
      "carbs": "45g",
      "fat": "12g"
    }
  }
}
```

---

## Health Check

```
GET /health
```

**Response (200):**

```json
{
  "success": true,
  "message": "Recipe Generator API is running"
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

| Status | Description          |
|--------|----------------------|
| 400    | Validation error     |
| 401    | Unauthorized         |
| 403    | Forbidden            |
| 404    | Not found            |
| 500    | Server error         |
| 503    | AI service unavailable |
