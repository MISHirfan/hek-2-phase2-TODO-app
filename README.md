# Todo Full-Stack Web Application

This is a full-stack todo application with user authentication, task management, and JWT-secured API endpoints.

## Project Structure

```
project-root/
├── backend/                 # FastAPI backend application
│   ├── src/
│   │   └── api/
│   │       ├── main.py     # Main backend application
│   │       ├── deps.py     # Dependencies and JWT middleware
│   │       └── routes/     # API route definitions
│   │           ├── tasks.py # Task-related endpoints
│   │           └── auth.py  # Authentication endpoints
│   ├── requirements.txt    # Python dependencies
│   ├── requirements-dev.txt # Development dependencies
│   ├── alembic/            # Database migrations
│   │   ├── alembic.ini
│   │   ├── env.py
│   │   ├── script.py.mako
│   │   └── versions/
│   ├── .env               # Environment variables (not committed)
│   └── models/            # Database models
├── frontend/               # Next.js frontend application
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API and auth services
│   │   └── styles/        # Global styles
│   ├── package.json       # Node.js dependencies
│   ├── tailwind.config.js # Tailwind CSS configuration
│   ├── next.config.js     # Next.js configuration
│   ├── tsconfig.json      # TypeScript configuration
│   └── .env.local         # Environment variables (not committed)
└── README.md             # This file
```

## Getting Started

### Prerequisites

Before starting, ensure you have the following installed:

- **Backend**:
  - Python 3.11 or higher
  - pip (Python package manager)

- **Frontend**:
  - Node.js 18 or higher
  - npm or yarn package manager

- **Database**:
  - Access to PostgreSQL (Neon Serverless recommended)

### Backend Setup

1. Navigate to the backend directory and install dependencies:

```bash
cd backend
pip install -r requirements.txt
```

2. Create a `.env` file in the backend directory with the following variables:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/todo_app
BETTER_AUTH_SECRET=your-super-secret-jwt-key-here-change-this-immediately
BETTER_AUTH_URL=http://localhost:3000
```

3. Start the backend server:

```bash
cd backend
python -m src.api.main
```

The backend will be available at `http://localhost:8000`.

### Frontend Setup

1. Open a new terminal, navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

2. Create a `.env.local` file in the frontend directory with the following variables:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-here-change-this-immediately
```

3. Start the frontend development server:

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:3000`.

### Running Both Servers

1. Terminal 1 - Start the backend:
```bash
cd backend
python -m src.api.main
```

2. Terminal 2 - Start the frontend:
```bash
cd frontend
npm run dev
```

## How to Run the Application

### Method 1: Separate Terminals (Recommended)

1. **Start the Backend Server**:
   ```bash
   cd backend
   python -m src.api.main
   ```
   The backend API will be available at `http://localhost:8000`

2. **Start the Frontend Server**:
   In a new terminal window/tab:
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`

3. **Access the Application**:
   Open your browser and go to `http://localhost:3000`

### Method 2: Using Concurrently (Alternative)

1. Install concurrently globally:
   ```bash
   npm install -g concurrently
   ```

2. Add a script to the root package.json (create one if it doesn't exist):
   ```json
   {
     "scripts": {
       "dev": "concurrently \"cd backend && python -m src.api.main\" \"cd frontend && npm run dev\""
     }
   }
   ```

3. Run both servers simultaneously:
   ```bash
   npm run dev
   ```

### Method 3: Using Docker (Advanced)

1. Create a `docker-compose.yml` file in the root directory:
   ```yaml
   version: '3.8'
   services:
     backend:
       build: ./backend
       ports:
         - "8000:8000"
       environment:
         - DATABASE_URL=postgresql://postgres:password@db:5432/todo_app
         - BETTER_AUTH_SECRET=your-super-secret-jwt-key-here
       depends_on:
         - db
       
     frontend:
       build: ./frontend
       ports:
         - "3000:3000"
       environment:
         - NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
       depends_on:
         - backend
       
     db:
       image: postgres:15
       environment:
         - POSTGRES_DB=todo_app
         - POSTGRES_USER=postgres
         - POSTGRES_PASSWORD=password
       ports:
         - "5432:5432"
       volumes:
         - postgres_data:/var/lib/postgresql/data

   volumes:
     postgres_data:
   ```

2. Run the application:
   ```bash
   docker-compose up
   ```

## Application Features

Once both servers are running:

1. Visit `http://localhost:3000` to access the application
2. Register a new account or sign in if you already have one
3. Create, view, update, and delete tasks
4. Filter and sort tasks by status and date

## API Endpoints

The backend exposes the following API endpoints under `/api/{user_id}/`:

- `GET /tasks` - Get all tasks for a user
- `POST /tasks` - Create a new task
- `GET /tasks/{id}` - Get a specific task
- `PUT /tasks/{id}` - Update a task
- `DELETE /tasks/{id}` - Delete a task
- `PATCH /tasks/{id}/complete` - Toggle task completion status

Authentication endpoints under `/auth/`:
- `POST /register` - Register a new user
- `POST /login` - Login and get JWT token
- `GET /me` - Get current user info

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

5. **Frontend Cannot Connect to Backend**:
   - Ensure both servers are running
   - Check that the API base URL is correctly set in frontend .env.local
   - Verify CORS settings in the backend