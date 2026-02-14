# UI Components Specification - Phase II

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## Component Overview

This document specifies the reusable UI components for Phase II of the Todo Web Application using Next.js 16+ with App Router, TypeScript, and Tailwind CSS. All components are designed to be responsive across all device sizes and follow accessibility best practices.

## Frontend Stack

- **Framework**: Next.js 16+
- **Router**: App Router (app directory)
- **Language**: TypeScript
- **Styling**: Tailwind CSS

## Component Architecture

### Design Principles
- Reusable and modular components
- Consistent styling with Tailwind CSS
- Responsive design for all screen sizes
- Accessibility compliance (WCAG 2.1 AA)
- Type-safe with TypeScript interfaces
- Client and Server component patterns as appropriate

### Component Categories
- **Layout Components**: Structural elements like navigation and containers
- **Form Components**: Interactive elements for user input
- **Display Components**: Elements for showing information
- **Utility Components**: Helper components for common patterns

## Core Components

### 1. Navbar Component

#### Purpose
Provides navigation and user information across all pages.

#### Props Interface
```typescript
interface NavbarProps {
  user?: {
    name: string;
    email: string;
  };
  onLogout: () => void;
  isAuthenticated: boolean;
}
```

#### Functionality
- Displays user information when authenticated
- Shows login/logout options based on authentication status
- Includes navigation links to key sections
- Responsive design that collapses on mobile
- Server component for initial auth state, client for interactions

#### Visual Elements
- Logo on the left
- Navigation links in the center
- User menu on the right (when authenticated)
- Mobile hamburger menu for smaller screens

#### States
- Authenticated: Shows user menu and logout option
- Unauthenticated: Shows login/signup options
- Mobile: Collapsed navigation behind hamburger menu

#### JWT Handling
- Checks for JWT validity in props
- Provides logout functionality that clears JWT
- Updates UI based on authentication status

#### Responsive Behavior
- Full navigation on desktop
- Hamburger menu on mobile
- Adapts to different screen sizes
- Touch-friendly menu interactions

---

### 2. TaskItem Component

#### Purpose
Displays a single task with options to edit, delete, and toggle completion.

#### Props Interface
```typescript
interface TaskItemProps {
  task: {
    id: number;
    user_id: string;
    title: string;
    description?: string;
    completed: boolean;
    created_at: string;
    updated_at: string;
  };
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
  onToggleComplete: (taskId: number, completed: boolean) => void;
}
```

#### Functionality
- Shows task title and description
- Displays completion status with visual indicator
- Provides edit, delete, and toggle completion buttons
- Formats and displays creation/update timestamps
- Client component for interactive elements

#### Visual Elements
- Checkbox for completion status
- Task title (prominent display)
- Collapsible description
- Action buttons (edit, delete)
- Timestamp information

#### States
- Completed: Strikethrough title, different background
- Pending: Normal appearance
- Loading: Skeleton loading state during updates
- Hover: Visual feedback for interactive elements

#### JWT Handling
- Attaches JWT to API calls when updating task
- Handles authentication errors appropriately
- Refreshes token if needed before API calls

#### Task UI States
- Loading: Shows skeleton during update operations
- Error: Displays error message if update fails
- Success: Visual feedback after successful update

#### Responsive Behavior
- Stacks elements vertically on mobile
- Adjusts spacing based on screen size
- Touch-friendly action buttons
- Collapsible description on small screens

---

### 3. TaskList Component

#### Purpose
Displays a list of tasks with filtering and sorting capabilities.

#### Props Interface
```typescript
interface TaskListProps {
  tasks: Task[];
  onTaskEdit: (task: Task) => void;
  onTaskDelete: (taskId: number) => void;
  onTaskToggleComplete: (taskId: number, completed: boolean) => void;
  filter: 'all' | 'pending' | 'completed';
  sort: 'created_date' | 'title' | 'due_date';
  sortOrder: 'asc' | 'desc';
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
  onSortChange: (sort: 'created_date' | 'title' | 'due_date', order: 'asc' | 'desc') => void;
}
```

