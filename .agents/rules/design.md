# Design rules (always on)

Reference: docs/design/LLM.md and docs/design/APPLE_WEB.md. This file wins on any conflict.
Ignore their jurisdiction checks, iOS, SwiftUI, haptics, and money rules, and the "Setup" npx step.
This is a personal portfolio with the marketing-site treatment.

## Color (src/index.css tokens only)

One accent, coral from zen-browser.app. Everything else is warm neutral. No blue, purple, indigo, cyan, mint, teal, or pink.
The accent appears only where something acts: primary buttons, focus ring, active indicator.

- --background: #F2F0E3 light, #171715 dark
- --foreground: #2E2E2E light, #F5F5F4 dark
- --card and --popover: #FFFFFF light, #232321 dark
- --primary: #F76F53 light, #FE846B dark
- --primary-foreground: #2E2E2E both modes (white fails contrast on this coral)
- --ring: #D02908 light, #FE846B dark
- --muted, --secondary, --accent, --border, --input: warm neutrals derived from foreground at low alpha
- --muted-foreground: at least 4.5:1 on background and card
- --destructive: neutral. Errors use an icon, text, and a stronger border
  Small text and inline links: text-foreground underline underline-offset-4 decoration-primary. No Button variant="link".
  A Vitest test parses index.css and asserts the contrast ratios in both modes.

## Type

IBM Plex Sans only (Latin subset files). Nothing under 13px. Weight 600 for headings, never bold. Headline line-height 1.05 to 1.125. tracking-tight on large headings only.

## Depth and glass

Sections are flat. At most one shadowed element per page. Separators are 1px low-alpha hairlines.
One house shadow token mapped to shadow-sm: 0 16px 32px rgba(0,0,0,.04), 0 4px 12px rgba(0,0,0,.06), 0 1px 1px rgba(0,0,0,.08).
Glass only on the sticky header: solid bg-background/90 base, backdrop-blur added only inside @supports. No other blur or translucency.
Texture instead of elevation: a static dot or grid pattern, or noise at about 3% opacity.

## Motion

Ease-out only, cubic-bezier(0.16, 1, 0.3, 1), under 300ms. Transform and opacity only. Enter from 0.97 scale or a small translate, never scale(0).
Nothing loops. No parallax, scroll-triggered effects, typing effects, counters, or marquees. No scroll-spy.
Everything behind motion-safe:. Layout never shifts when state changes. Press feedback: active:scale-[0.97] via className at call sites.

## Magic UI

Install with: npx shadcn@latest add @magicui/<name>. Generated files are never edited or wrapped.
Max 3 components on the whole site. Each needs a one-line justification in the plan.
After install, inspect the file. Remove it if it has a gradient, glow, backdrop-blur, hard-coded colors, infinite animation, scroll or pointer effects, or text animation, or ignores reduced motion.
Not allowed: bento or card grids, marquee, border beam, shimmer, particles, globe, aurora or gradient text, number ticker, typing or word-rotate text, scroll progress.

## Copy

Every string states a fact or names an action. Sentence case, first person, plain English.
No em dashes, no exclamation marks, no emojis, no taglines, no buzzwords. Say each fact once. Placeholders are short and obviously replaceable.

## States and interaction

Every async surface has loading (Skeleton), empty, error, and offline states. Never prefill a guess. Validation is inline under the field, on blur or submit.
The mobile menu button reads "Menu" in words. One toast at a time.
Look at the real render in light and dark at 1440px and 390px before calling anything done.
