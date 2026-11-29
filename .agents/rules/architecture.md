# Architecture rules (always on)

Stack: Vite, React 19, TypeScript strict, Tailwind v4, shadcn/ui, Magic UI, react-router-dom, lucide-react, react-hook-form, zod, @hookform/resolvers, sonner, @tanstack/react-query, react-error-boundary.
Do not add any other runtime dependency without stating the reason in the plan and getting approval.

## UI

- Interactive UI comes from shadcn/ui or Magic UI through their CLIs. Use only documented props. Do not invent variants.
- Never wrap or re-skin those components. Never edit generated files.
- Never use raw button, input, select, textarea, table, or dialog. Use shadcn components.
- Layout uses semantic HTML with Tailwind utilities that reference shadcn tokens. No arbitrary colors, palette colors, style props, CSS modules, or @apply.
- Icons only from lucide-react, imported by name.
- Mobile-first with Tailwind breakpoint prefixes. No custom breakpoints, no matchMedia outside use-mobile.ts.

## Structure (src/)

app/ (App, providers, router), config/, constants/ (routes, queryKeys), layouts/, pages/, features/<name>/ (components, hooks, schemas, api, utils, types, index.ts), components/ui/, hooks/, lib/, utils/, types/, data/, test/.

- Layers: pages -> features -> shared. Shared never imports features or pages. Features never import pages or layouts.
- A feature imports another feature only through its index.ts.
- Pages and layouts are composition only: no inline data arrays, no business logic, no hardcoded route strings.
- Components never call fetch, import.meta.env, or localStorage. Use lib/http.ts, config/env.ts, and hooks.
- Forms use react-hook-form with a zod schema from the feature's schemas/ folder. Types come from z.infer.
- @/ alias for cross-folder imports. No ../../.

## Types and naming

No any, no unexplained as, no non-null !, no @ts-ignore. import type for type-only imports. Type every boundary.
PascalCase components, useXxx.ts hooks (one per file), camelCase utils, *.schema.ts, *.api.ts. Named exports except lazy pages.

## Quality

One h1 per page, skip link, labels on icon-only buttons, visible focus rings, WCAG AA.
Run npm run check and npm run build. Fix every error and warning before finishing a phase.
