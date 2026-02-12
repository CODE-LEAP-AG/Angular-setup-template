# ui

Shared UI component library for the Angular monorepo with integrated Storybook documentation. Provides reusable components and testing utilities for applications in the workspace.

**Import:** `@ui` | **Testing:** `@ui/testing` | **Tag:** `scope:shared`

## Features

- Shared, standalone Angular UI components with `OnPush` change detection
- Storybook integration for visual component documentation and interaction testing
- Transloco testing utilities for i18n-dependent components

## Structure

```
src/
├── lib/
│   ├── ui/
│   │   ├── ui.ts              # Ui component (standalone, OnPush)
│   │   └── ui.stories.ts      # Storybook stories
│   └── testing/
│       ├── index.ts            # Testing exports
│       └── transloco.ts        # getTranslocoTestingModule() helper
├── index.ts                    # Public API
└── test-setup.ts               # Vitest setup

.storybook/
├── main.ts                     # Storybook configuration
└── preview.ts                  # Storybook preview settings
```

## Usage

### Import components

```typescript
import { Ui } from '@ui';

@Component({
  imports: [Ui],
  template: `<lib-ui />`,
})
export class MyComponent {}
```

### Use testing utilities

```typescript
import { getTranslocoTestingModule } from '@ui/testing';

const spectator = createComponentFactory({
  component: MyComponent,
  imports: [getTranslocoTestingModule()],
});
```

## Commands

```bash
npx nx test ui               # Run unit tests
npx nx lint ui               # Run linting
npx nx storybook ui          # Start Storybook dev server (port 4400)
npx nx build-storybook ui   # Build Storybook for production
npx nx test-storybook ui    # Run Storybook interaction tests
npx nx static-storybook ui  # Serve built Storybook as static files
```

## Development

- Components use the `lib-` selector prefix
- All components are standalone with `OnPush` change detection
- Storybook runs on port 4400
- Tests use Vitest with `@analogjs/vitest-angular` and `happy-dom`
- Coverage thresholds: 80% for statements, branches, functions, and lines
