# REST API Endpoints Specification - Phase II

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## API Overview

This document specifies the REST API endpoints for Phase II of the Todo Web Application. All endpoints are secured under the `/api/` path and require JWT authentication. The API enforces strict user data isolation by filtering all data access based on the authenticated user's identity.

## Base URL

All API endpoints are prefixed with `/api/` and follow the pattern:
`https://api.example.com/api/{user_id}/...`

## Authentication Requirements

All endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <JWT_TOKEN>
```

### Authentication Enforcement
- Unauthenticated requests receive a `401 Unauthorized` response
- The user_id in the URL path must match the user_id in the JWT token
- Mismatched user IDs result in a `403 Forbidden` response
- All data operations are filtered by the authenticated user's ID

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

## Ownership Enforcement Rules

All API endpoints enforce the following ownership rules:
- Users can only access their own data
- The user_id in the URL path must match the authenticated user's ID
- All queries are filtered by the authenticated user's ID
- Attempting to access another user's data results in a 403 Forbidden error

---

## Endpoint Specifications

### 1. GET /api/{user_id}/tasks

#### Purpose
Retrieve all tasks belonging to the authenticated user. This endpoint supports optional filtering and sorting parameters.

#### Request Headers
- `Authorization: Bearer <JWT_TOKEN>` (required)

#### Path Parameters
- `user_id` (string): The ID of the user whose tasks to retrieve. Must match the authenticated user's ID.

#### Query Parameters
- `status` (optional, string): Filter tasks by completion status. Valid values: "all", "pending", "completed". Default: "all".
- `sort` (optional, string): Sort tasks by specified field. Valid values: "created_date", "title", "due_date". Default: "created_date".
- `order` (optional, string): Sort order. Valid values: "asc", "desc". Default: "desc".

#### Request Example
```
GET /api/abc123/tasks?status=pending&sort=created_date&order=desc
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Response Format (200 OK)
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

#### Error Cases
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: User with specified ID doesn't exist

#### Ownership Enforcement
- Only returns tasks where `task.user_id` equals the authenticated user's ID
- Verifies that the `user_id` path parameter matches the JWT token's user ID

---

### 2. POST /api/{user_id}/tasks

#### Purpose
Create a new task for the authenticated user. The task will be associated with the user ID from the JWT token, not necessarily the user_id in the URL path.

#### Request Headers
- `Authorization: Bearer <JWT_TOKEN>` (required)

#### Path Parameters
- `user_id` (string): The ID of the user creating the task. Must match the authenticated user's ID.

#### Request Body
```json
{
  "title": "string (1-200 characters, required)",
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

#### Response Format (201 Created)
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

#### Error Cases
- `400 Bad Request`: Invalid request body (validation errors)
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user

#### Ownership Enforcement
- Creates task with `user_id` from the JWT token (not from URL path)
- Verifies that the `user_id` path parameter matches the JWT token's user ID

---

### 3. GET /api/{user_id}/tasks/{id}

#### Purpose
Retrieve details of a specific task. The task must belong to the authenticated user.

#### Request Headers
- `Authorization: Bearer <JWT_TOKEN>` (required)

#### Path Parameters
- `user_id` (string): The ID of the user requesting the task. Must match the authenticated user's ID.
- `id` (integer): The ID of the task to retrieve.

#### Request Example
```
GET /api/abc123/tasks/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Response Format (200 OK)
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

#### Error Cases
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist or doesn't belong to the user

#### Ownership Enforcement
- Only returns the task if it belongs to the authenticated user
- Verifies that the `user_id` path parameter matches the JWT token's user ID

---

### 4. PUT /api/{user_id}/tasks/{id}

#### Purpose
Update an existing task. The task must belong to the authenticated user.

#### Request Headers
- `Authorization: Bearer <JWT_TOKEN>` (required)

#### Path Parameters
- `user_id` (string): The ID of the user updating the task. Must match the authenticated user's ID.
- `id` (integer): The ID of the task to update.

#### Request Body
```json
{
  "title": "string (1-200 characters, required)",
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

#### Response Format (200 OK)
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

#### Error Cases
- `400 Bad Request`: Invalid request body (validation errors)
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist or doesn't belong to the user

#### Ownership Enforcement
- Only updates the task if it belongs to the authenticated user
- Verifies that the `user_id` path parameter matches the JWT token's user ID

---

### 5. DELETE /api/{user_id}/tasks/{id}

#### Purpose
Delete a specific task. The task must belong to the authenticated user.

#### Request Headers
- `Authorization: Bearer <JWT_TOKEN>` (required)

#### Path Parameters
- `user_id` (string): The ID of the user deleting the task. Must match the authenticated user's ID.
- `id` (integer): The ID of the task to delete.

#### Request Example
```
DELETE /api/abc123/tasks/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Response Format (200 OK)
```json
{
  "success": true,
  "data": {
    "message": "Task deleted successfully"
  }
}
```

#### Error Cases
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist or doesn't belong to the user

#### Ownership Enforcement
- Only deletes the task if it belongs to the authenticated user
- Verifies that the `user_id` path parameter matches the JWT token's user ID

---

### 6. PATCH /api/{user_id}/tasks/{id}/complete

#### Purpose
Toggle the completion status of a task. The task must belong to the authenticated user.

#### Request Headers
- `Authorization: Bearer <JWT_TOKEN>` (required)

#### Path Parameters
- `user_id` (string): The ID of the user updating the task completion status. Must match the authenticated user's ID.
- `id` (integer): The ID of the task to update.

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

#### Response Format (200 OK)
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

#### Error Cases
- `400 Bad Request`: Invalid request body (validation errors)
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: Requested user_id doesn't match authenticated user
- `404 Not Found`: Task with specified ID doesn't exist or doesn't belong to the user

#### Ownership Enforcement
- Only updates the task if it belongs to the authenticated user
- Verifies that the `user_id` path parameter matches the JWT token's user ID

---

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

## Security Measures

### JWT Token Validation
- All requests must include a valid JWT token
- Tokens are validated for signature, expiration, and authenticity
- Invalid tokens result in 401 Unauthorized responses

### User Identity Verification
- The user_id in the URL path is compared with the user_id in the JWT token
- Mismatches result in 403 Forbidden responses
- All data operations are filtered by the authenticated user's ID

### Data Isolation
- Users can only access their own tasks
- Database queries are automatically filtered by user_id
- Cross-user data access is prevented at the application level