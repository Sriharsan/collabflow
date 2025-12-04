# Project Title
TaskFlow — Web-based Project & Task Management

## Objective
Provide a lightweight web application to create and manage projects and tasks, assign tasks to users, track status and deadlines, and visualize progress through simple charts. The goal is to support small teams and individual users with minimal setup.

## Front-end (UI) — technologies & role
- React (functional components, hooks) — UI composition and state.
- react-router-dom — client-side routing.
- Axios — HTTP client.
- Bootstrap (CSS) — layout and responsive styling.
- Optional: charting component (e.g., Recharts or Chart.js wrapper) for Donut/Bar charts.
Role: Present forms and lists for projects/tasks, show charts, handle client-side validation, and call backend APIs.

## Back-end — technologies & role
- REST API (Node.js + Express suggested) or any RESTful backend.
- Authentication via JWT tokens (Bearer token in Authorization header).
- Database: relational (Postgres/MySQL) or document (MongoDB) — stores users, projects, tasks.
Role: Authenticate users, expose endpoints for CRUD on users/projects/tasks, provide aggregate stats per project for charts, validate and persist data.

## Novelty
- Minimal, focused UX for small teams: quick project creation, task assignment and lightweight visualization without heavy project-management overhead.
- Simple per-project aggregated stats endpoint to drive dashboard charts (avoids complex frontend aggregation).
- Designed to be extended (roles, comments, attachments) while keeping core workflows easy.

## Core Features
- User authentication and session via JWT.
- CRUD for projects and tasks.
- Task fields: title, description, assignee, status (pending/active/completed), due_date.
- Project-level stats endpoint: total, completed, pending, overdue.
- Dashboard: donut chart for status distribution, bar chart for tasks per project.
- Profile page: user details.
- Basic responsive layout using Bootstrap.

## Intended Outcome / For Whom
- Small teams, freelancers, and project leads who need a fast, low-friction tool to track work.
- Developers who want a starter full-stack app to extend (e.g., add roles, reporting).
- Educators/students as a reference app demonstrating auth, CRUD, and simple visualization.

## Data validation — theoretical description & rules
Client-side (front-end)
- Validate required fields before submit (e.g., project name, task title).
- Validate formats: email format for signup/login, due_date is a valid ISO date.
- Provide inline feedback and prevent submit on validation errors.
- Lightweight length limits (e.g., title <= 200 chars, description <= 2000 chars) to avoid sending oversized payloads.

Server-side (back-end) — authoritative validation (must always be enforced)
- Authentication: verify JWT signature, expiration and scopes/ownership for protected endpoints.
- Input schema validation (use a schema validator like Joi/Zod or framework-native validation):
  - Projects: name (required, string, 1–200), description (optional, string, max 2000), deadline (optional, date).
  - Tasks: title (required, string, 1–200), description (optional), due_date (optional, date), status (enum: pending/active/completed), assigneeId (optional, integer/UUID), projectId (required, foreign key).
  - Users: name (required), email (required, unique, valid format), password (required, hashed, min length policy).
- Referential integrity: ensure projectId exists; if assigneeId provided, user exists and belongs to project/team if relevant.
- Business rules:
  - Due dates should not be in invalid formats; optionally disallow due_date far in the past for new tasks.
  - Only project owners or collaborators may modify a project's tasks (enforce via auth & ownership checks).
- Rate limiting and size limits: limit request body size and apply rate limits on auth endpoints.
- Sanitization: escape or strip unsafe HTML to avoid XSS when rendering user content.

Validation responses and UX
- Use clear HTTP status codes: 400 for validation errors with a structured error payload (field -> message), 401/403 for auth/permission errors, 500 for server faults.
- Front-end should display field-level errors returned by the API to guide the user.
- Show loading and error states: spinners while fetching, alerts for failures.

## Example validation payload (error)
{
  "errors": [
    { "field": "title", "message": "Title is required" },
    { "field": "due_date", "message": "Invalid date format" }
  ]
}

## Security & Data Integrity (brief)
- Store passwords hashed (bcrypt/argon2).
- Use HTTPS in production; store tokens securely (HttpOnly cookies or localStorage with secure considerations).
- Validate ownership for edits/deletes.
- Log critical actions and errors; sanitize logs.

## Extensibility notes
- Add roles (owner/member) and permissions to control who can create/assign tasks.
- Add comments, file attachments, and notifications.
- Add reporting/export (CSV or PDF) based on aggregated stats.

## Suggested next steps for implementation
1. Confirm backend endpoints and response shapes (GET /api/user, GET /api/projects, GET /api/projects/:id/stats, etc.).
2. Implement server-side validation schemas and return structured validation errors.
3. Wire frontend form validation to show field-level feedback.
4. Add unit/integration tests for validation rules and auth flows.
