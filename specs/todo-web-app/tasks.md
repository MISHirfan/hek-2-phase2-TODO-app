---

description: "Task list template for feature implementation"
---

# Tasks: Todo Full-Stack Web Application

**Input**: Design documents from `/specs/todo-web-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

<!--
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.

  The /sp.tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/

  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment

  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure per implementation plan with backend/ and frontend/ directories
- [X] T002 Initialize Python project with FastAPI, SQLModel dependencies in backend/
- [X] T003 Initialize Next.js 16+ project with TypeScript, Tailwind CSS in frontend/
- [X] T004 [P] Configure linting and formatting tools for both frontend and backend

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [X] T005 Setup database schema and migrations framework with Neon Serverless PostgreSQL
- [X] T006 [P] Implement authentication/authorization framework with Better Auth
- [X] T007 [P] Setup API routing and middleware structure for JWT verification
- [X] T008 Create base models/entities that all stories depend on (User and Task models)
- [X] T009 Configure error handling and logging infrastructure
- [X] T010 Setup environment configuration management with BETTER_AUTH_SECRET

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration and Authentication (Priority: P1) 🎯 MVP

**Goal**: Enable users to register and authenticate with the application

**Independent Test**: Can be fully tested by registering a new user account and verifying successful login, delivering the ability to create a user identity in the system.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T011 [P] [US1] Contract test for authentication endpoints in tests/contract/test_auth.py
- [X] T012 [P] [US1] Integration test for user registration flow in tests/integration/test_auth.py

### Implementation for User Story 1

- [X] T013 [P] [US1] Create User model in backend/src/models/user.py
- [X] T014 [P] [US1] Create authentication service in backend/src/services/auth.py
- [X] T015 [US1] Implement authentication routes in backend/src/api/routes/auth.py
- [X] T016 [US1] Create AuthForm component in frontend/src/components/AuthForm.tsx
- [X] T017 [US1] Create login page in frontend/src/pages/login.tsx
- [X] T018 [US1] Create signup page in frontend/src/pages/signup.tsx
- [X] T019 [US1] Implement JWT token handling in frontend/src/services/auth.ts
- [X] T020 [US1] Add protected route middleware in frontend
- [X] T021 [US1] Add authentication state management in frontend

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Task Management (Priority: P2)

**Goal**: Allow authenticated users to create, view, update, and delete their personal tasks

**Independent Test**: Can be fully tested by creating, viewing, updating, and deleting tasks as an authenticated user, delivering the complete task management experience.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [X] T022 [P] [US2] Contract test for task endpoints in tests/contract/test_tasks.py
- [X] T023 [P] [US2] Integration test for task CRUD flow in tests/integration/test_tasks.py

### Implementation for User Story 2

- [X] T024 [P] [US2] Create Task model in backend/src/models/task.py
- [X] T025 [P] [US2] Create task service in backend/src/services/task_service.py
- [X] T026 [US2] Implement task routes in backend/src/api/routes/tasks.py
- [X] T027 [US2] Create TaskList component in frontend/src/components/TaskList.tsx
- [X] T028 [US2] Create TaskItem component in frontend/src/components/TaskItem.tsx
- [X] T029 [US2] Create TaskForm component in frontend/src/components/TaskForm.tsx
- [X] T030 [US2] Create dashboard page in frontend/src/pages/dashboard.tsx
- [X] T031 [US2] Create tasks list page in frontend/src/pages/tasks/index.tsx
- [X] T032 [US2] Create task detail/edit page in frontend/src/pages/tasks/[id].tsx
- [X] T033 [US2] Implement API service for tasks in frontend/src/services/api.ts
- [X] T034 [US2] Integrate JWT token attachment to API requests in frontend

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Task Filtering and Organization (Priority: P3)

**Goal**: Allow users to organize and filter their tasks by status and sort them by different criteria

**Independent Test**: Can be fully tested by applying different filters and sorting options to the task list, delivering improved task organization capabilities.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [X] T035 [P] [US3] Contract test for filtering/sorting endpoints in tests/contract/test_task_filters.py
- [X] T036 [P] [US3] Integration test for filtering/sorting flow in tests/integration/test_task_filters.py

### Implementation for User Story 3

- [X] T037 [P] [US3] Enhance task service with filtering/sorting capabilities in backend/src/services/task_service.py
- [X] T038 [US3] Update task routes to support query parameters in backend/src/api/routes/tasks.py
- [X] T039 [US3] Enhance TaskList component with filter controls in frontend/src/components/TaskList.tsx
- [X] T040 [US3] Add sorting functionality to TaskList component in frontend/src/components/TaskList.tsx
- [X] T041 [US3] Update dashboard to support filtering/sorting in frontend/src/pages/dashboard.tsx
- [X] T042 [US3] Update tasks list page with advanced filtering in frontend/src/pages/tasks/index.tsx

**Checkpoint**: All user stories should now be independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T043 [P] Documentation updates in docs/
- [X] T044 Code cleanup and refactoring
- [X] T045 Performance optimization across all stories
- [X] T046 [P] Additional unit tests (if requested) in tests/unit/
- [X] T047 Security hardening
- [X] T048 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for authentication endpoints in tests/contract/test_auth.py"
Task: "Integration test for user registration flow in tests/integration/test_auth.py"

# Launch all models for User Story 1 together:
Task: "Create User model in backend/src/models/user.py"
Task: "Create authentication service in backend/src/services/auth.py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence