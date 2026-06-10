# Recipe Generator & Manager

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for creating, managing, and discovering recipes — with AI-powered recipe generation.

## Features

- **Authentication** — JWT-based registration, login, and protected routes
- **Recipe CRUD** — Create, read, update, and delete recipes with full details
- **AI Generator** — Generate recipe suggestions from available ingredients (OpenAI)
- **Search & Filter** — Search by title, filter by category/difficulty/cooking time, sort results
- **Favorites** — Save and manage favorite recipes
- **Dashboard** — View stats, activity, and recent recipes
- **Image Upload** — Cloudinary integration for recipe images
- **Dark/Light Mode** — Theme toggle with persistent preference
- **Responsive UI** — Mobile-friendly design with Tailwind CSS

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React, Vite, Tailwind CSS, Axios    |
| Backend    | Node.js, Express.js, Mongoose       |
| Database   | MongoDB                             |
| Auth       | JWT + bcrypt                        |
| AI         | OpenAI API                          |
| Images     | Cloudinary                          |

## Project Structure

```
recipe-generator/
├── backend/
│   ├── config/          # Database & Cloudinary config
│   ├── controllers/     # Route handlers (MVC)
│   ├── middleware/      # Auth, upload, error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API route definitions
│   ├── utils/           # Token generation, validators
│   ├── server.js        # Express entry point
│   └── .env.example     # Environment variable template
├── frontend/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── context/     # Auth & Theme providers
│       ├── hooks/       # Custom React hooks
│       ├── layouts/     # Page layouts
│       ├── pages/       # Route pages
│       └── services/    # API service layer
├── API_DOCUMENTATION.md # Full API reference
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- [OpenAI API Key](https://platform.openai.com/) (for AI generator)
- [Cloudinary Account](https://cloudinary.com/) (optional, for image uploads)

## Setup Instructions

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

**Backend** — Copy and edit `backend/.env.example`:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/recipe-generator
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
OPENAI_API_KEY=sk-your-openai-key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

**Frontend** — Copy and edit `frontend/.env.example`:

```bash
cd frontend
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

```bash
# If using local MongoDB
mongod
```

Or use [MongoDB Atlas](https://www.mongodb.com/atlas) and set `MONGODB_URI` to your connection string.

### 4. Run the Application

**Terminal 1 — Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**

```bash
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

## Deployment

### Backend (e.g., Render, Railway, Heroku)

1. Set all environment variables from `.env.example`
2. Set `NODE_ENV=production`
3. Set `CLIENT_URL` to your deployed frontend URL
4. Run `npm start`

### Frontend (e.g., Vercel, Netlify)

1. Set `VITE_API_URL` to your deployed backend API URL
2. Build: `npm run build`
3. Deploy the `dist/` folder

### Database

Use [MongoDB Atlas](https://www.mongodb.com/atlas) for a cloud-hosted database in production.

## API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for the complete REST API reference.

## Scripts

| Command          | Location  | Description              |
|------------------|-----------|--------------------------|
| `npm run dev`    | backend   | Start dev server (nodemon) |
| `npm start`      | backend   | Start production server  |
| `npm run dev`    | frontend  | Start Vite dev server    |
| `npm run build`  | frontend  | Production build         |
| `npm run preview`| frontend  | Preview production build |

## License

MIT
