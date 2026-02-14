# Quickstart Guide: Todo Full-Stack Web Application

**Feature**: Todo Full-Stack Web Application
**Date**: 2026-02-14
**Author**: Qwen

## Overview

This guide provides a quick introduction to setting up and running the Todo Full-Stack Web Application. The application consists of a Next.js frontend and a FastAPI backend with PostgreSQL database.

## Prerequisites

Before starting, ensure you have the following installed:

- **Backend**:
  - Python 3.11 or higher
  - pip (Python package manager)
  
- **Frontend**:
  - Node.js 18 or higher
  - npm or yarn package manager

- **Database**:
  - Access to Neon Serverless PostgreSQL (or local PostgreSQL for development)

## Getting Started

### 1. Clone and Navigate to Project

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file in the backend directory with the following variables:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/todo_app
BETTER_AUTH_SECRET=your-super-secret-jwt-key-here
BETTER_AUTH_URL=http://localhost:3000
```

Initialize the database:

```bash
# Run database migrations
python -m alembic upgrade head
```

Start the backend server:

```bash
uvicorn src.api.main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`.

### 3. Frontend Setup

Open a new terminal, navigate to the frontend directory and install dependencies:

```bash
cd frontend  # From project root
npm install
# or
yarn install
```

Create a `.env.local` file in the frontend directory with the following variables:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-here
```

Start the frontend development server:

```bash
npm run dev
# or
yarn dev
```

The frontend will be available at `http://localhost:3000`.

### 4. Application Features

Once both servers are running:

1. Visit `http://localhost:3000` to access the application
2. Register a new account or sign in if you already have one
3. Create, view, update, and delete tasks
4. Filter and sort tasks by status and date

## Project Structure

```
project-root/
├── backend/
│   ├── src/
│   │   ├── models/      # Database models
│   │   ├── services/    # Business logic
│   │   └── api/         # API routes and main application
│   ├── requirements.txt # Python dependencies
│   └── alembic/         # Database migrations
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API and auth services
│   │   └── styles/      # Global styles
│   ├── package.json     # Node.js dependencies
│   └── next.config.js   # Next.js configuration
└── specs/               # Project specifications
    └── todo-web-app/    # Current feature specs
```

## Key Technologies

- **Frontend**: Next.js 16+, TypeScript, Tailwind CSS
- **Backend**: FastAPI, Python 3.11, SQLModel
- **Database**: PostgreSQL (Neon Serverless)
- **Authentication**: Better Auth with JWT
- **Styling**: Tailwind CSS

## API Endpoints

The backend exposes the following API endpoints under `/api/{user_id}/`:

- `GET /tasks` - Get all tasks for a user
- `POST /tasks` - Create a new task
- `GET /tasks/{id}` - Get a specific task
- `PUT /tasks/{id}` - Update a task
- `DELETE /tasks/{id}` - Delete a task
- `PATCH /tasks/{id}/complete` - Toggle task completion status

## Troubleshooting

### Common Issues

1. **Port Already in Use**:
   - Change ports in the startup commands or close conflicting processes

2. **Database Connection Issues**:
   - Verify your DATABASE_URL is correct
   - Ensure PostgreSQL is running

3. **Authentication Problems**:
   - Check that BETTER_AUTH_SECRET matches between frontend and backend
   - Ensure NEXTAUTH_SECRET is properly set

4. **API Calls Failing**:
   - Verify NEXT_PUBLIC_API_BASE_URL points to your running backend
   - Check that JWT tokens are being properly attached to requests

## Next Steps

1. Explore the API documentation at `http://localhost:8000/docs` (Swagger UI)
2. Review the project specifications in the `specs/` directory
3. Customize the UI by modifying components in `frontend/src/components/`
4. Extend functionality by adding new API endpoints in `backend/src/api/routes/`