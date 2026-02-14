# Database Schema Specification - Phase II

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## Schema Overview

This document specifies the database schema for Phase II of the Todo Web Application using Neon Serverless PostgreSQL and SQLModel ORM. The schema is designed to enforce strict data ownership rules, ensuring that each user can only access their own tasks.

## Database Configuration

- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel (combines SQLAlchemy and Pydantic)
- **Connection**: Async connections
- **Migration Tool**: Alembic

## Tables

### 1. Users Table (Managed by Better Auth)

The users table is managed by Better Auth and contains user account information.

#### Fields
- `id`: String identifier for the user (primary key)
  - Type: String/Text
  - Constraints: Primary key, not null
  - Description: Unique identifier for the user account

- `email`: User's email address
  - Type: String/Text
  - Constraints: Unique, not null
  - Description: User's email used for authentication

- `name`: User's display name
  - Type: String/Text
  - Constraints: Not null
  - Description: User's display name

- `created_at`: Timestamp when the user account was created
  - Type: DateTime/Timestamp
  - Constraints: Not null, default to current timestamp
  - Description: When the user account was created

#### Indexes
- `idx_users_email`: Index on email field for efficient lookups during authentication

### 2. Tasks Table

The tasks table stores user tasks with appropriate constraints and relationships to enforce data ownership.

#### Fields
- `id`: Integer identifier for the task (primary key)
  - Type: Integer (Auto-incrementing)
  - Constraints: Primary key, not null
  - Description: Unique identifier for each task

- `user_id`: String identifier for the user who owns the task
  - Type: String/Text
  - Constraints: Not null, foreign key to users.id
  - Description: References the user who owns this task

- `title`: Title of the task
  - Type: String (max 200 characters)
  - Constraints: Not null, length 1-200 characters
  - Description: Title of the task (required)

- `description`: Optional detailed description of the task
  - Type: Text (optional)
  - Constraints: Optional
  - Description: Detailed description of the task (optional)

- `completed`: Boolean indicating if the task is completed
  - Type: Boolean
  - Constraints: Not null, default false
  - Description: Whether the task is completed or not

- `created_at`: Timestamp when the task was created
  - Type: DateTime/Timestamp
  - Constraints: Not null, default to current timestamp
  - Description: When the task was created

- `updated_at`: Timestamp when the task was last updated
  - Type: DateTime/Timestamp
  - Constraints: Not null, default to current timestamp
  - Description: When the task was last updated

#### Indexes
- `idx_tasks_user_id`: Index on user_id field for efficient filtering by user
- `idx_tasks_completed`: Index on completed field for efficient status-based queries
- `idx_tasks_created_at`: Index on created_at field for chronological ordering

#### Constraints
- `fk_tasks_user_id`: Foreign key constraint linking user_id to users.id with cascade delete
- `chk_task_title_length`: Check constraint ensuring title length is between 1 and 200 characters

## Relationships

### User-Task Relationship
- **Relationship Type**: One-to-Many
- **Description**: One user can have many tasks
- **Implementation**: Foreign key constraint from tasks.user_id to users.id
- **Cascade Behavior**: When a user is deleted, all their tasks are also deleted

## Data Ownership Rules

### Rule 1: User-Task Association
- Every task must be associated with exactly one user
- The user_id field in the tasks table must correspond to a valid user in the users table
- Foreign key constraint ensures referential integrity

### Rule 2: Exclusive Access Rights
- Each user has exclusive access rights to their own tasks
- Users cannot access, modify, or delete tasks belonging to other users
- This rule is enforced at both the application and database levels

### Rule 3: Data Isolation
- The database schema is designed to prevent cross-user data access
- All queries must include a filter for the user_id to ensure data isolation
- No direct cross-user data access is possible through the schema design

## Backend Filtering Requirements

### Requirement 1: Mandatory User_ID Filtering
- The backend MUST always filter queries by user_id when accessing tasks
- All SELECT, UPDATE, and DELETE operations on tasks MUST include a WHERE clause filtering by user_id
- This prevents accidental access to other users' data

### Requirement 2: Filter Implementation
- All task queries must include: `WHERE user_id = :authenticated_user_id`
- The authenticated_user_id must come from the validated JWT token
- This applies to all task-related endpoints

### Requirement 3: Ownership Verification
- Before performing any operation on a task, verify that the task belongs to the authenticated user
- If the user_id in the JWT token doesn't match the task's user_id, return 403 Forbidden
- This verification must happen at the application level before database access

### Requirement 4: Query Examples
- **Get User's Tasks**: `SELECT * FROM tasks WHERE user_id = :user_id ORDER BY created_at DESC`
- **Get Specific Task**: `SELECT * FROM tasks WHERE id = :task_id AND user_id = :user_id`
- **Update Task**: `UPDATE tasks SET title = :title, ... WHERE id = :task_id AND user_id = :user_id`
- **Delete Task**: `DELETE FROM tasks WHERE id = :task_id AND user_id = :user_id`

## Security Considerations

### Data Isolation
- The schema enforces user data isolation through the user_id foreign key
- All queries must filter by user_id to ensure users only access their own data
- No direct cross-user data access is possible through the schema design

### Application-Level Enforcement
- The backend application must implement strict user_id filtering
- All database queries must be constructed with user_id constraints
- Input validation must ensure user_id comes from authenticated session

### Access Control
- Database access should be restricted to the application backend only
- No direct database access for end users
- Application-level authentication and authorization required for all data operations

## Performance Optimizations

### Indexing Strategy
- Index on tasks.user_id for efficient user-based filtering (critical for data isolation)
- Index on tasks.completed for efficient status-based queries
- Index on tasks.created_at for chronological ordering

### Query Optimization
- All queries should leverage the user_id index for optimal performance
- Consider composite indexes for complex filtering scenarios
- Monitor query performance to ensure user_id filtering is efficient

## Migration Strategy

### Initial Schema Creation
1. Create users table (managed by Better Auth)
2. Create tasks table with all constraints and indexes
3. Verify foreign key relationships
4. Test data insertion and retrieval with proper user_id filtering

### Future Schema Changes
- Use Alembic for database migrations
- Maintain backward compatibility when possible
- Plan for zero-downtime deployments
- Test migrations on staging before production
- Ensure data ownership rules remain intact during schema changes

## Data Validation Rules

### Task Creation Validation
- Title must be between 1 and 200 characters
- Description must not exceed 1000 characters
- User_id must correspond to an existing user
- Completed field defaults to false

### Task Update Validation
- Only the task owner can update their tasks
- Title must remain between 1 and 200 characters
- User_id cannot be changed (enforced by business logic)

### Task Deletion Validation
- Only the task owner can delete their tasks
- Verify task exists and belongs to authenticated user before deletion
- Handle cascade effects appropriately

## Error Handling

### Ownership Violations
- When a user attempts to access another user's task, return 403 Forbidden
- Log ownership violation attempts for security monitoring
- Provide generic error messages to prevent information disclosure

### Data Integrity Errors
- Handle foreign key constraint violations appropriately
- Validate user_id exists before creating tasks
- Manage cascade delete operations properly