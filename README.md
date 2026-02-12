# Angular Monorepo Skeleton

A modern Angular monorepo skeleton built with Nx, Analog.js, and Vite. This project serves as a template for new Angular applications with a scalable architecture.

## Project Structure

This monorepo contains the following projects:

| Project | Type | Description |
|---------|------|-------------|
| **`app`** | Application | Main Angular application powered by Analog.js |
| **`auth`** | Library | Shared authentication library (guards, tokens, models, testing utilities) |
| **`api`** | Library | Reusable API component library |
| **`ui`** | Library | Shared UI component library with Storybook documentation |

## Prerequisites

- **Node.js** v18.x or higher
- **pnpm** (package manager)
- **Git**

```bash
node --version   # v18.x or higher
pnpm --version
git --version
```

## Getting Started

### 1. Clone & Install

```bash
git clone <repository-url>
cd angular-setup
pnpm install
```

### 2. Verify Installation

```bash
npx nx --version  # Should output 22.5.0
```

### 3. Start Development

```bash
npx nx serve app
```

The application will be available at `http://localhost:4200`.

## Available Commands

### Development

```bash
npx nx serve app              # Start dev server with HMR (port 4200)
npx nx dev app                # Alternative dev server command
```

### Building

```bash
npx nx build app                              # Production build
npx nx build app --configuration=development  # Development build
```

Output: `dist/apps/app/client/`

### Testing

```bash
npx nx test app               # Test the main app
npx nx test auth              # Test the auth library
npx nx test api               # Test the API library
npx nx test ui                # Test the UI library

npx nx run-many --target=test --all   # Test all projects
npx nx test app --watch               # Watch mode
```

### Linting

```bash
npx nx lint app                        # Lint a specific project
npx nx run-many --target=lint --all    # Lint all projects
```

### Storybook (UI Library)

```bash
npx nx storybook ui            # Start Storybook dev server (port 4400)
npx nx build-storybook ui     # Build Storybook for production
npx nx test-storybook ui      # Run Storybook interaction tests
npx nx static-storybook ui    # Serve built Storybook as static files
```

### Type Checking

```bash
npx nx typecheck app
```

### Workspace

```bash
npx nx graph                      # Visualize project dependencies
npx nx affected --target=test     # Test only affected projects
npx nx affected --target=build    # Build only affected projects
npx nx affected --target=lint     # Lint only affected projects
npx nx reset                      # Clear Nx cache
```

## Project Layout

```
angular-setup/
├── apps/
│   ├── app/                 # Main Angular application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── pages/          # Route pages (home, login, error, not-found)
│   │   │   │   ├── services/       # App services (auth, logging)
│   │   │   │   ├── interceptors/   # HTTP interceptors (auth, error)
│   │   │   │   ├── inject-tokens/  # DI tokens (environment, log)
│   │   │   │   ├── app.config.ts   # Application providers
│   │   │   │   ├── app.routes.ts   # Route definitions
│   │   │   │   └── app.ts          # Root component
│   │   │   └── main.ts
│   │   └── vite.config.ts
│   │
│   ├── auth/                # Authentication library
│   │   └── src/lib/
│   │       ├── guards/             # Route guards (authGuard)
│   │       ├── models/             # Auth interfaces
│   │       ├── inject-tokens/      # Auth DI tokens
│   │       └── testing/            # Mock auth for tests
│   │
│   ├── api/                 # API component library
│   │   └── src/lib/api/
│   │
│   └── ui/                  # Shared UI component library
│       ├── src/lib/
│       │   ├── ui/                 # UI components
│       │   └── testing/            # Testing utilities (Transloco helpers)
│       └── .storybook/             # Storybook configuration
│
├── nx.json                  # Nx workspace configuration
├── package.json             # Dependencies and scripts
├── tsconfig.base.json       # Base TypeScript configuration
├── vitest.workspace.ts      # Vitest workspace configuration
├── eslint.config.mjs        # ESLint flat configuration
├── .prettierrc              # Prettier configuration
└── .editorconfig            # Editor settings
```

## Path Aliases

Defined in `tsconfig.base.json`:

| Alias | Path |
|-------|------|
| `@auth` | `apps/auth/src/index.ts` |
| `@auth/testing` | `apps/auth/src/lib/testing/index.ts` |
| `@ui` | `apps/ui/src/index.ts` |
| `@ui/testing` | `apps/ui/src/lib/testing/index.ts` |
| `@api` | `apps/api/src/index.ts` |

## Module Boundaries

Enforced via ESLint and Nx tags:

| Scope | Can Depend On |
|-------|---------------|
| `scope:app` | `scope:shared` |
| `scope:app` | `scope:api` |
| `scope:shared` | `scope:shared` |
| `scope:api` | `scope:shared` |
| `scope:api` | `scope:api` |

## Technology Stack

| Category | Technology |
|----------|-----------|
| Framework | Angular 21.x |
| Meta-framework | Analog.js 2.x |
| Build Tool | Vite 7.x |
| Monorepo | Nx 22.x |
| Testing | Vitest 4.x, Spectator |
| Styling | Tailwind CSS 4.x |
| UI Primitives | ng-primitives |
| i18n | Transloco |
| Language | TypeScript 5.x |
| Storybook | Storybook 10.x |
| Code Quality | ESLint, Prettier, Husky, lint-staged |

## Development Workflow

1. Start the dev server: `npx nx serve app`
2. Make changes in the relevant `apps/` project
3. The dev server reloads automatically via HMR
4. Run tests: `npx nx test <project>`
5. Lint code: `npx nx lint <project>`
6. Build: `npx nx build app`

Pre-commit hooks automatically run ESLint and Prettier on staged files.

## Renaming the Project

After cloning this skeleton for a new project:

1. Update `name` in `package.json`
2. Optionally rename the root directory
3. Update project names in `apps/*/project.json`
4. Update path aliases in `tsconfig.base.json`
5. Verify with `npx nx show projects` and `npx nx build app`

## Troubleshooting

**Dependency issues:**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Stale cache:**
```bash
npx nx reset
```

**Port in use:**
```bash
npx nx serve app --port=4201
```

## Resources

- [Nx Documentation](https://nx.dev)
- [Angular Documentation](https://angular.dev)
- [Analog.js Documentation](https://analogjs.org)
- [Vite Documentation](https://vitejs.dev)
- [Storybook Documentation](https://storybook.js.org)

## License

MIT
