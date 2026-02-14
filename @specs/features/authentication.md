# Authentication Specification - Phase II

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## Authentication System Overview

This document specifies the authentication system for Phase II of the Todo Web Application. The system uses Better Auth for frontend authentication and JWT tokens for securing backend API endpoints. The backend verifies JWT tokens using a shared secret to ensure secure communication between frontend and backend.

## Authentication Components

### Frontend: Better Auth
- Handles user registration and login on the frontend
- Manages user sessions in the browser
- Issues JWT tokens upon successful authentication
- Provides authentication state management

### Backend: JWT Verification
- Verifies JWT tokens received from frontend requests
- Extracts user identity from token claims
- Enforces user-task ownership rules
- Implements authentication middleware

## Better Auth Configuration Requirements

### Required Configuration Options
- `secret`: Set to the same value as `BETTER_AUTH_SECRET` environment variable
- `jwt.expiresIn`: Set to 7 days (default)
- `databaseUrl`: Connection string for the user database
- `baseURL`: Application's base URL for redirects
- `auth.timeStrategy`: Use server time for token expiration

### Provider Configuration
- Email/password authentication enabled
- Social login providers (optional)
- Password strength requirements: minimum 8 characters

### Session Management
- Session storage: JWT tokens stored in HTTP-only cookies
- Session refresh: Automatic refresh before token expiration
- Session timeout: Matches JWT expiration (7 days)

## JWT Token Structure

### Payload Claims
The JWT token issued by Better Auth contains the following claims:

- `user_id`: String identifier for the authenticated user (required)
- `email`: User's email address (required)
- `name`: User's display name (optional)
- `exp`: Expiration timestamp (Unix timestamp, 7 days from issuance)
- `iat`: Issuance timestamp (Unix timestamp)
- `sub`: Subject identifier (set to user_id)
- `aud`: Audience (set to application identifier)

### Example JWT Payload
```json
{
  "user_id": "usr_abc123def456",
  "email": "user@example.com",
  "name": "John Doe",
  "exp": 1708022400,
  "iat": 1707417600,
  "sub": "usr_abc123def456",
  "aud": "todo-web-app"
}
```

## Token Expiry Behavior

### Expiration Duration
- JWT tokens expire after 7 days from issuance
- Refresh tokens (if implemented) follow separate expiration rules
- Expired tokens result in 401 Unauthorized responses

### Client-Side Handling
- Frontend detects expired tokens before making API requests
- Automatic re-authentication flow initiated when token expires
- User redirected to login page if re-authentication fails

### Server-Side Handling
- Backend rejects requests with expired tokens
- Returns 401 Unauthorized status code
- Provides clear error message about token expiration

## Environment Variables

### BETTER_AUTH_SECRET
- **Purpose**: Secret key used to sign and verify JWT tokens
- **Format**: Random string of at least 32 characters
- **Storage**: Environment variable in both frontend and backend
- **Security**: Must be kept confidential and not exposed in client code

### Additional Environment Variables
- `BETTER_AUTH_URL`: Base URL for Better Auth API
- `NEXTAUTH_URL`: Next.js application URL (for frontend)
- `DATABASE_URL`: Database connection string

## Backend JWT Verification Flow

### Step 1: Token Extraction
- Extract JWT token from `Authorization: Bearer <token>` header
- Validate header format and presence
- Return 401 if header is missing or malformed

### Step 2: Signature Verification
- Verify token signature using `BETTER_AUTH_SECRET`
- Return 401 if signature is invalid
- Ensure token has not been tampered with

### Step 3: Expiration Check
- Verify `exp` claim against current server time
- Return 401 if token has expired
- Allow small clock skew tolerance (5 minutes)

### Step 4: User Identity Validation
- Extract `user_id` from token claims
- Verify user exists in the database
- Return 401 if user doesn't exist

### Step 5: User Identity Extraction
- Extract user identity information from token claims
- Store user information in request context
- Make user data available to downstream handlers

## User Identity Extraction

### Extracted Information
- `user_id`: Unique identifier for the authenticated user
- `email`: User's email address
- `name`: User's display name (if available)

### Request Context Storage
- Store user information in request object for downstream handlers
- Make user data accessible to route handlers
- Maintain user identity throughout request lifecycle

### Example Request Context
```javascript
// Example of how user data might be stored in request context
req.user = {
  id: "usr_abc123def456",
  email: "user@example.com",
  name: "John Doe"
};
```

## User-Task Ownership Enforcement

### Ownership Rule
- Each user can only access tasks that belong to them
- Task records contain a `user_id` field linking to the owner
- All task operations are filtered by the authenticated user's ID

### Enforcement Points
- **GET /api/{user_id}/tasks**: Only return tasks where `task.user_id` equals authenticated user ID
- **POST /api/{user_id}/tasks**: Create task with `user_id` from authenticated user (not URL)
- **GET /api/{user_id}/tasks/{id}**: Only return task if it belongs to authenticated user
- **PUT /api/{user_id}/tasks/{id}**: Only update task if it belongs to authenticated user
- **DELETE /api/{user_id}/tasks/{id}**: Only delete task if it belongs to authenticated user
- **PATCH /api/{user_id}/tasks/{id}/complete**: Only update task if it belongs to authenticated user

### Verification Process
1. Extract authenticated user ID from JWT token
2. Compare with user ID in URL path parameter
3. Verify task ownership in database query
4. Return appropriate response or error

## Security Rules

### Rule 1: No Token → 401 Unauthorized
- Requests without Authorization header return 401
- Requests with malformed Authorization header return 401
- Requests with invalid JWT token return 401

### Rule 2: Token Mismatch with URL user_id → 403 Forbidden
- When URL contains user_id parameter
- If JWT token user_id doesn't match URL user_id
- Return 403 Forbidden status code

### Rule 3: Each User Can Only Access Own Tasks
- All database queries filtered by authenticated user ID
- Cross-user data access prevented at application level
- Return 403 Forbidden for unauthorized access attempts

## Error Responses

### 401 Unauthorized Scenarios
- Missing Authorization header
- Invalid JWT token format
- Invalid JWT signature
- Expired JWT token
- Non-existent user in token

### 403 Forbidden Scenarios
- JWT token user_id doesn't match URL user_id
- Attempting to access another user's resources
- Insufficient permissions for requested operation

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "AUTH_ERROR",
    "message": "Authentication required"
  }
}
```

## Authentication Middleware

### Middleware Responsibilities
- Verify JWT token in Authorization header
- Extract user identity from token
- Attach user data to request context
- Handle authentication errors
- Enforce user-task ownership rules

### Middleware Implementation Requirements
- Apply to all protected API endpoints
- Execute before route handler
- Fail fast on authentication errors
- Preserve request/response flow for valid requests

## Session Management

### Token Refresh
- Frontend handles token refresh automatically
- Refresh occurs before token expiration
- Seamless experience for the user

### Logout Process
- Frontend clears JWT token from storage
- Backend invalidates token (if using revocation)
- Session cleanup on both frontend and backend
- Redirect to login page after logout

## Testing Considerations

### Authentication Flow Testing
- Verify JWT token issuance on login
- Test token expiration handling
- Validate user identity extraction
- Confirm ownership enforcement

### Security Testing
- Test unauthorized access attempts
- Verify 401/403 error responses
- Validate token tampering detection
- Confirm proper error message handling