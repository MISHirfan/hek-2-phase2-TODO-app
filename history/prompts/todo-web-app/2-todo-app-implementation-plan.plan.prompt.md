---
id: 2
title: Todo App Implementation Plan
stage: plan
date: 2026-02-14
surface: agent
model: gpt-4o
feature: todo-web-app
branch: main
user: user
command: /sp.plan
labels: [plan, todo-app, fullstack]
links:
  spec: specs/todo-web-app/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/todo-web-app/plan.md
 - specs/todo-web-app/research.md
 - specs/todo-web-app/data-model.md
 - specs/todo-web-app/contracts/task-api-contract.md
 - specs/todo-web-app/quickstart.md
 - specs/todo-web-app/checklists/requirements.md
tests:
 - null
---

## Prompt

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

1. **Setup**: Run `.specify/scripts/powershell/setup-plan.ps1 -Json` from repo root and parse JSON for FEATURE_SPEC, IMPL_PLAN, SPECS_DIR, BRANCH. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Load context**: Read FEATURE_SPEC and `.specify/memory/constitution.md`. Load IMPL_PLAN template (already copied).

3. **Execute plan workflow**: Follow the structure in IMPL_PLAN template to:
   - Fill Technical Context (mark unknowns as "NEEDS CLARIFICATION")
   - Fill Constitution Check section from constitution
   - Evaluate gates (ERROR if violations unjustified)
   - Phase 0: Generate research.md (resolve all NEEDS CLARIFICATION)
   - Phase 1: Generate data-model.md, contracts/, quickstart.md
   - Phase 1: Update agent context by running the agent script
   - Re-evaluate Constitution Check post-design

4. **Stop and report**: Command ends after Phase 2 planning. Report branch, IMPL_PLAN path, and generated artifacts.

## Phases

### Phase 0: Outline & Research

1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:

   ```text
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

### Phase 1: Design & Contracts

**Prerequisites:** `research.md` complete

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Agent context update**:
   - Run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType qwen`
   - These scripts detect which AI agent is in use
   - Update the appropriate agent-specific context file
   - Add only new technology from current plan
   - Preserve manual additions between markers

