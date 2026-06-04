# My Shop — Nx Monorepo

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

An e-commerce monorepo built with [Nx](https://nx.dev), designed to support multiple frontend and backend implementations.

## 📦 Project Overview

- **Applications**

  - `frontend-angular` - Angular e-commerce app with product listings and detail views
  - `backend-nest` - NestJS backend API with Docker support serving product data

- **Libraries**

  - `@org/frontend-angular/feature-products` - Product listing feature (Angular)
  - `@org/frontend-angular/feature-product-detail` - Product detail feature (Angular)
  - `@org/frontend-angular/data` - Data access layer for the Angular frontend
  - `@org/frontend-angular/shared-ui` - Shared UI components (Angular)
  - `@org/backend-nest/products` - Product service library (NestJS)
  - `@org/models` - Shared data models (framework-agnostic)

## 🚀 Quick Start

```bash
# Clone the repository
git clone <your-fork-url>
cd <your-repository-name>

# Install dependencies
npm install

# Serve the Angular app (simultaneously starts the NestJS backend)
npx nx serve frontend-angular

# Serve the backend only
npx nx serve backend-nest

# Build all projects
npx nx run-many -t build

# Run tests
npx nx run-many -t test

# Lint all projects
npx nx run-many -t lint

# Run tasks in parallel
npx nx run-many -t lint test build --parallel=3

# Visualize the project graph
npx nx graph
```

## ⭐ Featured Nx Capabilities

### 1. 🔒 Module Boundaries

Enforces architectural constraints using tags:

- `scope:shared` - Can be used by all projects
- `scope:frontend-angular` - Angular frontend-specific libraries
- `scope:backend-nest` - NestJS backend-specific libraries
- `type:feature` - Feature libraries
- `type:data` - Data access libraries
- `type:ui` - UI component libraries

```bash
npx nx graph
npx nx show project frontend-angular --web
```

[Learn more about module boundaries →](https://nx.dev/features/enforce-module-boundaries)

### 2. 🐳 Docker Integration

The backend project includes Docker support with automated targets and release management:

```bash
# Build Docker image
npx nx docker:build backend-nest

# Run Docker container
npx nx docker:run backend-nest

# Release with automatic Docker image versioning
npx nx release
```

[Learn more about Docker integration →](https://nx.dev/recipes/nx-release/release-docker-images)

### 3. ⚡ Vitest for Unit Testing

Fast unit testing with Vite:

```bash
# Test a specific library
npx nx test data

# Test all projects
npx nx run-many -t test
```

[Learn more about Vite testing →](https://nx.dev/recipes/vite)

### 4. 🔧 Self-Healing CI

```bash
npx nx fix-ci
```

[Learn more about self-healing CI →](https://nx.dev/ci/features/self-healing-ci)

## 📁 Project Structure

```
├── apps/
│   ├── frontend-angular/   [scope:frontend-angular] - Angular e-commerce app
│   └── backend-nest/       [scope:backend-nest]     - NestJS API with Docker
├── libs/
│   ├── frontend-angular/
│   │   ├── feature-products/       [type:feature] - Product listing
│   │   ├── feature-product-detail/ [type:feature] - Product details
│   │   ├── data/                   [type:data]    - Data access
│   │   └── shared-ui/              [type:ui]      - UI components
│   ├── backend-nest/
│   │   └── products/                              - Product service
│   └── shared/
│       └── models/                 [scope:shared] - Shared models
├── nx.json             - Nx configuration
├── tsconfig.json       - TypeScript configuration
└── eslint.config.mjs   - ESLint with module boundary rules
```

## 🏷️ Module Boundary Tags

| Project            | Tags                                     | Can Import From                          |
| ------------------ | ---------------------------------------- | ---------------------------------------- |
| `frontend-angular` | `scope:frontend-angular`                 | `scope:frontend-angular`, `scope:shared` |
| `backend-nest`     | `scope:backend-nest`                     | `scope:backend-nest`, `scope:shared`     |
| `feature-products` | `scope:frontend-angular`, `type:feature` | `scope:frontend-angular`, `scope:shared` |
| `data`             | `scope:frontend-angular`, `type:data`    | `scope:shared`                           |
| `models`           | `scope:shared`, `type:data`              | Nothing (base library)                   |

## 📚 Useful Commands

```bash
# Project exploration
npx nx graph                                          # Interactive dependency graph
npx nx list                                           # List installed plugins
npx nx show project frontend-angular --web            # View project details

# Development
npx nx serve frontend-angular                         # Serve Angular app
npx nx serve backend-nest                             # Serve NestJS backend
npx nx build frontend-angular                         # Build Angular app
npx nx test data                                      # Test a specific library
npx nx lint feature-products                          # Lint a specific library

# Running multiple tasks
npx nx run-many -t build                              # Build all projects
npx nx run-many -t test --parallel=3                  # Test in parallel
npx nx run-many -t lint test build                    # Run multiple targets

# Affected commands (great for CI)
npx nx affected -t build                              # Build only affected projects
npx nx affected -t test                               # Test only affected projects

# Docker operations
npx nx docker:build backend-nest                      # Build Docker image
npx nx docker:run backend-nest                        # Run Docker container
```

## 🎯 Adding New Features

### Generate a new Angular application:

```bash
npx nx g @nx/angular:app frontend-react  # example: future React frontend
```

### Generate a new NestJS application:

```bash
npx nx g @nx/nest:app backend-python     # example: future Python-style backend
```

### Generate a new library:

```bash
npx nx g @nx/angular:lib frontend-angular/my-lib
npx nx g @nx/node:lib backend-nest/my-lib
```

### Generate a new Angular component:

```bash
npx nx g @nx/angular:component my-component --project=shared-ui
```

## Nx Cloud

Nx Cloud ensures a [fast and scalable CI](https://nx.dev/ci/intro/why-nx-cloud) pipeline:

- [Remote caching](https://nx.dev/ci/features/remote-cache)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks)

## Install Nx Console

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup)

## 🔗 Learn More

- [Nx Documentation](https://nx.dev)
- [Angular Monorepo Tutorial](https://nx.dev/getting-started/tutorials/angular-monorepo-tutorial)
- [Module Boundaries](https://nx.dev/features/enforce-module-boundaries)
- [Docker Integration](https://nx.dev/recipes/nx-release/release-docker-images)
- [Vite with Angular](https://nx.dev/recipes/vite)
- [Nx Cloud](https://nx.dev/ci/intro/why-nx-cloud)
- [Releasing Packages](https://nx.dev/features/manage-releases)