#### Functionality
- Renders multiple TaskItem components
- Applies filtering based on status
- Applies sorting based on selected criteria
- Handles filter and sort changes
- Client component for interactive filtering/sorting

#### Visual Elements
- Filter tabs (All, Pending, Completed)
- Sort dropdown with options
- Sort order toggle (ascending/descending)
- Empty state when no tasks match filters
- Loading state during data fetch

#### States
- Loading: Shows skeleton loaders
- Empty: Shows empty state message
- Filtered: Shows filtered results
- Error: Shows error message
- Sorting: Visual indicator of current sort

#### JWT Handling
- Attaches JWT to API calls when fetching/filtering tasks
- Handles authentication errors appropriately
- Refreshes token if needed before API calls

#### Task UI States
- Loading: Skeleton loaders during data fetch
- Empty: Friendly message with option to create first task
- Error: Clear error message with retry option

#### Responsive Behavior
- Filter and sort controls stack vertically on small screens
- Adjusts layout based on screen width
- Maintains readability across devices
- Touch-friendly controls on mobile

---

### 4. TaskForm Component

#### Purpose
Provides a form for creating and editing tasks.

#### Props Interface
```typescript
interface TaskFormProps {
  task?: {
    id?: number;
    user_id?: string;
    title: string;
    description?: string;
    completed?: boolean;
  };
  onSubmit: (taskData: { title: string; description?: string; completed?: boolean }) => void;
  onCancel: () => void;
  isLoading?: boolean;
  error?: string;
}
```

#### Functionality
- Pre-fills form for editing existing tasks
- Validates required fields
- Submits task data
- Cancels form submission
- Client component for form interactions

#### Visual Elements
- Title input field (required)
- Description textarea (optional)
- Completion checkbox
- Submit and cancel buttons
- Error message display

#### States
- Create mode: Blank form for new task
- Edit mode: Prefilled form for existing task
- Loading: Submit button disabled during submission
- Error: Error message display
- Validating: Visual feedback during validation

#### JWT Handling
- Attaches JWT to API calls when submitting form
- Handles authentication errors appropriately
- Refreshes token if needed before API calls

#### Task UI States
- Loading: Spinner during form submission
- Error: Validation errors displayed near fields
- Success: Confirmation feedback after save
- Dirty: Visual indication of unsaved changes

#### Responsive Behavior
- Form fields stack vertically on small screens
- Adjusts spacing based on screen size
- Maintains readability across devices
- Touch-friendly form controls

---

### 5. AuthForm Component

#### Purpose
Handles user authentication (login and signup) in a unified component.

#### Props Interface
```typescript
interface AuthFormProps {
  mode: 'login' | 'signup';
  onSubmit: (credentials: { email: string; password: string; name?: string }) => void;
  onModeChange: (mode: 'login' | 'signup') => void;
  isLoading?: boolean;
  error?: string;
}
```

#### Functionality
- Switches between login and signup modes
- Validates form inputs
- Submits authentication requests via Better Auth
- Handles authentication errors
- Client component for authentication flow

#### Visual Elements
- Mode toggle (Login/Signup)
- Email input field
- Password input field
- Name field (for signup only)
- Submit button
- Mode switch link
- Error message display

#### States
- Login mode: Email and password fields
- Signup mode: Email, password, and name fields
- Loading: Submit button disabled during submission
- Error: Error message display
- Validating: Visual feedback during validation

#### JWT Handling
- Receives JWT from Better Auth upon successful authentication
- Stores JWT securely in cookie or localStorage
- Clears JWT on logout
- Handles token refresh automatically

#### Responsive Behavior
- Form fields stack vertically on small screens
- Adjusts spacing based on screen size
- Maintains readability across devices
- Touch-friendly form controls

## Utility Components

### 1. LoadingSpinner Component

#### Purpose
Shows a loading spinner during asynchronous operations.

#### Props Interface
```typescript
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}
```

