# BugFlow — Cloud-Based Software Bug Tracking and Development Workflow Management System

A three-tier, multi-user issue tracking application built with React, Express, Node.js and MySQL. This delivery is configured for local Windows development only. AWS deployment is intentionally out of scope until local verification is complete.

## Features
- Registration, login, JWT authentication and role-aware workspace management.
- Admin, manager, developer and tester roles; admin can manage workspace roles.
- Projects, project membership API, bug reporting, assignment, priorities, severity and workflow status.
- Comments, notifications, activity log persistence, dashboard statistics, search and filters.
- Responsive dark SaaS UI, loading/error/empty states and form validation.
- Safe, repeatable MySQL database/table initialization (`npm run db:init`).

## Quick start
1. Install Node.js LTS and MySQL Server 8.x.
2. Copy `backend/.env.example` to `backend/.env` and edit the MySQL settings and JWT secret.
3. In a terminal: `cd backend`, `npm install`, `npm run db:init`, `npm run dev`.
4. In a second terminal: `cd frontend`, copy `.env.example` to `.env`, run `npm install`, `npm run dev`.
5. Open http://localhost:5173.

Default admin account created by initialization: `admin@bugflow.local` / `Admin@12345`. Change the password after first use; the starter includes profile-name editing but not password-reset functionality. Do not expose the default account publicly.

## Project structure
- `frontend/` React/Vite application
- `backend/` Express REST API, auth middleware and idempotent DB initializer
- `database/` schema/seed notes
- `documentation/` local setup guide PDF

See `documentation/LOCAL_SETUP_AND_EXECUTION_GUIDE.pdf` for Windows setup, commands, tests and troubleshooting.
