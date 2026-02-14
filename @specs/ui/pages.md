# UI Pages Specification - Phase II

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## Page Overview

This document specifies the pages for Phase II of the Todo Web Application using Next.js 16+ with App Router, TypeScript, and Tailwind CSS. Each page serves a specific purpose in the user journey and implements authentication protection and JWT handling.

## Frontend Stack

- **Framework**: Next.js 16+
- **Router**: App Router (app directory)
- **Language**: TypeScript
- **Styling**: Tailwind CSS

## Page Structure

### Layout Convention
Each page follows a consistent layout structure using Next.js App Router:
- Root layout (app/layout.tsx) with common elements
- Page-specific layouts when needed
- Client components for interactivity
- Server components for initial data fetching

### Authentication Protection

#### Protected Routes Implementation
- Use Next.js middleware to protect routes under `/dashboard`, `/tasks`, etc.
- Redirect unauthenticated users to `/login`
- Check for valid JWT in cookies/local storage
- Server-side rendering respects authentication status

#### Middleware Configuration
- Match routes requiring authentication
- Verify JWT validity before page load
- Redirect to login page if authentication fails
- Preserve intended destination in URL parameters

## Pages

### 1. Login Page

#### Purpose
Allows existing users to authenticate and access their accounts.

#### URL
`/login`

#### Components Used
- AuthForm (configured for login mode)
- Navbar (minimal version without user menu)

#### Layout Structure
```
Root Layout
├── Navbar
├── Main Content Area
│   ├── Page Title: "Login to Your Account"
│   ├── AuthForm - Login Mode
│   └── Link: "Don't have an account? Sign up"
└── Footer
```

#### Functionality
- Provides email and password fields
- Handles login submission via Better Auth
- Stores JWT in secure cookie or localStorage
- Redirects to dashboard on successful authentication
- Links to signup page for new users

#### States
- Default: Shows login form
- Loading: Shows spinner during authentication request
- Error: Shows error message from authentication failure

#### Authentication
- Public page (no authentication required)
- Redirects to dashboard if user is already authenticated
- Uses Better Auth client for authentication flow

#### JWT Handling
- JWT stored securely after successful login
- Token refreshed automatically before expiration
- Token cleared on logout

#### Responsive Behavior
- Centered form on all screen sizes
- Adjusts padding based on viewport width
- Maintains touch-friendly input sizes
- Mobile-first design approach

---

### 2. Signup Page

#### Purpose
Allows new users to create an account and register with the application.

#### URL
`/signup`

#### Components Used
- AuthForm (configured for signup mode)
- Navbar (minimal version without user menu)

#### Layout Structure
```
Root Layout
├── Navbar
├── Main Content Area
│   ├── Page Title: "Create Your Account"
│   ├── AuthForm - Signup Mode
│   └── Link: "Already have an account? Log in"
└── Footer
```

#### Functionality
- Provides email, name, and password fields
- Handles registration submission via Better Auth
- Stores JWT in secure cookie or localStorage
- Redirects to dashboard on successful registration
- Links to login page for existing users

#### States
- Default: Shows signup form
- Loading: Shows spinner during registration request
- Error: Shows error message from registration failure

#### Authentication
- Public page (no authentication required)
- Redirects to dashboard if user is already authenticated
- Uses Better Auth client for registration flow

#### JWT Handling
- JWT issued upon successful registration
- Token stored securely after registration
- Token cleared on logout

#### Responsive Behavior
- Centered form on all screen sizes
- Adjusts padding based on viewport width
- Maintains touch-friendly input sizes
- Mobile-first design approach

---

### 3. Dashboard Page

#### Purpose
Provides an overview of the user's tasks and quick access to common actions.

#### URL
`/dashboard`

#### Components Used
- Navbar (full version with user menu)
- TaskList (with default filters)
- TaskItem (for each task in the list)

#### Layout Structure
```
Protected Layout
├── Navbar
├── Main Content Area
│   ├── Page Title: "Dashboard"
│   ├── Welcome Message: "Hello, {user.name}!"
│   ├── Task Summary Cards: Total, Pending, Completed
│   ├── Recent Tasks Section
│   ├── Quick Actions: Add Task Button
│   └── TaskList - Recent Tasks
└── Footer
```

#### Functionality
- Shows welcome message with user's name
- Displays summary cards with task counts
- Lists recent tasks
- Provides quick access to add new tasks
- Links to full task list page
- Fetches user data server-side when possible

#### States
- Loading: Shows skeleton loaders while data loads
- Empty: Shows message when no tasks exist
- Loaded: Shows task summary and recent tasks
- Error: Shows error message if data load fails

#### Authentication
- Protected page (authentication required)
- Redirects to login if user is not authenticated
- Verifies JWT validity before rendering

#### JWT Handling
- JWT attached to all API requests from this page
- Token validated before data fetching
- Automatic token refresh if needed

#### Task UI States
- Loading: Skeleton loaders during data fetch
- Empty: Friendly message when no tasks exist
- Error: Clear error message with retry option

#### Responsive Behavior
- Summary cards stack vertically on small screens
- Task list adjusts column count based on screen width
- Maintains readability across all devices
- Touch-friendly controls on mobile

