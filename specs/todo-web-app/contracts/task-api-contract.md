# API Contract: Task Management Endpoints

**Feature**: Todo Full-Stack Web Application
**Date**: 2026-02-14
**Author**: Qwen
**Version**: 1.0

## Overview

This document defines the API contract for the task management functionality of the Todo Full-Stack Web Application. All endpoints are secured with JWT authentication and follow REST conventions.

## Common Headers

All requests must include the following header:

```
Authorization: Bearer <JWT_TOKEN>
```

## Common Response Format

Successful responses return JSON with the following structure:

```json
{
  "success": true,
  "data": { /* response data */ }
}
```

Error responses return JSON with the following structure:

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

### 1. List User Tasks
- **Endpoint**: `GET /api/{user_id}/tasks`
- **Description**: Retrieves all tasks for the specified user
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

#### Successful Response (200 OK)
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
- **Endpoint**: `POST /api/{user_id}/tasks`
- **Description**: Creates a new task for the specified user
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

#### Successful Response (201 Created)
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
- **Endpoint**: `GET /api/{user_id}/tasks/{id}`
- **Description**: Retrieves details of a specific task
- **Authentication**: Required (JWT)

#### Request Example
```
GET /api/abc123/tasks/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Successful Response (200 OK)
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
- **Endpoint**: `PUT /api/{user_id}/tasks/{id}`
- **Description**: Updates an existing task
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

#### Successful Response (200 OK)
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
- **Endpoint**: `DELETE /api/{user_id}/tasks/{id}`
- **Description**: Deletes a specific task
- **Authentication**: Required (JWT)

#### Request Example
```
DELETE /api/abc123/tasks/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Successful Response (200 OK)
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
- **Endpoint**: `PATCH /api/{user_id}/tasks/{id}/complete`
- **Description**: Toggles the completion status of a task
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

#### Successful Response (200 OK)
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

## Authentication & Authorization

All endpoints require a valid JWT token in the Authorization header. The token contains the user's identity information and is verified by the backend middleware.

The user_id in the URL path must match the user_id in the JWT token, otherwise a 403 Forbidden error is returned.

## Error Codes

- `400 Bad Request`: Client sent invalid request data
- `401 Unauthorized`: Missing or invalid authentication token
- `403 Forbidden`: User doesn't have permission to access the resource
- `404 Not Found`: Requested resource doesn't exist
- `500 Internal Server Error`: Unexpected server error