# Responsive rules (always on)

Supported range: 280 px wide up to 3840 px wide, portrait and landscape, browser zoom up to 200%. At 320 px wide the page works at 400% zoom with no horizontal scrolling.

## Rules

- Mobile-first with Tailwind's default breakpoints (sm, md, lg, xl, 2xl). No custom breakpoints.
- No fixed pixel widths on content. Use w-full, max-w-*, min-w-0, flex-wrap, and break-words. Spacing and sizes in rem. No fixed heights on text containers.
- Use min-h-dvh, never vh. Landscape phones: short header, sheets scroll inside themselves.
- Add viewport-fit=cover and pad edges with env(safe-area-inset-*).
- Touch targets at least 44 px. Body text at least 16 px on mobile.
- Images use w-full h-auto with explicit width and height.

## Using the space

- Page container: w-full mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 max-w-7xl.
- In src/index.css raise the root font size on large screens so the whole layout scales: 112.5% from 1920 px, 125% from 2560 px, 150% from 3200 px. This is the only extra CSS allowed.
- Paragraphs use max-w-prose. The container itself is wide.
- From lg, pages use a 12-column grid: a narrow sticky column (4 columns) beside the main content (8 columns), or two balanced columns. From 2xl, tables show their extra columns.
- Below lg everything stacks in one column with comfortable spacing (gap-6 to gap-10, py-8 to py-16).
- No page leaves large empty side margins at any width from 1024 px up. No page stretches text lines past about 75 characters.
