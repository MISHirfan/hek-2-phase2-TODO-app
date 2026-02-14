# UI Components Specification

**Version**: 1.0  
**Date**: 2026-02-14  
**Status**: Draft

## Component Overview

This document specifies the reusable UI components for the Todo Web Application. All components are built with React and TypeScript, styled with Tailwind CSS, and designed to be responsive across all device sizes.

## Component Architecture

### Design Principles
- Reusable and modular components
- Consistent styling with Tailwind CSS
- Responsive design for all screen sizes
- Accessibility compliance (WCAG 2.1 AA)
- Type-safe with TypeScript interfaces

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

#### Visual Elements
- Logo on the left
- Navigation links in the center
- User menu on the right (when authenticated)
- Mobile hamburger menu for smaller screens

#### States
- Authenticated: Shows user menu and logout option
- Unauthenticated: Shows login/signup options

---

### 2. TaskItem Component

#### Purpose
Displays a single task with options to edit, delete, and toggle completion.

#### Props Interface
```typescript
interface TaskItemProps {
  task: {
    id: number;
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

---

### 4. TaskForm Component

#### Purpose
Provides a form for creating and editing tasks.

#### Props Interface
```typescript
interface TaskFormProps {
  task?: {
    id?: number;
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
- Submits authentication requests
- Handles authentication errors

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

### Spacing
- Consistent spacing using Tailwind's spacing scale
- 4px base unit for consistent rhythm
- Adequate white space for readability

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible layouts that adapt to screen size
- Touch-friendly targets (minimum 44px)

## Accessibility Features

### Keyboard Navigation
- All interactive elements accessible via keyboard
- Logical tab order
- Visible focus indicators

### Screen Reader Support
- Semantic HTML elements
- Proper ARIA attributes
- Descriptive labels for interactive elements

### Color Contrast
- Minimum 4.5:1 contrast ratio for normal text
- Minimum 3:1 contrast ratio for large text
- Color-independent information indicators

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