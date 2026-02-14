---
id: 1
title: Create Todo App Constitution
stage: constitution
date: 2026-02-14
surface: agent
model: gpt-4o
feature: todo-fullstack-app
branch: main
user: user
command: /sp.constitution
labels: [constitution, todo-app, fullstack]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - null
---

## Prompt

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

You are updating the project constitution at `.specify/memory/constitution.md`. This file is a TEMPLATE containing placeholder tokens in square brackets (e.g. `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`). Your job is to (a) collect/derive concrete values, (b) fill the template precisely, and (c) propagate any amendments across dependent artifacts.

Follow this execution flow:

1. Load the existing constitution template at `.specify/memory/constitution.md`.
   - Identify every placeholder token of the form `[ALL_CAPS_IDENTIFIER]`.
   **IMPORTANT**: The user might require less or more principles than the ones used in the template. If a number is specified, respect that - follow the general template. You will update the doc accordingly.

2. Collect/derive values for placeholders:
   - If user input (conversation) supplies a value, use it.
   - Otherwise infer from existing repo context (README, docs, prior constitution versions if embedded).
   - For governance dates: `RATIFICATION_DATE` is the original adoption date (if unknown ask or mark TODO), `LAST_AMENDED_DATE` is today if changes are made, otherwise keep previous.
   - `CONSTITUTION_VERSION` must increment according to semantic versioning rules:
     - MAJOR: Backward incompatible governance/principle removals or redefinitions.
     - MINOR: New principle/section added or materially expanded guidance.
     - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.
   - If version bump type ambiguous, propose reasoning before finalizing.

3. Draft the updated constitution content:
   - Replace every placeholder with concrete text (no bracketed tokens left except intentionally retained template slots that the project has chosen not to define yet—explicitly justify any left).
   - Preserve heading hierarchy and comments can be removed once replaced unless they still add clarifying guidance.
   - Ensure each Principle section: succinct name line, paragraph (or bullet list) capturing non‑negotiable rules, explicit rationale if not obvious.
   - Ensure Governance section lists amendment procedure, versioning policy, and compliance review expectations.

4. Consistency propagation checklist (convert prior checklist into active validations):
   - Read `.specify/templates/plan-template.md` and ensure any "Constitution Check" or rules align with updated principles.
   - Read `.specify/templates/spec-template.md` for scope/requirements alignment—update if constitution adds/removes mandatory sections or constraints.
   - Read `.specify/templates/tasks-template.md` and ensure task categorization reflects new or removed principle-driven task types (e.g., observability, versioning, testing discipline).
   - Read each command file in `.specify/templates/commands/*.md` (including this one) to verify no outdated references (agent-specific names like CLAUDE only) remain when generic guidance is required.
   - Read any runtime guidance docs (e.g., `README.md`, `docs/quickstart.md`, or agent-specific guidance files if present). Update references to principles changed.

5. Produce a Sync Impact Report (prepend as an HTML comment at top of the constitution file after update):
   - Version change: old → new
   - List of modified principles (old title → new title if renamed)
   - Added sections
   - Removed sections
   - Templates requiring updates (✅ updated / ⚠ pending) with file paths
   - Follow-up TODOs if any placeholders intentionally deferred.

6. Validation before final output:
   - No remaining unexplained bracket tokens.
   - Version line matches report.
   - Dates ISO format YYYY-MM-DD.
   - Principles are declarative, testable, and free of vague language ("should" → replace with MUST/SHOULD rationale where appropriate).

7. Write the completed constitution back to `.specify/memory/constitution.md` (overwrite).

8. Output a final summary to the user with:
   - New version and bump rationale.
   - Any files flagged for manual follow-up.
   - Suggested commit message (e.g., `docs: amend constitution to vX.Y.Z (principle additions + governance update)`).

Formatting & Style Requirements:

- Use Markdown headings exactly as in the template (do not demote/promote levels).
- Wrap long rationale lines to keep readability (<100 chars ideally) but do not hard enforce with awkward breaks.
- Keep a single blank line between sections.
- Avoid trailing whitespace.

