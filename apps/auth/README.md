# auth

Shared authentication library for the Angular monorepo. Provides guards, models, injection tokens, and testing utilities for managing authentication across applications.

**Import:** `@auth` | **Testing:** `@auth/testing` | **Tag:** `scope:shared`

## Features

- **Auth Guard** (`authGuard`) - Functional route guard that checks authentication status before allowing access to protected routes. Supports custom fallback URLs (defaults to `/login`).
- **Auth Model** (`GeneralAuth`) - TypeScript interface defining the authentication contract: `accessToken` (Signal), `isExpired` (Signal), `doAuth()`, and `logout()`.
- **Injection Tokens** (`injectAuth`, `provideAuth`) - Type-safe DI tokens using ngxtension's `createNoopInjectionToken` for providing authentication implementations.
- **Testing Utilities** (`MockAuth`, `provideMockAuth`) - Mock authentication for unit tests with a default authenticated state.

## Usage

### Provide auth in your app

```typescript
import { provideAuth } from '@auth';
import { LocalAuth } from './services/local-auth';
import { inject } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    LocalAuth,
    provideAuth(() => inject(LocalAuth))
  ],
};
```

### Protect routes with the guard

```typescript
import { authGuard } from '@auth';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard()] },
];
```

### Use mock auth in tests

```typescript
import { provideMockAuth } from '@auth/testing';

const spectator = createComponentFactory({
  component: MyComponent,
  providers: [provideMockAuth()],
});
```

## Structure

```
src/
├── lib/
│   ├── guards/            # authGuard
│   ├── models/            # GeneralAuth interface
│   ├── inject-tokens/     # injectAuth, provideAuth
│   └── testing/           # MockAuth, provideMockAuth
├── index.ts               # Public API
└── test-setup.ts          # Vitest setup
```

## Commands

```bash
npx nx test auth    # Run unit tests
npx nx lint auth    # Run linting
```

## Testing

Tests use Vitest with `@analogjs/vitest-angular` and `happy-dom`. Coverage thresholds are set at 80% for statements, branches, functions, and lines.