**Output**: data-model.md, /contracts/*, quickstart.md, agent-specific file

## Key rules

- Use absolute paths
- ERROR on gate failures or unresolved clarifications

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage
   - Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing:
   - Generate Title: 3–7 words (slug for filename)
   - Route is automatically determined by stage:
     - `constitution` → `history/prompts/constitution/`
     - Feature stages → `history/prompts/<feature-name>/` (spec, plan, tasks, red, green, refactor, explainer, misc)
     - `general` → `history/prompts/general/`

3) Create and Fill PHR (Shell first; fallback agent‑native)
   - Run: `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`
   - Open the file and fill remaining placeholders (YAML + body), embedding full PROMPT_TEXT (verbatim) and concise RESPONSE_TEXT.
   - If the script fails:
     - Read `.specify/templates/phr-template.prompt.md` (or `templates/…`)
     - Allocate an ID; compute the output path based on stage from step 2; write the file
     - Fill placeholders and embed full PROMPT_TEXT and concise RESPONSE_TEXT

4) Validate + report
   - No unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title.
   - On failure: warn, don't block. Skip only for `/sp.phr`.


/sp.plan @specs/sp.specify.md read and generate a **full task plan** for Phase II Todo Full-Stack Web Application.

Purpose:
Create a complete, step-by-step plan so Qwen can implement every feature of the web app according to the project requirements.

Include **all requirements**:

---

## 1️⃣ Backend Tasks
- Setup FastAPI project and main.py
- Connect to Neon Serverless PostgreSQL via SQLModel
- Create `users` table (Better Auth managed)
- Create `tasks` table with fields: id, user_id, title, description, completed, created_at, updated_at
- Create indexes: tasks.user_id, tasks.completed
- Implement JWT middleware to verify `Authorization: Bearer <token>` and extract user_id
- Implement REST API endpoints:
  - GET `/api/{user_id}/tasks` (list tasks with optional status & sort)
  - POST `/api/{user_id}/tasks` (create task)
  - GET `/api/{user_id}/tasks/{id}` (task details)
  - PUT `/api/{user_id}/tasks/{id}` (update task)
  - DELETE `/api/{user_id}/tasks/{id}` (delete task)
  - PATCH `/api/{user_id}/tasks/{id}/complete` (toggle completion)
- Enforce task ownership: users can only access their tasks
- Handle errors properly (401, 403, 404, validation errors)
- Return all responses as JSON

---

## 2️⃣ Frontend Tasks
- Setup Next.js 16+ project with App Router, TypeScript, Tailwind CSS
- Pages:
  - Login page (Better Auth login)
  - Signup page (user registration)
  - Dashboard page (shows all tasks)
  - Task List page (filter, sort, display)
  - Task Create/Edit page
- Components:
  - TaskList, TaskItem, TaskForm, AuthForm, Navbar
- Integrate JWT token for all API calls
- Protect routes: unauthenticated users redirected to login
- Responsive design for desktop + mobile
- Show loading, empty, and error states

---

## 3️⃣ Authentication Tasks
- Configure Better Auth to issue JWT tokens
- Token expiry: 7 days
- Backend JWT verification using shared secret `BETTER_AUTH_SECRET`
- Handle unauthorized requests (401) and forbidden access (403)
- Ensure stateless authentication

---

## 4️⃣ Integration Tasks
- Connect frontend API calls to backend endpoints
- Pass JWT token in headers
- Ensure only authenticated user data visible
- Test task CRUD from frontend
- Verify API error handling is properly shown in UI

---

## 5️⃣ Testing Tasks
- Unit tests for backend endpoints
- Unit tests for frontend components
- Integration tests for full-stack functionality
- Test multi-user isolation: one user cannot see another's tasks
- Test task creation, update, delete, complete

---

## 6️⃣ Workflow & Conventions
- Reference all specs using `@specs/...`
- Implement tasks in the order: Backend → Frontend → Integration → Testing → Review
- Update specs if requirements change
- Follow monorepo structure:
  - `/backend/`
  - `/frontend/`
  - `/specs/`
  - `.spec-kit/`

---

## 7️⃣ Output
- Task plan must be **step-by-step, structured, and ready for implementation**
- Include all backend, frontend, database, auth, integration, and testing tasks
- Ensure nothing is skipped for Phase II
- Save as `@specs/sp.plan.md`

## Response snapshot

I've successfully completed the implementation plan for the Todo Full-Stack Web Application. Here's what has been completed:

**Files Created/Updated:**
1. `specs/todo-web-app/plan.md` - Complete implementation plan with technical context, constitution check, and project structure
2. `specs/todo-web-app/research.md` - Research findings on technology decisions
3. `specs/todo-web-app/data-model.md` - Detailed data model for the application
4. `specs/todo-web-app/contracts/task-api-contract.md` - API contract specification
5. `specs/todo-web-app/quickstart.md` - Quickstart guide for setting up the application

**Plan Highlights:**
- Comprehensive technical context with language versions, dependencies, and constraints
- Constitution check ensuring all principles are met
- Detailed project structure for both documentation and source code
- Phase 1 completion with all required artifacts
- Re-evaluated constitution check post-design

The implementation plan is now complete and ready for the next phase. You can proceed with `/sp.tasks` to break the plan into specific implementation tasks.

## Outcome

- ✅ Impact: Created comprehensive implementation plan for Todo Full-Stack Web Application
- 🧪 Tests: No tests required for this planning task
- 📁 Files: Created/updated 6 files including plan, research, data model, contracts, and quickstart guide
- 🔁 Next prompts: Ready to proceed with task breakdown using /sp.tasks
- 🧠 Reflection: The plan comprehensively covers all requirements from the original specification

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A