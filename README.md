# Personal Expense Management System

A MERN stack project with JWT authentication, protected expense APIs, and a React dashboard for managing daily expenses.

## Tech Stack

- MongoDB
- Express.js
- React + Vite
- Node.js
- JWT Authentication

## Project Structure

```text
.
|-- frontend
|-- backend
|-- .gitignore
|-- package.json
```

## Setup

### 1. Install dependencies

```bash
npm run install-all
```

### 2. Configure environment variables

Use `backend/.env`.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/expense_manager
JWT_SECRET=replace_with_a_strong_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Use `frontend/.env`.

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run in development

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/expenses`
- `GET /api/expenses`

## Deployment

This project is prepared for full-stack deployment where:

- the React app is built with `npm run build --prefix frontend`
- the Express server serves the `frontend/dist` folder in production

### Example Render/Railway deployment flow

Build command:

```bash
npm run install-all && npm run build
```

Start command:

```bash
npm start
```

Required environment variables on the server:

- `MONGODB_URI`
- `JWT_SECRET`
- `PORT`
- `NODE_ENV=production`
- `CLIENT_URL`

## Bonus Features Included

- Category filtering
- Total expense summary
