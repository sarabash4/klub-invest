# Features Layer

Each domain should live under `features/<domain>/` and include:

- `components/` for feature-scoped UI
- `hooks/` for feature-scoped state and data hooks
- `services/` for feature-scoped API/database access
- `schemas/` for Zod validation
- `types/` for domain contracts

No feature business logic should be placed in `app/`.
