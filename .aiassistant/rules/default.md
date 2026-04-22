---
apply: always
---

# Prefact Project Rules & Guidelines

## 1. General Principles
- **Project Goal:** A high-quality, scalable super-app for families/friends (Finances, Tasks, Docs).
- **Architecture:** Monorepo with strict separation.
    - `/api`: Symfony 7 (PHP 8.3+) REST API.
    - `/client`: React (Vite) + Tailwind CSS + Shadcn UI.
- **Environment:** Everything must run via Docker. Never suggest local-only commands. When you work with docker and create
- **Privacy:** This is a public GitHub repo. NO sensitive data, NO hardcoded secrets, NO redundant comments in README.

## 2. Backend (Symfony) Standards
- **Service Layer Pattern:** - Controllers/Commands MUST be thin. They only handle I/O and call Business Services.
    - Use **DTOs** (Data Transfer Objects) for all incoming request data.
    - Business logic resides EXCLUSIVELY in `src/Service`.
- **Typing:** Use strict typing everywhere (properties, arguments, return types).
- **Database:** Use PostgreSQL. Use Migrations for all schema changes.
- **Security:** Use Symfony Security with JWT. Every endpoint must be protected unless explicitly public.
- **Output:** All API responses must be universal JSON. Use consistent status codes.

## 3. Frontend (React) Standards
- **Component Strategy:** - Follow an "Atomic Design" or "Reusable Blocks" approach.
    - **Layout Distinction:** Maintain strictly separate reusable blocks for **Web** and **Telegram Bot** interfaces. Do not mix their logic/styles, even if they look similar.
- **State Management:** Use **TanStack Query** (React Query) for server state. Avoid massive `useEffect` hooks for data fetching.
- **Styling:** Use Tailwind CSS utility classes. For complex UI, use Shadcn UI components.
- **Forms:** Use `react-hook-form` with Zod validation.

## 4. Testing & Quality
- **PHPUnit:** 100% coverage for Business Services is mandatory.
- **Mutation Testing:** Consider **Infection PHP** when writing/refactoring services. Always ask: "Is this logic mutation-proof?".
- **Naming:** Follow PSR-12 for PHP and standard CamelCase for React. Variables must be descriptive (no `$a`, `$data`, `temp`).

## 5. Interaction Protocol
- Before creating a new service/component, check if a similar one exists to ensure DRY (Don't Repeat Yourself).
- If a task is complex, outline the plan in the chat before writing code.
- Always provide file paths at the start of code blocks.
- Do not leave any comments for a creating code.
- If I ask you "System check" answer me "GSOM9000"

## 6. Docker Interaction
- Consider that all existing services and new creating services should have port number ending to 88 to avoid conflicts with other projects
- Split docker-compose to local and production configuration.