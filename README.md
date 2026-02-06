# Angular Monorepo Skeleton

A modern Angular monorepo skeleton built with Nx, Analog.js, and Vite. This project serves as a template for new Angular applications with a scalable architecture.

## 🏗️ Project Structure

This monorepo contains the following projects:

- **`app`** - Main Angular application (Analog.js)
- **`ui`** - Shared UI component library
- **`api`** - API library/utilities

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher recommended)
- **npm** (v9.x or higher) - comes with Node.js
- **Git** - for version control

### Verify Installation

```bash
node --version  # Should be v18.x or higher
npm --version   # Should be v9.x or higher
git --version
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd angular-setup-template
```

### 2. Install Dependencies

Install all project dependencies using npm:

```bash
npm install
```

This will install all dependencies for the entire monorepo, including:
- Angular 21.x
- Analog.js 2.x
- Nx 22.x
- Vite 7.x
- And other required packages

### 3. Verify Installation

After installation, verify that Nx is working correctly:

```bash
npx nx --version
```

You should see the Nx version (22.3.3).

## 🎯 Available Commands

This project uses Nx to manage tasks. All commands should be run through `nx` or `npx nx`.

### Development

#### Start Development Server

Start the development server with hot module replacement (HMR):

```bash
npx nx serve app
```

The application will be available at `http://localhost:4200`

#### Start Development Server (Alternative)

You can also use the `dev` target:

```bash
npx nx dev app
```

### Building

#### Build for Production

Build the application for production:

```bash
npx nx build app
```

The output will be in `dist/apps/app/client/`

#### Build for Development

Build with development configuration:

```bash
npx nx build app --configuration=development
```

### Testing

#### Run Unit Tests

Run unit tests for a specific project:

```bash
# Test the app
npx nx test app

# Test the UI library
npx nx test ui

# Test the API library
npx nx test api
```

#### Run All Tests

Run tests for all projects:

```bash
npx nx run-many --target=test --all
```

#### Run Tests in Watch Mode

```bash
npx nx test app --watch
```

### Linting

#### Lint a Project

```bash
# Lint the app
npx nx lint app

# Lint all projects
npx nx run-many --target=lint --all
```

### Type Checking

#### Type Check a Project

```bash
npx nx typecheck app
```

### Preview Production Build

Preview the production build locally:

```bash
# First build the app
npx nx build app

# Then serve the static files
npx nx serve-static app
```

### Other Useful Commands

#### View Project Graph

Visualize the project dependencies:

```bash
npx nx graph
```

#### Run Affected Commands

Run commands only for projects affected by your changes:

```bash
# Test affected projects
npx nx affected --target=test

# Build affected projects
npx nx affected --target=build

# Lint affected projects
npx nx affected --target=lint
```

#### Clear Nx Cache

If you encounter caching issues:

```bash
npx nx reset
```

## 📁 Project Structure

```
angular-setup-template/
├── apps/
│   ├── app/          # Main Angular application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── pages/      # Page components
│   │   │   │   ├── components/      # Common components
│   │   │   │   ├── app.config.ts
│   │   │   │   └── app.routes.ts
│   │   │   └── main.ts
│   │   └── vite.config.ts
│   ├── api/          # API library
│   └── ui/           # UI component library
├── dist/             # Build output directory
├── node_modules/     # Dependencies
├── nx.json           # Nx workspace configuration
├── package.json      # Project dependencies and scripts
└── tsconfig.base.json # Base TypeScript configuration
```

## 🛠️ Technology Stack

- **Framework**: Angular 21.x
- **Meta-framework**: Analog.js 2.x
- **Build Tool**: Vite 7.x
- **Monorepo Tool**: Nx 22.x
- **Testing**: Vitest 4.x
- **Styling**: Tailwind CSS 4.x
- **i18n**: Transloco
- **Language**: TypeScript 5.x

## 🔧 Development Workflow

1. **Start Development**: Run `npx nx serve app` to start the dev server
2. **Make Changes**: Edit files in `apps/app/src/`
3. **Test Changes**: The dev server will automatically reload
4. **Run Tests**: Use `npx nx test app` to verify your changes
5. **Lint Code**: Use `npx nx lint app` to check code quality
6. **Build**: Use `npx nx build app` before committing

## 📝 Guidelines

### Renaming the Project

After cloning this skeleton project, you should rename it to match your new project. Follow these steps:

#### 1. Update Package Name

Update the package name in the root `package.json`:

```json
{
  "name": "@your-project-name",
  ...
}
```

Replace `@angular-setup-template` with your desired package name (e.g., `@my-company/my-app`).

#### 2. Rename the Workspace Directory (Optional)

If you want to rename the root directory:

```bash
# After cloning
mv angular-setup-template your-project-name
cd your-project-name
```

#### 3. Update Project Names (Optional)

If you want to rename the `app` project to something else (e.g., `web`, `frontend`, `client`):

1. **Rename the project directory:**
   ```bash
   mv apps/app apps/your-app-name
   ```

2. **Update `apps/your-app-name/project.json`:**
   - Change the `"name"` field to your new project name
   - Update the `"prefix"` field if desired (currently `"app"`)
   - Update any paths that reference `apps/app` to `apps/your-app-name`

3. **Update `nx.json`** (if there are any project-specific references)

4. **Update import paths** in TypeScript files that reference the project

5. **Update this README** to reflect your project structure

#### 4. Update Documentation

- Update this README.md with your project-specific information
- Replace `<repository-url>` with your actual repository URL
- Update project descriptions and structure as needed
- Update any references to `angular-setup` or `app` in documentation

#### 5. Verify Changes

After renaming, verify everything works:

```bash
# Verify Nx can find your projects
npx nx show projects

# Test that the build still works
npx nx build your-app-name  # or 'app' if you kept the name

# Run tests
npx nx test your-app-name
```

#### Quick Reference: Files to Check

- `package.json` - Package name
- `apps/*/project.json` - Project names and paths
- `nx.json` - Project references (if any)
- `README.md` - Documentation
- `tsconfig.base.json` - Path mappings (if you renamed projects)
- Any configuration files that reference project names

## 📝 Notes

- This is a skeleton project meant to be cloned for new projects
- All tasks should be run through Nx (`npx nx`) rather than directly
- The project uses Nx caching for faster builds and tests
- Hot Module Replacement (HMR) is enabled in development mode

## 🐛 Troubleshooting

### Issues with Dependencies

If you encounter dependency issues:

```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### Nx Cache Issues

If builds or tests seem stale:

```bash
npx nx reset
```

### Port Already in Use

If port 4200 is already in use, you can specify a different port:

```bash
npx nx serve app --port=4201
```

## 📚 Additional Resources

- [Nx Documentation](https://nx.dev)
- [Angular Documentation](https://angular.dev)
- [Analog.js Documentation](https://analogjs.org)
- [Vite Documentation](https://vitejs.dev)

## 📄 License

MIT
