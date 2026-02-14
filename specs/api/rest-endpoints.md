# REST API Endpoints Specification

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## API Overview

This document specifies the REST API endpoints for the Todo Web Application. All endpoints require JWT authentication in the Authorization header, and enforce user data isolation by requiring the user ID in the URL path to match the authenticated user's ID.

## Base URL

All API endpoints are prefixed with `/api/` and follow the pattern:
`https://api.example.com/api/{user_id}/...`

## Authentication

All endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <JWT_TOKEN>
```

The user_id in the URL path must match the user_id in the JWT token, otherwise a 403 Forbidden error will be returned.

## Common Response Format

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message"
  }
}
```

## Endpoints

### 1. Get User Tasks
- **Method**: `GET`
- **Endpoint**: `/api/{user_id}/tasks`
- **Description**: Retrieve all tasks for the specified user
- **Authentication**: Required (JWT)
- **Parameters**:
  - Path: `user_id` (string) - ID of the user whose tasks to retrieve
  - Query: `status` (optional, string) - Filter by status: "all", "pending", "completed" (default: "all")
  - Query: `sort` (optional, string) - Sort by: "created_date", "title", "due_date" (default: "created_date")
  - Query: `order` (optional, string) - Sort order: "asc", "desc" (default: "desc")

#### Request Example
```
GET /api/abc123/tasks?status=pending&sort=created_date&order=desc
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": "abc123",
      "title": "Complete project proposal",
      "description": "Finish the project proposal document for client review",
      "completed": false,
      "created_at": "2026-02-14T10:30:00Z",
      "updated_at": "2026-02-14T10:30:00Z"
    },
    {
      "id": 2,
      "user_id": "abc123",
      "title": "Schedule team meeting",
      "description": "",
      "completed": true,
      "created_at": "2026-02-14T09:15:00Z",
      "updated_at": "2026-02-14T11:45:00Z"
    }
  ]
}
```

#### Error Responses
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: User with specified ID doesn't exist

---

### 2. Create Task
- **Method**: `POST`
- **Endpoint**: `/api/{user_id}/tasks`
- **Description**: Create a new task for the specified user
- **Authentication**: Required (JWT)
- **Validation**: Title is required (1-200 chars), description is optional (max 1000 chars)

#### Request Body
```json
{
  "title": "string (1-200 characters)",
  "description": "string (optional, max 1000 characters)",
  "completed": "boolean (optional, default: false)"
}
```

#### Request Example
```
POST /api/abc123/tasks
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "Prepare presentation slides",
  "description": "Create slides for the quarterly review meeting",
  "completed": false
}
```

#### Success Response (201 Created)
```json
{
  "success": true,
  "data": {
    "id": 3,
    "user_id": "abc123",
    "title": "Prepare presentation slides",
    "description": "Create slides for the quarterly review meeting",
    "completed": false,
    "created_at": "2026-02-14T12:00:00Z",
    "updated_at": "2026-02-14T12:00:00Z"
  }
}
```

#### Error Responses
- `400 Bad Request`: Invalid request body (validation errors)
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user

---

### 3. Get Task Details
- **Method**: `GET`
- **Endpoint**: `/api/{user_id}/tasks/{id}`
- **Description**: Retrieve details of a specific task
- **Authentication**: Required (JWT)

#### Request Example
```
GET /api/abc123/tasks/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": "abc123",
    "title": "Complete project proposal",
    "description": "Finish the project proposal document for client review",
    "completed": false,
    "created_at": "2026-02-14T10:30:00Z",
    "updated_at": "2026-02-14T10:30:00Z"
  }
}
```

#### Error Responses
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist

---

### 4. Update Task
- **Method**: `PUT`
- **Endpoint**: `/api/{user_id}/tasks/{id}`
- **Description**: Update an existing task
- **Authentication**: Required (JWT)
- **Validation**: Title is required (1-200 chars), description is optional (max 1000 chars)

#### Request Body
```json
{
  "title": "string (1-200 characters)",
  "description": "string (optional, max 1000 characters)",
  "completed": "boolean"
}
```

#### Request Example
```
PUT /api/abc123/tasks/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "title": "Complete project proposal",
  "description": "Finish the project proposal document for client review - URGENT",
  "completed": true
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": "abc123",
    "title": "Complete project proposal",
    "description": "Finish the project proposal document for client review - URGENT",
    "completed": true,
    "created_at": "2026-02-14T10:30:00Z",
    "updated_at": "2026-02-14T14:20:00Z"
  }
}
```

#### Error Responses
- `400 Bad Request`: Invalid request body (validation errors)
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist

---

### 5. Delete Task
- **Method**: `DELETE`
- **Endpoint**: `/api/{user_id}/tasks/{id}`
- **Description**: Delete a specific task
- **Authentication**: Required (JWT)

#### Request Example
```
DELETE /api/abc123/tasks/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "message": "Task deleted successfully"
  }
}
```

#### Error Responses
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist

---

### 6. Toggle Task Completion
- **Method**: `PATCH`
- **Endpoint**: `/api/{user_id}/tasks/{id}/complete`
- **Description**: Toggle the completion status of a task
- **Authentication**: Required (JWT)

#### Request Body
```json
{
  "completed": "boolean"
}
```

#### Request Example
```
PATCH /api/abc123/tasks/1/complete
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "completed": true
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": "abc123",
    "title": "Complete project proposal",
    "description": "Finish the project proposal document for client review",
    "completed": true,
    "created_at": "2026-02-14T10:30:00Z",
    "updated_at": "2026-02-14T15:30:00Z"
  }
}
```

#### Error Responses
- `400 Bad Request`: Invalid request body (validation errors)
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist

## HTTP Status Codes

- `200 OK`: Request successful
- `201 Created`: Resource created successfully
- `400 Bad Request`: Client sent invalid request data
- `401 Unauthorized`: Missing or invalid authentication token
- `403 Forbidden`: User doesn't have permission to access the resource
- `404 Not Found`: Requested resource doesn't exist
- `422 Unprocessable Entity`: Request validation failed
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Unexpected server error

## Rate Limiting

All endpoints are subject to rate limiting:
- Anonymous requests: 100 requests per hour per IP
- Authenticated requests: 1000 requests per hour per user
- Authentication attempts: 10 attempts per hour per IP

## Security Headers

All API responses include the following security headers:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`