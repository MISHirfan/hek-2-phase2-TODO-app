# Todo Full-Stack Web Application - Monorepo Guide

## Project Overview

This repository contains a full-stack Todo application with:
- Frontend: Next.js 16+ application with TypeScript and Tailwind CSS
- Backend: FastAPI application with Python and SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth with JWT

## Repository Structure

```
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API and auth services
│   │   └── styles/          # Global styles
│   ├── package.json         # Node.js dependencies
│   ├── tsconfig.json        # TypeScript configuration
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── CLAUDE.md            # Frontend-specific guide for Claude
│
├── backend/                 # FastAPI backend application
│   ├── src/
│   │   ├── models/          # Database models
│   │   ├── services/        # Business logic
│   │   └── api/             # API routes and main application
│   ├── requirements.txt     # Python dependencies
│   └── CLAUDE.md            # Backend-specific guide for Claude
│
├── specs/                   # Project specifications
│   ├── overview.md          # High-level project overview
│   ├── architecture.md      # System architecture
│   ├── features/
│   │   ├── task-crud.md     # Task CRUD functionality
│   │   └── authentication.md # Authentication system
│   ├── api/
│   │   └── rest-endpoints.md # API endpoint specifications
│   ├── database/
│   │   └── schema.md        # Database schema
│   ├── ui/
│   │   ├── components.md    # UI component specifications
│   │   └── pages.md         # UI page specifications
│   └── todo-web-app/        # Feature-specific specs
│       ├── spec.md          # Feature specification
│       ├── plan.md          # Implementation plan
│       ├── research.md      # Research findings
│       ├── data-model.md    # Data model
│       ├── quickstart.md    # Quickstart guide
│       ├── contracts/       # API contracts
│       └── checklists/      # Quality checklists
│
├── @specs/                  # Updated specifications (latest versions)
│   ├── api/
│   │   └── rest-endpoints.md # Updated API specs
│   ├── database/
│   │   └── schema.md        # Updated database specs
│   ├── features/
│   │   └── authentication.md # Updated auth specs
│   └── ui/
│       ├── components.md    # Updated component specs
│       └── pages.md         # Updated page specs
│
├── history/                 # Prompt history records
│   └── prompts/
│       ├── constitution/
│       ├── todo-web-app/    # Feature-specific history
│       └── general/
│
├── .specify/                # Spec-Kit Plus configuration
│   ├── memory/              # Project constitution
│   ├── scripts/             # Automation scripts
│   └── templates/           # Template files
│
├── CLAUDE.md               # This file (root guide)
├── QWEN.md                 # Qwen-specific configurations
└── README.md               # Project README
```

## Getting Started

### For Frontend Development
See `frontend/CLAUDE.md` for frontend-specific instructions.

### For Backend Development
See `backend/CLAUDE.md` for backend-specific instructions.

## Key Technologies

- **Frontend**: Next.js 16+, TypeScript, Tailwind CSS
- **Backend**: Python 3.11+, FastAPI, SQLModel
- **Database**: PostgreSQL (Neon Serverless)
- **Authentication**: Better Auth with JWT
- **API**: RESTful endpoints with JSON responses

## Development Workflow

1. Review specifications in the `specs/` directory
2. Follow the implementation plan in `specs/todo-web-app/plan.md`
3. Implement frontend features following `@specs/ui/` guidelines
4. Implement backend features following API specifications in `@specs/api/`
5. Ensure database schema compliance with `@specs/database/` specifications
6. Test authentication flow per `@specs/features/authentication.md`

## Phase II Requirements (Current Focus)

- Task CRUD operations as web app
- RESTful API with proper endpoints
- User authentication with Better Auth
- JWT-secured backend
- Multi-user data isolation

## Important Notes

- All API endpoints require JWT authentication
- Users can only access their own data
- Follow the specifications in `@specs/` for the most up-to-date requirements
- Use the component specifications in `@specs/ui/components.md` for UI consistency
- Follow the page specifications in `@specs/ui/pages.md` for navigation structure