If the user supplies partial updates (e.g., only one principle revision), still perform validation and version decision steps.

If critical info missing (e.g., ratification date truly unknown), insert `TODO(<FIELD_NAME>): explanation` and include in the Sync Impact Report under deferred items.

Do not create a new template; always operate on the existing `.specify/memory/constitution.md` file.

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


/sp.constitution You are creating the `sp.specify` for Phase II Todo Full-Stack Web Application.

Purpose:
Write a complete, structured specification for Claude Code to implement the project features according to Spec-Kit Plus conventions.

Requirements to include:

1. **Project Overview**
- Transform console Todo app into full-stack multi-user web application
- Persistent storage in Neon Serverless PostgreSQL
- User authentication using Better Auth with JWT
- Phase II only (Task CRUD + Authentication + REST API)

2. **Frontend Specification**
- Next.js 16+ with App Router
- TypeScript + Tailwind CSS
- Pages: login, signup, dashboard, task list, task create/edit
- Components: TaskList, TaskItem, TaskForm, AuthForm, Navbar
- JWT token attached to all API calls
- Responsive UI for all screens

3. **Backend Specification**
- Python + FastAPI
- SQLModel ORM
- REST API endpoints under `/api/`
- JWT-secured endpoints
- CRUD operations for tasks
- Task ownership enforced via user_id from JWT
- Proper error handling (401, 403, 404, validation errors)

4. **Database Specification**
- Tables: users (managed by Better Auth), tasks
- Columns, types, constraints, relationships as per project spec
- Indexes for filtering by user_id and completed status
- All queries filtered by authenticated user

5. **API Specification**
- GET /api/{user_id}/tasks
- POST /api/{user_id}/tasks
- GET /api/{user_id}/tasks/{id}
- PUT /api/{user_id}/tasks/{id}
- DELETE /api/{user_id}/tasks/{id}
- PATCH /api/{user_id}/tasks/{id}/complete
- All requests must include JWT token
- Responses filtered by user ownership
- Proper status codes and error messages

6. **Workflow & Conventions**
- Reference specs with `@specs/filename.md`
- Implement across stack only after spec is ready
- Update specs if requirements change
- Test features in isolation before integration
- Follow monorepo organization (`frontend/`, `backend/`, `/specs/`, `.spec-kit/`)

7. **Output Format**
- Save this specification as `@specs/sp.specify.md`
- Only provide structured, Spec-Kit compliant specification

## Response snapshot

I have successfully created the project constitution for the Todo Full-Stack Web Application. Here's the summary:

## Constitution Created Successfully

**New Version**: 1.0.0 (Initial release)
**Bump Rationale**: This is the initial constitution for the Todo Full-Stack Web Application project, establishing the foundational principles for development.

**Files Updated**:
- `.specify/memory/constitution.md` - New constitution file created with 6 core principles

**Constitution Highlights**:
- Full-Stack Integration: Ensuring seamless connection between Next.js frontend and FastAPI backend
- Persistent Data Management: Using Neon Serverless PostgreSQL with proper data integrity
- Authentication-First: Implementing Better Auth with JWT for all user-facing features
- REST API Standardization: Consistent API endpoints under /api/ with proper HTTP status codes
- Responsive UI/UX: Cross-device compatibility with Tailwind CSS
- Type Safety & Validation: TypeScript for frontend and proper validation throughout

**Suggested Commit Message**: `docs: add initial constitution for Todo Full-Stack Web Application v1.0.0`

The constitution establishes the foundational principles for developing the Phase II Todo Full-Stack Web Application with Next.js, FastAPI, Neon PostgreSQL, and Better Auth integration.

## Outcome

- ✅ Impact: Created initial constitution for Todo Full-Stack Web Application project
- 🧪 Tests: No tests required for this task
- 📁 Files: Updated .specify/memory/constitution.md with new constitution
- 🔁 Next prompts: Ready to proceed with feature specification based on this constitution
- 🧠 Reflection: The constitution establishes clear principles for the project, which will guide future development decisions

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A