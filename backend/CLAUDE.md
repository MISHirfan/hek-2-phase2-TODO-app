# Backend Development Guide - Todo Application

## Project Overview

This backend is a FastAPI application with Python and SQLModel that provides the API for the Todo application. It handles user authentication, task management, and ensures data isolation between users.

## Directory Structure

```
backend/
├── src/
│   ├── models/          # Database models
│   │   ├── user.py
│   │   └── task.py
│   ├── services/        # Business logic
│   │   ├── auth.py
│   │   └── task_service.py
│   └── api/
│       ├── main.py
│       ├── deps.py
│       └── routes/
│           ├── auth.py
│           └── tasks.py
├── requirements.txt     # Python dependencies
├── alembic/             # Database migrations
│   └── versions/
└── CLAUDE.md            # This file
```

## Technologies Used

- **Framework**: FastAPI
- **Language**: Python 3.11+
- **ORM**: SQLModel
- **Database**: PostgreSQL (Neon Serverless)
- **Authentication**: Better Auth with JWT
- **API Documentation**: Automatic OpenAPI/Swagger docs

## Key Features

### Authentication
- JWT token verification middleware
- User identity extraction from tokens
- Secure token handling
- Session management

### Task Management
- Full CRUD operations for tasks
- User-task ownership enforcement
- Filtering and sorting capabilities
- Proper error handling

### Data Isolation
- User data isolation through user_id filtering
- Ownership verification for all operations
- Secure access controls

## Implementation Guidelines

### Database Models
- Follow the schema specified in `@specs/database/schema.md`
- Use SQLModel for database models
- Implement proper relationships
- Add appropriate indexes

### API Endpoints
- Implement endpoints as specified in `@specs/api/rest-endpoints.md`
- All endpoints under `/api/{user_id}/` path
- Require JWT authentication for all endpoints
- Return appropriate HTTP status codes
- Follow REST conventions

### Authentication Implementation
- Verify JWT tokens as specified in `@specs/features/authentication.md`
- Extract user identity from tokens
- Validate tokens using BETTER_AUTH_SECRET
- Return 401 for invalid tokens
- Return 403 for unauthorized access attempts

### User-Task Ownership
- Enforce ownership rules as specified in `@specs/database/schema.md`
- Always filter by user_id from JWT token (not URL)
- Verify user_id in URL matches JWT token user_id
- Return 403 for ownership violations

### Error Handling
- Implement proper error responses
- Use consistent error format
- Handle validation errors appropriately
- Log security-relevant events

## Environment Variables

- `DATABASE_URL`: Connection string for PostgreSQL database
- `BETTER_AUTH_SECRET`: Secret key for JWT verification (same as frontend)
- `BETTER_AUTH_URL`: Better Auth API URL

## Dependencies

Required packages in `requirements.txt`:
- fastapi
- uvicorn
- sqlmodel
- pydantic
- python-jose[cryptography]
- passlib[bcrypt]
- psycopg2-binary
- python-multipart
- alembic

## Security Best Practices

- Validate JWT tokens on all endpoints
- Implement proper input validation
- Use parameterized queries to prevent SQL injection
- Sanitize user inputs
- Implement rate limiting
- Log authentication events
- Protect against common vulnerabilities

## Performance Optimization

- Use async database operations
- Implement proper indexing based on `@specs/database/schema.md`
- Optimize database queries
- Use connection pooling
- Cache frequently accessed data where appropriate

## Testing Considerations

- Unit tests for API endpoints
- Integration tests for authentication flow
- Security tests for access controls
- Performance tests for API endpoints
- Database transaction tests