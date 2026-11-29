# Architecture Guide

This portfolio application is built as an enterprise-grade, feature-based, fully typed React application with Vite, Tailwind CSS v4, and shadcn/ui.

## 1. Architectural Layers & Dependency Rules

The dependency flow is strictly unidirectional:
`pages` -> `components` -> shared (`hooks`, `lib`, `types`, `data`)

### Layer Guidelines

- **`src/pages`**: Modular page views (`About/`, `Projects/`, `Experience/`, `Contact/`, `NotFound/`). Each directory encapsulates its page component, local subcomponents, hooks, and schemas.
- **`src/components`**: Shared application components and layout shells (`RootLayout.tsx`, `RouteErrorFallback.tsx`, `SocialLinks.tsx`, `ThemeProvider.tsx`, `ui/`). Components never import from `pages`.
- **`src/hooks`, `src/lib`, `src/data`, `src/types`**: Shared core utilities, domain data, hooks, and contracts. Shared code must **never** import from `pages` or `components`.
- **Import Aliasing**: All cross-folder imports must use `@/*` aliases. Relative parent traversing (`../../`) is prohibited.
- **Enterprise ESLint Standards**:
  - **Type-Aware Static Analysis**: Uses `tseslint.configs.recommendedTypeChecked` and `stylisticTypeChecked` with TypeScript project services.
  - **Async Safety**: `@typescript-eslint/no-floating-promises` and `@typescript-eslint/no-misused-promises` eliminate unhandled async rejections.
  - **Architecture Boundaries**: `eslint-plugin-boundaries` enforces layer isolation between shared modules, components, and pages.
  - **Accessibility (WCAG)**: `eslint-plugin-jsx-a11y` enforces ARIA attributes, semantic markup, and accessible interactive roles.
  - **Code Hygiene**: Strict equality (`eqeqeq`), consistent type imports (`import type`), no debuggers, restricted console logging, and nullish coalescing.

## 2. Component & UI Rules

- **shadcn/ui Primitives**: All interactive controls (`Button`, `Input`, `Select`, `Textarea`, `Table`, `Dialog`/`Sheet`, `Tabs`, `Accordion`, etc.) come from `src/components/ui`. Raw HTML interactive elements are forbidden.
- **Semantic Layout**: Layout structure uses semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`, `h1`-`h6`, `p`, `ul`, `li`, `img`) with Tailwind utility classes.
- **Color System**: A coral accent (`#F76F53` light / `#FE846B` dark as `--primary`, `#D02908` light / `#FE846B` dark as `--ring`, and ink `#2E2E2E` as `--primary-foreground`) paired with warm neutrals derived from foreground and background (`#F2F0E3` light / `#171715` dark, `#FFFFFF` / `#232321` cards, and a 12% white hairline rim instead of shadows on dark mode cards). Errors use neutral `--destructive` styling (icon, text, and stronger border, never red). No gradients, glassmorphism, or colored badges.
- **Typography**: Single typeface throughout the application: IBM Plex Sans self-hosted via `@fontsource/ibm-plex-sans`.

## 3. State Management & Asynchronous Data

- **Forms**: React Hook Form managed through Zod schemas located in the feature's `schemas/` directory (`*.schema.ts`), with types inferred via `z.infer`.
- **Async State**: TanStack Query handles asynchronous mutations and queries with typed query keys defined in `src/constants/queryKeys.ts`. Feature API files (`*.api.ts`) handle client-side simulated operations.

## 4. How to Add a New Page or Feature

### Adding a Feature

1. Create a directory under `src/features/<feature-name>/`.
2. Add necessary subdirectories:
   - `components/`: Domain-specific components composing shadcn primitives and semantic HTML.
   - `hooks/`: Domain hooks (e.g. `use<Feature>.ts`).
   - `schemas/`: Zod validation schemas (`<feature>.schema.ts`).
   - `api/`: API clients (`<feature>.api.ts`).
   - `types/`: Feature-specific types.
3. Export the feature's public contract in `src/features/<feature-name>/index.ts`.

### Adding a Route/Page

1. Add the path constant to `src/constants/routes.ts` in `ROUTES`.
2. Add the route key type to `src/types/navigation.ts` if adding to navigation.
3. Create the lazy-loaded page component in `src/pages/<PageName>Page.tsx` with a default export.
4. Register the route in `src/app/router/routes.config.ts`.
5. Add navigation metadata to `src/config/site.ts` if it should appear in the header navigation menu.
