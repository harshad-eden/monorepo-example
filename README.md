# Insurance Frontend Monorepo (Turborepo + Vite + React + TypeScript)

Example insurance-domain frontend monorepo built to demonstrate:
- Turborepo workspace architecture
- Shared component library (shadcn-style)
- Shared theming and design tokens
- Mock authentication and role-based portal access
- Multiple Vite React apps sharing packages

## Stack

- Turborepo
- pnpm workspaces
- React + TypeScript + Vite
- Tailwind CSS (Vite plugin)
- shadcn-style reusable UI components in `@repo/ui`

## Apps

- `console` (`http://localhost:5173`) - login + Edencare-like module console
- `underwriter` (`http://localhost:5174`)
- `product-config` (`http://localhost:5175`)
- `sales-portal` (`http://localhost:5176`)
- `broker-portal` (`http://localhost:5177`)

## Shared Packages

- `@repo/ui` - shared components and layout primitives
- `@repo/theme` - shared CSS tokens and global styles
- `@repo/domain` - insurance portal metadata and mock datasets
- `@repo/auth` - frontend-only mock auth/session + RBAC helpers
- `@repo/eslint-config`
- `@repo/typescript-config`

## Run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:5173` and sign in with a demo user.

## Demo Users

All demo users use password `demo123`.

- `admin@insureco.dev` - access to all portals
- `underwriter@insureco.dev` - Underwriter + Product Config
- `sales@insureco.dev` - Sales + Broker Portal
- `broker@insureco.dev` - Broker Portal only

## How Access Works

- Console login is mock frontend auth.
- Opening a portal from Console app passes a mock user id (`uid`) in URL query.
- The destination portal hydrates local session from that id and enforces access checks.
- No backend or real auth provider is used.

## Useful Commands

```bash
pnpm dev                # run all apps
pnpm dev:console        # run only console app
pnpm build              # build all apps/packages
pnpm lint               # lint workspace
pnpm typecheck          # typecheck workspace
```