#### Functionality
- Displays animated spinner
- Configurable size
- Customizable styling
- Server or client component as needed

#### Responsive Behavior
- Adapts size based on container
- Maintains aspect ratio across devices
- Appropriate sizing for different contexts

---

### 2. ErrorMessage Component

#### Purpose
Displays error messages consistently across the application.

#### Props Interface
```typescript
interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
}
```

#### Functionality
- Shows error message with visual emphasis
- Optional dismiss button
- Accessible error announcement
- Client component for interactive dismissal

#### Responsive Behavior
- Adapts layout based on screen size
- Maintains readability across devices
- Appropriate spacing for different contexts

---

### 3. ConfirmationDialog Component

#### Purpose
Provides a modal dialog for confirming destructive actions like deletion.

#### Props Interface
```typescript
interface ConfirmationDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}
```

#### Functionality
- Modal overlay with centered content
- Confirmation and cancellation options
- Accessible keyboard navigation
- Focus trapping
- Client component for interactive behavior

#### Responsive Behavior
- Appropriately sized modal across devices
- Touch-friendly buttons
- Proper spacing on all screen sizes

## Styling Guidelines

### Color Palette
- Primary: Indigo (buttons, links, highlights)
- Secondary: Gray (backgrounds, borders)
- Success: Green (positive actions, success states)
- Danger: Red (errors, destructive actions)
- Warning: Yellow (warnings, cautionary states)

### Typography
- Font family: System font stack with fallbacks
- Headings: Bold weights for hierarchy
- Body text: Regular weights for readability
- Consistent line heights and letter spacing
- Responsive typography that scales appropriately

### Spacing
- Consistent spacing using Tailwind's spacing scale
- 4px base unit for consistent rhythm
- Adequate white space for readability
- Responsive spacing that adapts to screen size

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible layouts that adapt to screen size
- Touch-friendly targets (minimum 44px)

## JWT Handling in Components

### Token Storage
- Secure storage in HTTP-only cookies when possible
- Fallback to localStorage with additional security measures
- Proper token clearance on logout

### Request Interception
- Client-side service intercepts API requests
- Automatically attaches Authorization header with JWT
- Handles token refresh before expiration
- Redirects to login on authentication failures

### Error Handling
- Components handle authentication errors gracefully
- Clear error messaging for users
- Automatic redirection when tokens expire

## Task UI States

### Loading States
- Skeleton loaders maintain layout structure during loading
- Consistent loading indicators across components
- Appropriate loading states for different contexts

### Empty States
- Encouraging messages when no data exists
- Clear CTAs to create content
- Relevant illustrations or icons when appropriate

### Error States
- Clear, actionable error messages
- Options to retry failed operations
- Distinction between temporary and permanent errors

## Responsive Layout Rules

### Breakpoints Implementation
- Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:)
- Mobile-first approach with progressive enhancement
- Consistent breakpoint usage across components

### Component Adaptation
- Layout adjustments at each breakpoint
- Content prioritization on smaller screens
- Touch-friendly interactions on mobile devices
- Appropriate spacing adjustments for different screens

### Performance Considerations
- Conditional rendering based on screen size
- Optimized images for different resolutions
- Reduced animations on lower-powered devices

## Accessibility Features

### Keyboard Navigation
- All interactive elements accessible via keyboard
- Logical tab order
- Visible focus indicators
- Skip links for main content

### Screen Reader Support
- Semantic HTML elements
- Proper ARIA attributes
- Descriptive labels for interactive elements
- Announcements for dynamic content changes

### Color Contrast
- Minimum 4.5:1 contrast ratio for normal text
- Minimum 3:1 contrast ratio for large text
- Color-independent information indicators
- Testing with automated accessibility tools

## Testing Considerations

### Component Testing
- Unit tests for component logic
- Snapshot tests for visual consistency
- Accessibility tests
- Responsive behavior tests

### Integration Testing
- Form submission flows
- State management
- API integration points
- Error handling scenarios
- Authentication flows
- JWT handling verification