---

### 4. Task List Page

#### Purpose
Displays all tasks for the authenticated user with filtering and sorting options.

#### URL
`/tasks`

#### Components Used
- Navbar (full version with user menu)
- TaskList (with filtering and sorting controls)
- TaskItem (for each task in the list)

#### Layout Structure
```
Protected Layout
├── Navbar
├── Main Content Area
│   ├── Page Title: "My Tasks"
│   ├── Filter Controls: All/Pending/Completed
│   ├── Sort Controls: Dropdowns for sort criteria and order
│   ├── Add Task Button
│   └── TaskList - All User Tasks
└── Footer
```

#### Functionality
- Shows all tasks for the authenticated user
- Provides filtering by completion status
- Provides sorting by various criteria
- Allows adding new tasks
- Enables bulk actions if implemented
- Server-side rendering for initial task load

#### States
- Loading: Shows skeleton loaders while data loads
- Empty: Shows message when no tasks exist
- Filtered: Shows filtered task list
- Loaded: Shows complete task list
- Error: Shows error message if data load fails

#### Authentication
- Protected page (authentication required)
- Redirects to login if user is not authenticated
- Verifies JWT validity before rendering

#### JWT Handling
- JWT attached to all API requests from this page
- Token validated before data fetching
- Automatic token refresh if needed

#### Task UI States
- Loading: Skeleton loaders during data fetch
- Empty: Helpful message with option to create first task
- Error: Clear error message with retry option

#### Responsive Behavior
- Filter and sort controls stack vertically on small screens
- Task list adjusts layout based on screen width
- Action buttons adapt to available space
- Mobile-optimized controls

---

### 5. Task Create/Edit Page

#### Purpose
Provides a dedicated page for creating new tasks or editing existing ones.

#### URL
- Create: `/tasks/new`
- Edit: `/tasks/[id]/edit`

#### Components Used
- Navbar (full version with user menu)
- TaskForm (pre-filled for editing)
- ConfirmationDialog (for unsaved changes warning)

#### Layout Structure
```
Protected Layout
├── Navbar
├── Main Content Area
│   ├── Page Title: "Create Task" or "Edit Task: {task.title}"
│   ├── Breadcrumbs: Dashboard > Tasks > Create/Edit
│   ├── TaskForm
│   └── Action Buttons: Save, Cancel, Delete (for edit mode)
└── Footer
```

#### Functionality
- Create mode: Blank form for new task
- Edit mode: Pre-filled form with existing task data
- Validates form inputs before submission
- Provides save and cancel options
- Delete button available in edit mode (with confirmation)
- Server-side validation and error handling

#### States
- Create: Shows blank form
- Edit: Shows pre-filled form with existing data
- Loading: Shows spinner during save operations
- Error: Shows validation or API error messages
- Unsaved Changes: Shows confirmation dialog when navigating away

#### Authentication
- Protected page (authentication required)
- Redirects to login if user is not authenticated
- Verifies JWT validity before rendering

#### JWT Handling
- JWT attached to all API requests from this page
- Token validated before data fetching/updating
- Automatic token refresh if needed

#### Task UI States
- Loading: Spinner during form load/save
- Error: Validation errors displayed near fields
- Success: Confirmation message after save

#### Responsive Behavior
- Form fields stack vertically on small screens
- Action buttons adjust layout based on available space
- Maintains readability across all devices
- Touch-friendly form controls

## Common Page Behaviors

### Protected Routes Behavior
- Middleware checks for valid JWT before page load
- Unauthenticated users redirected to login
- Intended destination preserved in URL parameters
- Server-side rendering respects authentication status

### JWT Attachment to API Requests
- Client-side service handles JWT inclusion
- Authorization header: `Bearer {token}` added to requests
- Token refresh before expiration
- Error handling for invalid/expired tokens

### Task UI States Implementation
- Loading: Skeleton loaders maintain layout structure
- Empty: Encouraging messages with clear CTAs
- Error: Informative messages with recovery options
- Success: Positive feedback for user actions

## Responsive Layout Rules

### Breakpoints
- Mobile: 0px to 639px
- Tablet: 640px to 767px
- Desktop: 768px to 1023px
- Large Desktop: 1024px+

### Grid Systems
- Mobile-first flexbox and grid layouts
- Responsive columns that adapt to screen size
- Consistent spacing using Tailwind's spacing scale
- Fluid typography that scales appropriately

### Component Adaptation
- Navigation collapses to hamburger menu on mobile
- Forms stack vertically on smaller screens
- Data tables become scrollable or card-based on mobile
- Touch targets maintain minimum 44px size

## Performance Considerations

### Next.js Optimizations
- Server-side rendering for initial page load
- Client-side hydration for interactivity
- Code splitting at route level
- Image optimization with Next.js Image component

### Data Fetching
- Server-side fetching for initial data when possible
- Client-side fetching for dynamic updates
- Caching strategies to minimize API calls
- Optimistic updates for better UX

### Bundle Optimization
- Tree-shaking to remove unused code
- Dynamic imports for non-critical components
- Preloading critical resources
- Minification and compression