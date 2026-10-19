# Personal Portfolio & Systems Engineering Showcase

An enterprise-grade, feature-based, fully typed personal portfolio website built with React 19, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui.

## Tech Stack & Architecture

- **Core**: React 19, TypeScript (Strict Mode), Vite
- **Styling**: Tailwind CSS v4, shadcn/ui (Radix UI primitives), single accent color (`#2563EB`)
- **Typography**: IBM Plex Sans self-hosted via `@fontsource/ibm-plex-sans`
- **Routing**: React Router v7 with route-level code splitting (`React.lazy` + `Suspense` + `Skeleton`)
- **Forms**: React Hook Form with Zod runtime schema validation
- **State & Async**: TanStack Query (v5) with typed query keys, TanStack Table (v9)
- **Quality & Testing**: Vitest, React Testing Library, ESLint with `eslint-plugin-boundaries` and `eslint-plugin-jsx-a11y`, Prettier, Husky, lint-staged, Commitlint

---

## Getting Started

### Prerequisites

- Node.js >= 22.0.0 (version pinned in `.nvmrc`)
- npm >= 10.0.0

### Installation

```bash
# Clone and enter the repository
cd djain

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

| Script                  | Purpose                                                              |
| :---------------------- | :------------------------------------------------------------------- |
| `npm run dev`           | Starts Vite local development server with HMR                        |
| `npm run build`         | Builds TypeScript project and generates production assets in `dist/` |
| `npm run preview`       | Previews the production build locally                                |
| `npm run lint`          | Runs ESLint flat config with accessibility and layer checks          |
| `npm run lint:fix`      | Runs ESLint and auto-fixes fixable issues                            |
| `npm run format`        | Formats all source files using Prettier                              |
| `npm run format:check`  | Checks formatting without modifying files                            |
| `npm run typecheck`     | Runs TypeScript compiler validation (`tsc --noEmit`)                 |
| `npm run test`          | Runs all unit, schema, hook, and component tests using Vitest        |
| `npm run test:watch`    | Runs Vitest in interactive watch mode                                |
| `npm run test:coverage` | Generates test coverage report                                       |
| `npm run check`         | Runs full validation suite: format check, lint, typecheck, and tests |

---

## Project Structure & Layer Direction

The codebase enforces a strict unidirectional dependency architecture:
`pages` -> `features` -> shared (`components/ui`, `hooks`, `lib`, `utils`, `types`, `constants`, `config`, `data`)

```
src/
├── app/                  # Application composition: App.tsx, providers, and router
├── components/
│   └── ui/               # CLI-generated shadcn primitives (never hand-edited)
├── config/               # Site configuration and navigation constants
├── constants/            # Typed ROUTES dictionary and TanStack Query key factories
├── data/                 # Typed content files (the ONLY place to edit site copy)
├── features/             # Feature domains (about, projects, experience, contact)
├── hooks/                # Shared hooks (use-mobile, useTheme)
├── layouts/              # RootLayout (header, responsive sheet, footer) and error fallbacks
├── lib/                  # Logger, TanStack QueryClient, cn helper
├── pages/                # Route-level wrappers setting React 19 metadata
├── test/                 # Test helpers (renderWithProviders) and setup
├── types/                # Domain models, navigation types, and utility types
└── utils/                # Pure utility functions (formatting, array manipulation)
```

For complete architectural rules and instructions on extending the codebase, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Where to Edit Content

All personal content, career history, and project details live in typed files under `src/data/`:

- **Personal Details & Bio**: `src/data/profile.ts`
- **Technical Skills**: `src/data/skills.ts`
- **Projects & Case Studies**: `src/data/projects.ts`
- **Work History & Highlights**: `src/data/experience.ts`
- **Education & Credentials**: `src/data/education.ts`
- **Social & Contact Links**: `src/data/socials.ts`

Updating these files automatically propagates changes across all pages and layouts while preserving TypeScript safety.
