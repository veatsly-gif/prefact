# Prefact

A super-app for family / group management (budget, tasks, documents).

Monorepo with a Symfony 7 API and a React + Vite client sharing the same
Docker Compose stack.

```
prefact/
├── api/            # Symfony 7 backend (PHP 8.3, Postgres, Redis)
├── client/         # React + Vite + Tailwind + Shadcn UI
├── docker-compose.yml
└── .env.example
```

## Stack

| Layer         | Tech                                                            |
| ------------- | --------------------------------------------------------------- |
| Backend       | Symfony 7.1, Doctrine ORM, PHP 8.3, PHP-FPM + Nginx             |
| Data          | Postgres 16, Redis 7                                            |
| Docs          | Nelmio API Doc Bundle (OpenAPI 3.0 via PHP attributes)          |
| Tests         | PHPUnit 11 + Infection (mutation testing)                       |
| Frontend      | React 18, Vite 5, TypeScript, Tailwind, Shadcn UI primitives    |
| Data fetching | TanStack Query                                                  |

## Getting started

Prerequisites: Docker & Docker Compose.

```bash
cp .env.example .env
docker compose up -d --build
```

First-time setup (inside the `php` container):

```bash
docker compose exec php composer install
docker compose exec php bin/console doctrine:migrations:diff --no-interaction
docker compose exec php bin/console doctrine:migrations:migrate --no-interaction
docker compose exec php bin/console doctrine:fixtures:load --no-interaction
```

Open:

- Web client – <http://localhost:5188>
- API – <http://localhost:8088/api/health>
- OpenAPI UI – <http://localhost:8088/api/doc>

### Xdebug

Xdebug is included in the `php` container and can be enabled through `.env`.

```bash
XDEBUG_MODE=debug,develop
XDEBUG_START_WITH_REQUEST=yes
```

Then rebuild and restart the PHP service:

```bash
docker compose up -d --build php
```

Use host `localhost` and port `9003` in your IDE debug configuration.

### Test user

The `UserFixtures` fixture creates:

- **email**: `test@prefact.local`
- **password**: `test`

## Architecture

### Backend – strict service layer

Controllers and console commands are thin. They do two things:

1. Translate HTTP input → DTO.
2. Delegate to a **Business Service** (under `src/Service/…`).

Services take / return DTOs (`src/Dto/…`) and are the only code allowed to
touch repositories, hashers, transports, etc. This makes everything unit
testable without booting the kernel.

```
Controller ──▶ Service ──▶ Repository / infrastructure
      ▲          │
      └── DTO ◀──┘
```

Auth flow:

- `POST /api/auth/login` is handled by Symfony's `json_login`
  authenticator, wired to `App\Security\JsonAuthSuccessHandler` /
  `JsonAuthFailureHandler`.
- The success handler delegates serialization to `AuthService::describe()`
  so DTO mapping stays in one place.
- `AuthService::authenticate()` is available for programmatic use and is
  covered by unit tests + mutation testing.

### OpenAPI

All API controllers use PHP attributes from `OpenApi\Attributes` and
`Nelmio\ApiDocBundle\Attribute\Model`, so the schema is generated
automatically from the code. DTOs are the single source of truth for
request / response shapes.

### Frontend – Web vs Telegram layouts

The client anticipates two distinct shells:

- `src/layouts/web/` and `src/pages/web/` – desktop / mobile web UX.
- `src/layouts/telegram/` and `src/pages/telegram/` – Telegram Mini App UX.

They share primitives (`src/components/ui/`) and business logic
(`src/features/auth/`, `src/lib/api.ts`, TanStack Query hooks), but the
page components themselves are **separate reusable blocks** picked at
runtime by `detectPlatform()` in `src/router.tsx`.

## Commands

### Backend

```bash
docker compose exec php composer test        # PHPUnit
docker compose exec php composer infection   # Mutation tests (min MSI 70)
docker compose exec php bin/console cache:clear
```

### Frontend

```bash
docker compose exec client npm run dev
docker compose exec client npm run build
```

## License

MIT
