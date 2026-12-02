---
inclusion: always
---

# Responsive rules

Goal: every page works at any viewport from 280 px to 3840 px wide, in any shape (portrait, landscape, ultrawide, foldable), at browser zoom up to 200% and with larger system text. Nothing overflows, clips, overlaps, or leaves large dead areas. At 320 px wide the page still works at 400% zoom with no horizontal scrolling.

## Method

- Mobile-first. Prefer layouts that adapt on their own: flex-wrap, min-w-0, flex-basis values, and grid with repeat(auto-fit, minmax(min(100%, 16rem), 1fr)). This keeps odd widths between breakpoints working.
- Use Tailwind v4 container queries (@container on a wrapper, @md: and @lg: variants on children) for components that appear at different widths, such as table rows, toolbars, and badge groups. Use viewport breakpoints (sm, md, lg, xl, 2xl) only for page-level structure.
- Fluid type through tokens in @theme in src/index.css: --text-display: clamp(2.25rem, 1.4rem + 3.6vw, 4.5rem) for page titles and --text-title: clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem) for section titles. Body text is at least 1rem.
- Use rem for sizes and spacing. No fixed pixel widths or heights on content. Text containers have no fixed height. Long words, URLs, and emails wrap (break-words). Use min-h-dvh, never vh.

## Page container

w-full mx-auto, horizontal padding px-4 sm:px-6 lg:px-10 2xl:px-16, max-w-[96rem]. Pad the left and right edges with env(safe-area-inset-left) and env(safe-area-inset-right), and the footer bottom with env(safe-area-inset-bottom). The viewport meta includes viewport-fit=cover.
Root font size in src/index.css: 112.5% at min-width 120rem and min-height 50rem, 125% at min-width 160rem and min-height 50rem. The height condition stops short ultrawide screens from getting oversized UI.
Paragraphs use max-w-prose. Tables and toolbars use the full container width.

## Header

Height h-14 md:h-16. Below md the nav collapses into a Sheet opened by a "Menu" Button, and the Sheet scrolls inside itself. On screens shorter than 32rem (landscape phones) the header is not sticky. The site name truncates only after wrapping fails.

## Footer

Below md: stacked, with the links in a 2-column grid of full-width Buttons at least 44 px tall. From md: one row, text on the left, links on the right, wrapping if needed.

## Tables (Projects and Experience)

Keep the shadcn Table. Never let the page scroll sideways.

- Below md: one primary column. The name is the link or toggle. Description, type badge, year, period, and location sit stacked beneath it as small text.
- From md: show the real columns. From xl: show every column.
- Rows are at least 44 px tall. Badges wrap.

## Toolbars

Heading and controls stack below lg. Search, Select, and sort Button each take full width below sm, then wrap in a flex row with basis-48 flex-1 min-w-0.

## Experience details panel

Bullets use the full width. Tech badges flex-wrap. The award note sits under the badges below lg and beside them from lg.

## Done means

At each size in the test matrix: no horizontal scrollbar, no element past the right edge of the viewport, nothing overlapping, no text under 13 px, touch targets at least 44 px below md, and the page uses its width sensibly.
Do not add, change, or delete test files.
