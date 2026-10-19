# Dheeraj Jain — Systems & Cloud-Native Engineering Showcase

[![CI Pipeline](https://github.com/iamdheerajjain/djain/actions/workflows/ci.yml/badge.svg)](https://github.com/iamdheerajjain/djain/actions/workflows/ci.yml)
[![Node Version](https://img.shields.io/badge/Node.js-%3E%3D22.0.0-339933?logo=node.js&logoColor=white)](.nvmrc)
[![React](https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=black)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict%20Mode-3178C6?logo=typescript&logoColor=white)](tsconfig.json)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?logo=tailwindcss&logoColor=white)](src/index.css)
[![Tests](https://img.shields.io/badge/Vitest-26%20Passed-6E9F18?logo=vitest&logoColor=white)](test)
[![Commitlint](https://img.shields.io/badge/Commitlint-Conventional%20Commits-FE5196?logo=commitlint&logoColor=white)](commitlint.config.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

An enterprise-grade, fully typed personal portfolio and systems engineering showcase. Built with **React 19**, **TypeScript (Strict Mode)**, **Vite**, **Tailwind CSS v4**, and **shadcn/ui**, engineered with uncompromising architectural discipline, strict layer boundary enforcement, and WCAG accessibility compliance.

---

## Table of Contents

- [Overview & Philosophy](#overview--philosophy)
- [Architecture & Design Principles](#architecture--design-principles)
  - [Layer Hierarchy & Dependency Rule](#layer-hierarchy--dependency-rule)
  - [Architectural Boundary Enforcement](#architectural-boundary-enforcement)
  - [Type-Safe Static Analysis](#type-safe-static-analysis)
  - [Design System & Theme Engine](#design-system--theme-engine)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development Server](#development-server)
- [Available Scripts](#available-scripts)
- [Content Management Guide](#content-management-guide)
- [Testing & Quality Assurance](#testing--quality-assurance)
- [Security & Production Hardening](#security--production-hardening)
- [Continuous Integration (CI/CD)](#continuous-integration-cicd)
- [Commit Conventions](#commit-conventions)
- [License](#license)

---

## Overview & Philosophy

This project serves as a production-grade demonstration of modern frontend engineering practices, designed specifically for high reliability, maintainability, and enterprise architectural standards.

- **Uncompromising Type Safety**: Strict TypeScript configuration paired with type-aware ESLint rules (`@typescript-eslint/recommendedTypeChecked` and `stylisticTypeChecked`) with zero allowance for `any`.
- **Architectural Boundary Isolation**: Enforced layer boundaries via `eslint-plugin-boundaries` prevent circular dependencies and cross-layer pollution.
- **Content Decoupling**: 100% of portfolio copy, projects, career history, and skills are decoupled into typed models (`src/data/`), enabling safe content modifications without UI regressions.
- **Enterprise Security Posture**: Hardened with strict Content Security Policy (CSP), HTTP Strict Transport Security (HSTS), frame rejection (`DENY`), and RFC 9116 vulnerability disclosure protocols.
- **Accessible & Performance-First**: Semantic HTML5 layout, self-hosted variable typography (`IBM Plex Sans`), code-split lazy routes with skeleton fallbacks, and WCAG 2.1 AA audit coverage.

---

## Architecture & Design Principles

### Layer Hierarchy & Dependency Rule

The application follows a strict **unidirectional dependency flow**. Dependencies may only point inward toward lower-level shared abstractions:

```
┌────────────────────────────────────────────────────────┐
│                   Routing Layer                        │
│             (src/router.tsx, src/App.tsx)              │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                    Pages Layer                         │
│           (src/pages/*: About, Projects, etc.)         │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                  Components Layer                      │
│      (src/components/layout/*, src/components/ui/*)    │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                    Shared Layer                        │
│         (src/hooks/*, src/lib/*, src/data/*,           │
│                    src/types/*)                        │
└────────────────────────────────────────────────────────┘
```

### Architectural Boundary Enforcement

Layer rules are statically verified on every lint check and pre-commit hook using `eslint-plugin-boundaries`:

1. **Shared Code Isolation**: Modules under `src/{hooks,lib,types,data}` must **never** import from `pages` or `components`.
2. **Component Purity**: Components under `src/components` must **never** import from `pages`.
3. **Standardized Aliasing**: All cross-module imports must use the `@/*` path alias (`src/*`). Relative traversal syntax (e.g., `../../`) is strictly banned via `no-restricted-imports`.

### Type-Safe Static Analysis

- **Project Service Parser**: ESLint integrates directly with `typescript-eslint` project services for full cross-file type resolution.
- **Async Promise Safety**: `@typescript-eslint/no-floating-promises` and `@typescript-eslint/no-misused-promises` eliminate unhandled promise rejections.
- **Strict Accessibility**: `eslint-plugin-jsx-a11y` ensures accessible keyboard navigation, valid ARIA attributes, and accessible color contrast.

### Design System & Theme Engine

- **Tailwind CSS v4 Engine**: Utilizes `@tailwindcss/vite` with native CSS variables and modern cascade layers.
- **Curated Enterprise Palette**: Strict neutral grayscale base paired with a single solid primary blue accent (`#2563EB` / `hsl(221.2 83.2% 53.3%)`) across light and dark modes. No distracting neon glows, glassmorphism, or multi-gradient backgrounds.
- **Headless UI Primitives**: Built upon Radix UI primitives via shadcn/ui to ensure robust keyboard navigation, focus management, and screen reader announcements.
- **Theme Switching**: Dark and light modes orchestrated via `next-themes` with local storage persistence and system preference synchronization.

---

## Key Features

| Domain                        | Highlights                                                                                                                                                   |
| :---------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Biography & Skills**        | Tabbed competency categorization (Frontend, Backend, DevOps, Cloud), credential badges, and dynamic local time indicator (`Asia/Kolkata`).                   |
| **Interactive Projects Grid** | Data grid powered by **TanStack Table**, featuring real-time client-side text search, multi-faceted category filtering, and route-level project details.     |
| **Experience Timeline**       | Enterprise work history timeline documenting roles, quantifiable engineering accomplishments, and tech stack tags.                                           |
| **Contact Gateway**           | Fully typed contact form leveraging **React Hook Form** + **Zod** validation, integrated clipboard utilities, and **Sonner** toast alerts.                   |
| **Resilient Routing**         | Declarative routing with **React Router v7**, route-level code splitting (`React.lazy`), Suspense loading skeletons, and localized error boundary fallbacks. |

---

## Tech Stack

### Core & Framework

- **Runtime / Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Language**: [TypeScript ~6.0](https://www.typescriptlang.org/) (Strict Mode)
- **Routing**: [React Router v7](https://reactrouter.com/)

### UI & Styling

- **CSS Architecture**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Component Primitives**: [shadcn/ui](https://ui.shadcn.com/) / [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Typography**: Self-hosted [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) via `@fontsource/ibm-plex-sans`
- **Theme Provider**: [next-themes](https://github.com/pacocoursey/next-themes)

### State, Forms & Tables

- **Async State**: [TanStack Query v5](https://tanstack.com/query/latest)
- **Tables & Filtering**: [TanStack Table v8](https://tanstack.com/table/latest)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod v4](https://zod.dev/)
- **Toast Notifications**: [Sonner](https://sonner.emilkowal.ski/)

### Quality, Testing & DevOps

- **Test Runner**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/) + [jsdom](https://github.com/jsdom/jsdom)
- **Linter & Code Quality**: [ESLint 9](https://eslint.org/) (Flat Config) + [typescript-eslint](https://typescript-eslint.io/) + [eslint-plugin-boundaries](https://github.com/javierbrea/eslint-plugin-boundaries) + [eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y)
- **Code Formatter**: [Prettier](https://prettier.io/) + `prettier-plugin-tailwindcss`
- **Git Hooks**: [Husky](https://typicode.github.io/husky/) + [lint-staged](https://github.com/lint-staged/lint-staged) + [Commitlint](https://commitlint.js.org/)

---

## Repository Structure

```text
djain/
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI validation pipeline
├── .husky/
│   ├── commit-msg               # Commit message conventional validation hook
│   └── pre-commit               # Staged files linting and formatting hook
├── docs/
│   └── ARCHITECTURE.md          # In-depth architectural rules and guidelines
├── public/
│   ├── .well-known/
│   │   └── security.txt         # RFC 9116 security contact & policy disclosure
│   ├── _headers                 # Cloudflare / Netlify production security headers
│   └── projects/                # Optimized project preview assets
├── src/
│   ├── components/
│   │   ├── layout/              # RootLayout, RouteErrorFallback, Shell components
│   │   ├── ui/                  # Accessible headless UI primitives (shadcn)
│   │   ├── SocialLinks.tsx      # Reusable social link bar
│   │   └── ThemeProvider.tsx    # Next-themes wrapper
│   ├── data/                    # Type-safe content definitions (CMS pattern)
│   │   ├── education.ts         # Academic background and certifications
│   │   ├── experience.ts        # Career timeline, metrics, and achievements
│   │   ├── profile.ts           # Bio, role, location, and metadata
│   │   ├── projects.ts          # Project portfolio inventory
│   │   ├── routes.ts            # Centralized typed route dictionary
│   │   ├── site.ts              # Global site configuration & navigation links
│   │   ├── skills.ts            # Categorized skills matrix
│   │   └── socials.ts           # External links & handles
│   ├── hooks/                   # Shared custom React hooks (useClipboard, useTheme, etc.)
│   ├── lib/                     # Global utilities (QueryClient, formatters, cn)
│   ├── pages/                   # Feature-encapsulated page views
│   │   ├── About/               # Bio, tabbed skills, and education view
│   │   ├── Contact/             # Validated contact form and feedback gateway
│   │   ├── Experience/          # Career milestones and technical achievements
│   │   ├── NotFound/            # Accessible 404 error page
│   │   └── Projects/            # Data-table project catalog & detail views
│   ├── types/                   # TypeScript contracts (domain models, navigation)
│   ├── App.tsx                  # Root application wrapper with query/theme providers
│   ├── index.css                # Tailwind CSS v4 design system tokens
│   ├── main.tsx                 # DOM entrypoint
│   └── router.tsx               # React Router v7 configuration with lazy splitting
├── test/                        # Vitest unit, schema, hook, and smoke tests
├── commitlint.config.js         # Conventional Commits ruleset
├── eslint.config.js             # Flat ESLint configuration with boundary rules
├── package.json                 # Project dependencies and script declarations
├── tsconfig.json                # Project reference root TypeScript configuration
├── vercel.json                  # Production Vercel deployment & security headers
└── vite.config.ts               # Vite bundler configuration with @ path alias
```

---

## Getting Started

### Prerequisites

- **Node.js**: `>= 22.0.0` (Pinned in [`.nvmrc`](.nvmrc))
- **npm**: `>= 10.0.0`

If using Node Version Manager (`nvm`):

```bash
nvm use
```

### Installation

```bash
# Clone the repository
git clone https://github.com/iamdheerajjain/djain.git

# Enter project root
cd djain

# Install dependencies (respects package-lock.json)
npm install
```

### Development Server

Launch the Vite local development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Navigate to [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

The project includes an operational suite of scripts for local development, verification, and builds:

| Script          | Command                 | Purpose                                                                        |
| :-------------- | :---------------------- | :----------------------------------------------------------------------------- |
| `dev`           | `npm run dev`           | Boots local Vite development server with fast HMR                              |
| `build`         | `npm run build`         | Compiles TypeScript (`tsc -b`) and generates production bundle in `dist/`      |
| `preview`       | `npm run preview`       | Locally serves the compiled production build from `dist/`                      |
| `lint`          | `npm run lint`          | Runs ESLint flat config checking types, accessibility, and boundaries          |
| `lint:fix`      | `npm run lint:fix`      | Automatically fixes fixable ESLint warnings and errors                         |
| `format`        | `npm run format`        | Formats all code files using Prettier and Tailwind plugin                      |
| `format:check`  | `npm run format:check`  | Verifies code formatting compliance in CI                                      |
| `typecheck`     | `npm run typecheck`     | Executes TypeScript type verification without emitting output (`tsc --noEmit`) |
| `test`          | `npm run test`          | Runs the full Vitest suite (unit, schema, hook, and smoke tests)               |
| `test:watch`    | `npm run test:watch`    | Runs Vitest in interactive watch mode for TDD                                  |
| `test:coverage` | `npm run test:coverage` | Executes tests and generates code coverage statistics                          |
| `check`         | `npm run check`         | **Master verification command**: runs format check, lint, typecheck, and tests |

---

## Content Management Guide

All personal and professional copy is strictly decoupled from presentation components. To update content, edit the corresponding type-safe data module in [`src/data/`](src/data):

| File                                               | Content Controlled                                                  |
| :------------------------------------------------- | :------------------------------------------------------------------ |
| [`src/data/profile.ts`](src/data/profile.ts)       | Full name, current role, location, headline, and bio statement      |
| [`src/data/skills.ts`](src/data/skills.ts)         | Skill categories (Languages, Frameworks, Cloud/DevOps, Tools)       |
| [`src/data/projects.ts`](src/data/projects.ts)     | Project catalog: titles, tags, live URLs, repository links, metrics |
| [`src/data/experience.ts`](src/data/experience.ts) | Employment history, company names, date ranges, and bullet metrics  |
| [`src/data/education.ts`](src/data/education.ts)   | Degrees, institutions, GPA/scores, coursework, and dates            |
| [`src/data/socials.ts`](src/data/socials.ts)       | Social profiles (GitHub, LinkedIn, Email, X)                        |
| [`src/data/site.ts`](src/data/site.ts)             | Site metadata, navigation items, and default title/description      |

> **Note**: TypeScript guarantees that invalid schema structures or missing required fields will fail compilation at build time.

---

## Testing & Quality Assurance

The test suite is built on **Vitest** with `@testing-library/react` and configured with happy-path and edge-case coverage:

```bash
# Run test suite
npm run test

# Run full quality gate
npm run check
```

### Test Scope

1. **Utility & Pure Functions**: Date formatting, time calculation, array manipulation (`test/format.test.ts`, `test/time.test.ts`, `test/array.test.ts`).
2. **Schema & Validation**: Zod contract enforcement for contact form inputs (`test/contact.schema.test.ts`).
3. **Custom Hooks**: Filter state management and search query hooks (`test/useProjectFilters.test.ts`).
4. **Smoke & Integration Tests**: Full-tree page rendering with mocked providers to catch render-phase crashes (`test/pages.smoke.test.tsx`).

---

## Security & Production Hardening

The repository enforces enterprise-grade web security headers configured for both **Vercel** (`vercel.json`) and **Cloudflare/Netlify** (`public/_headers`):

- **Content-Security-Policy (CSP)**: Strict restriction of external script, style, and media injection.
- **Strict-Transport-Security (HSTS)**: `max-age=63072000; includeSubDomains; preload` enforces HTTPS everywhere.
- **X-Frame-Options**: `DENY` eliminates clickjacking vectors.
- **X-Content-Type-Options**: `nosniff` prevents MIME-type sniffing exploits.
- **Referrer-Policy**: `strict-origin-when-cross-origin` shields outbound referrer leakage.
- **Permissions-Policy**: Disables camera, microphone, geolocation, and payment APIs.
- **RFC 9116 Compliance**: Security reporting instructions published at [`public/.well-known/security.txt`](public/.well-known/security.txt).

---

## Continuous Integration (CI/CD)

The repository runs an automated GitHub Actions pipeline on every push and pull request to `main` and `master`:

```mermaid
flowchart LR
    A[Git Push / PR] --> B[Checkout & Setup Node 22]
    B --> C[npm ci]
    C --> D[Format Check]
    D --> E[ESLint & Boundaries]
    E --> F[TypeScript Typecheck]
    F --> G[Vitest Suite]
    G --> H[Vite Production Build]
```

---

## Commit Conventions

All commit messages must adhere to the [Conventional Commits](https://www.conventionalcommits.org/) specification, enforced locally via **Husky** and **Commitlint**:

```text
<type>(<optional scope>): <description>
```

### Approved Types

- `feat`: A new user-facing feature or page addition
- `fix`: A bug fix
- `docs`: Documentation updates only
- `style`: Changes that do not affect the meaning of code (formatting, linting)
- `refactor`: Code changes that neither fix a bug nor add a feature
- `perf`: Performance improvements
- `test`: Adding missing tests or updating existing tests
- `chore`: Build tooling, dependency upgrades, or configuration adjustments
- `ci`: CI/CD workflow configuration updates

**Examples:**

```bash
git commit -m "feat(projects): add multi-tag filtering capability"
git commit -m "docs: expand enterprise architectural guide in readme"
git commit -m "chore: upgrade typescript and eslint dependencies"
```

---

## License

This project is open source and available under the [MIT License](LICENSE).
