# Frontend Development Guide - Todo Application

## Project Overview

This frontend is a Next.js 16+ application with TypeScript and Tailwind CSS that provides the user interface for the Todo application. It communicates with the backend API to manage tasks and handle user authentication.

## Directory Structure

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── TaskList.tsx
│   │   ├── TaskItem.tsx
│   │   ├── TaskForm.tsx
│   │   ├── AuthForm.tsx
│   │   └── Navbar.tsx
│   ├── pages/           # Page components
│   │   ├── login.tsx
│   │   ├── signup.tsx
│   │   ├── dashboard.tsx
│   │   ├── tasks/
│   │   │   ├── index.tsx
│   │   │   └── [id].tsx
│   │   └── _app.tsx
│   ├── services/        # API and auth services
│   │   ├── api.ts
│   │   └── auth.ts
│   ├── utils/
│   │   └── types.ts
│   └── styles/
│       └── globals.css
├── public/              # Static assets
├── package.json         # Node.js dependencies
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── CLAUDE.md            # This file
```

## Technologies Used

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth client-side integration
- **State Management**: React state hooks and context API

## Key Features

### Authentication
- User registration and login via Better Auth
- JWT token management
- Protected routes implementation
- Session management

### Task Management
- Create, read, update, and delete tasks
- Filter and sort tasks
- Mark tasks as complete/incomplete
- Responsive UI for all device sizes

## Implementation Guidelines

### Component Development
- Follow the specifications in `@specs/ui/components.md`
- Use TypeScript interfaces for all props
- Implement responsive design with Tailwind CSS
- Ensure accessibility compliance (WCAG 2.1 AA)

### Page Development
- Follow the specifications in `@specs/ui/pages.md`
- Implement protected routes as specified
- Handle JWT attachment to API requests
- Implement proper loading, empty, and error states

### API Integration
- Use the API endpoints specified in `@specs/api/rest-endpoints.md`
- Attach JWT tokens to all authenticated requests
- Handle API errors appropriately
- Implement optimistic updates where appropriate

### Authentication Flow
- Integrate with Better Auth as specified in `@specs/features/authentication.md`
- Store JWT tokens securely
- Implement automatic token refresh
- Handle logout and session termination

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL`: Base URL for the backend API
- `NEXTAUTH_URL`: Next.js application URL
- `NEXTAUTH_SECRET`: Secret for authentication (matches BETTER_AUTH_SECRET)

## Testing Considerations

- Unit tests for component logic
- Integration tests for API interactions
- Accessibility testing
- Responsive behavior testing
- Authentication flow testing

## Performance Optimization

- Code splitting at route level
- Image optimization with Next.js Image component
- Bundle size optimization
- Caching strategies for API responses
- Client-side performance monitoring

## Security Best Practices

- Secure storage of JWT tokens
- Input validation and sanitization
- Protection against XSS and CSRF attacks
- Proper error handling without information leakage
- Secure HTTP headers