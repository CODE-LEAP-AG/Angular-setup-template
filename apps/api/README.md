# api

Reusable Angular component library for API-related functionality within the monorepo.

**Import:** `@api`

## Structure

```
src/
├── lib/
│   └── api/
│       ├── api.ts           # Api component (standalone, OnPush)
│       └── api.spec.ts      # Unit tests
├── index.ts                 # Public API
└── test-setup.ts            # Vitest setup
```

## Usage

```typescript
import { Api } from '@api';

@Component({
  imports: [Api],
  template: `<lib-api />`,
})
export class MyComponent {}
```

## Commands

```bash
npx nx test api    # Run unit tests
npx nx lint api    # Run linting
```

## Development

- Components use the `lib-` selector prefix
- All components are standalone with `OnPush` change detection
- Tests use Vitest with `@analogjs/vitest-angular` and `happy-dom`
- Coverage thresholds: 80% for statements, branches, functions, and lines
