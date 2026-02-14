# Database Schema Specification

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## Schema Overview

This document specifies the database schema for the Todo Web Application using Neon Serverless PostgreSQL. The schema includes tables for users (managed by Better Auth) and tasks, with appropriate relationships and constraints to ensure data integrity and user isolation.

## Database Configuration

- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel (combines SQLAlchemy and Pydantic)
- **Connection**: Async connections using asyncpg driver
- **Migration Tool**: Alembic

## Tables

### 1. Users Table (Managed by Better Auth)

The users table is managed by Better Auth and contains user account information.

#### Schema
```sql
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### Fields
- `id`: String identifier for the user (primary key)
  - Type: TEXT
  - Constraints: Primary key, not null
  - Description: Unique identifier for the user account

- `email`: User's email address
  - Type: TEXT
  - Constraints: Unique, not null
  - Description: User's email used for authentication

- `name`: User's display name
  - Type: TEXT
  - Constraints: Not null
  - Description: User's display name

- `created_at`: Timestamp when the user account was created
  - Type: TIMESTAMP WITH TIME ZONE
  - Constraints: Not null, default to current timestamp
  - Description: When the user account was created

#### Indexes
- `idx_users_email`: Index on email field for efficient lookups during authentication

### 2. Tasks Table

The tasks table stores user tasks with appropriate constraints and relationships.

#### Schema
```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id TEXT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_tasks_user_id FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### Fields
- `id`: Integer identifier for the task (primary key)
  - Type: SERIAL
  - Constraints: Primary key, auto-incrementing
  - Description: Unique identifier for each task

- `user_id`: String identifier for the user who owns the task
  - Type: TEXT
  - Constraints: Not null, foreign key to users.id
  - Description: References the user who owns this task

- `title`: Title of the task
  - Type: VARCHAR(200)
  - Constraints: Not null, length 1-200 characters
  - Description: Title of the task (required)

- `description`: Optional detailed description of the task
  - Type: TEXT
  - Constraints: Optional
  - Description: Detailed description of the task (optional, max 1000 characters)

- `completed`: Boolean indicating if the task is completed
  - Type: BOOLEAN
  - Constraints: Not null, default false
  - Description: Whether the task is completed or not

- `created_at`: Timestamp when the task was created
  - Type: TIMESTAMP WITH TIME ZONE
  - Constraints: Not null, default to current timestamp
  - Description: When the task was created

- `updated_at`: Timestamp when the task was last updated
  - Type: TIMESTAMP WITH TIME ZONE
  - Constraints: Not null, default to current timestamp
  - Description: When the task was last updated

#### Indexes
- `idx_tasks_user_id`: Index on user_id field for efficient filtering by user
- `idx_tasks_completed`: Index on completed field for efficient status-based queries
- `idx_tasks_created_at`: Index on created_at field for chronological ordering

#### Constraints
- `fk_tasks_user_id`: Foreign key constraint linking user_id to users.id with cascade delete
- `chk_task_title_length`: Check constraint ensuring title length is between 1 and 200 characters
- `chk_task_description_length`: Check constraint ensuring description length is max 1000 characters

## Relationships

### User-Task Relationship
- **Relationship Type**: One-to-Many
- **Description**: One user can have many tasks
- **Implementation**: Foreign key constraint from tasks.user_id to users.id
- **Cascade Behavior**: When a user is deleted, all their tasks are also deleted

## Data Integrity Rules

### Referential Integrity
- Foreign key constraints ensure that every task references a valid user
- Cascade delete ensures that when a user is deleted, their tasks are also removed

### Domain Constraints
- Task titles must be between 1 and 200 characters
- Task descriptions must not exceed 1000 characters
- Task completion status defaults to false
- Timestamps are automatically managed by the database

## Security Considerations

### Data Isolation
- The schema enforces user data isolation through the user_id foreign key
- All queries must filter by user_id to ensure users only access their own data
- No direct cross-user data access is possible through the schema design

### Access Control
- Database access should be restricted to the application backend only
- No direct database access for end users
- Application-level authentication and authorization required for all data operations

## Performance Optimizations

### Indexing Strategy
- Index on tasks.user_id for efficient user-based filtering
- Index on tasks.completed for efficient status-based queries
- Index on tasks.created_at for chronological ordering

### Partitioning
- Consider partitioning the tasks table by user_id if the dataset grows significantly
- Time-based partitioning could be implemented on created_at if needed

## Migration Strategy

### Initial Schema Creation
1. Create users table (managed by Better Auth)
2. Create tasks table with all constraints and indexes
3. Verify foreign key relationships
4. Test data insertion and retrieval

### Future Schema Changes
- Use Alembic for database migrations
- Maintain backward compatibility when possible
- Plan for zero-downtime deployments
- Test migrations on staging before production

## Sample Queries

### Get User's Tasks
```sql
SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC;
```

### Create Task
```sql
INSERT INTO tasks (user_id, title, description, completed) 
VALUES ($1, $2, $3, $4) 
RETURNING *;
```

### Update Task
```sql
UPDATE tasks 
SET title = $2, description = $3, completed = $4, updated_at = CURRENT_TIMESTAMP
WHERE id = $1 AND user_id = $5
RETURNING *;
```

### Delete Task
```sql
DELETE FROM tasks WHERE id = $1 AND user_id = $2;
```

### Get Completed Tasks for User
```sql
SELECT * FROM tasks 
WHERE user_id = $1 AND completed = TRUE 
ORDER BY created_at DESC;
```