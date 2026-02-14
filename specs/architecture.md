# Todo Web Application - Architecture Specification

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## Architecture Overview

The Todo Web Application follows a modern full-stack architecture with a clear separation of concerns between the frontend, backend, and database layers. The architecture emphasizes security, scalability, and maintainability.

## High-Level Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────┐
│   Frontend      │    │    Backend       │    │      Database       │
│   (Next.js)     │◄──►│   (FastAPI)      │◄──►│   (PostgreSQL)      │
│                 │    │                  │    │                     │
│ - React UI      │    │ - REST API       │    │ - User data        │
│ - Authentication│    │ - JWT validation │    │ - Task data        │
│ - API calls     │    │ - Business Logic │    │ - Relations        │
└─────────────────┘    └──────────────────┘    └─────────────────────┘
```

## Technology Stack

### Frontend
- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth client-side integration
- **State Management**: React state hooks and context API

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **ORM**: SQLModel
- **Authentication**: Better Auth with JWT
- **API Documentation**: Automatic OpenAPI/Swagger docs

### Database
- **Database**: Neon Serverless PostgreSQL
- **Connection**: Async connections via SQLModel
- **Migration Tool**: Alembic

## Component Architecture

### Frontend Components
- **Pages**: Entry points for different application views
- **Components**: Reusable UI elements
- **Services**: API and authentication utilities
- **Hooks**: Custom React hooks for common operations

### Backend Components
- **Models**: SQLModel database models
- **Routes**: API endpoints organized by functionality
- **Services**: Business logic layer
- **Dependencies**: Authentication and validation utilities
- **Middleware**: JWT verification and request processing

## Security Architecture

### Authentication Flow
1. User registers/login through Better Auth
2. Better Auth issues JWT token
3. Token stored securely in browser
4. Token attached to all API requests
5. Backend validates JWT and extracts user identity
6. User-specific data operations performed

### Authorization Model
- JWT-based authentication for all API endpoints
- User ID extracted from JWT claims
- All data operations filtered by user ID
- Role-based access control (RBAC) for future expansion

## Data Flow

### Task Creation Flow
1. User submits task via frontend form
2. Frontend attaches JWT to API request
3. Backend validates JWT and extracts user ID
4. Backend creates task with user ID association
5. Database stores task with user reference
6. Backend returns created task to frontend

### Task Retrieval Flow
1. Frontend requests user's tasks with JWT
2. Backend validates JWT and extracts user ID
3. Backend queries tasks filtered by user ID
4. Database returns user's tasks only
5. Backend sends tasks to frontend
6. Frontend displays user's tasks

## API Layer

### REST API Design
- All endpoints follow REST conventions
- Standard HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Consistent response format
- Proper HTTP status codes
- Error handling with meaningful messages

### API Security
- JWT token required in Authorization header
- User ID verification in URL path matches JWT
- Input validation on all endpoints
- Rate limiting for protection against abuse

## Scalability Considerations

### Horizontal Scaling
- Stateless backend design allows horizontal scaling
- Database connection pooling
- CDN for static assets

### Performance Optimization
- Database indexing on frequently queried fields
- Efficient API response structures
- Client-side caching where appropriate
- Lazy loading for large datasets

## Deployment Architecture

### Frontend Deployment
- Static site generation or server-side rendering
- CDN distribution for global access
- SSL termination at edge

### Backend Deployment
- Containerized deployment (Docker)
- Load balancing for multiple instances
- Health checks and auto-scaling
- Environment-based configuration

### Database Deployment
- Neon Serverless PostgreSQL for automatic scaling
- Connection pooling
- Backup and recovery procedures