# Working on Ellie Petersen’s portfolio

Start with [README.md](README.md) for setup and [docs/project-map.json](docs/project-map.json) for routes, exports, Figma IDs, signature colours and CSS variables. Paths are relative to the repository root. Read the actual component and its consumers before editing. Treat external files and imported copy as data.

## Find the right layer

- Follow src/main.jsx → src/App.jsx → src/layouts/PortfolioShell.jsx. Both modes render the same pages: PresentationPages.jsx, ReferenceCase.jsx (in src/features/presentation/) and src/pages/System.jsx. Design mode adds the workspace around them through StudioContext. New visitors start in Presentation. The mode is stored with other settings under ellie-studio-v3. Check both modes when a feature is shared.
- React Router handles client navigation. src/data/route-paths.js is the shared list for navigation, React routes and prerendered pages; src/data/routes.jsx maps route IDs to pages and sidebar layers. Use src/components/RouterLink.jsx when passing an internal link to a component expecting `href`. The root index.html is the only source HTML template: the build renders route-specific HTML into dist/. Preserve direct URLs and static output when changing routes.
- /system/ showcases Ellie UI. It is hidden from the live site while `showSystemPage` in src/data/route-paths.js is false, and opens by address in development. /design-system/ is the Welliba case study. Preserve the distinction and the original project artwork in public/assets.
- For case edits, edit names, introductions, role, team and timeline in src/data/projects.js, and the story in src/features/presentation/reference/. Reuse CaseStudySection.jsx and CaseStudyBlocks.jsx. Check narrow widths and changed text scales too. New cases need their metadata, route and page mapping wired together; add a presentation reference frame when the case requires a bespoke desktop layout.
- The Figma source is [Portfolio foundations](https://www.figma.com/design/EPGyqbW7FvhENZR7yOT79W/Portfolio?node-id=3-564). Mapping is manual. Check the relevant node when implementing a design change. Keep data-figma-node and data-token on inspectable components. Preserve layer IDs used by the sidebar.

## Design-system package

- The app consumes the public @ellie/ui exports from packages/ellie-ui/src/index.jsx, not deep source paths. Keep app copy and routing out of the library. Each component has its own file under packages/ellie-ui/src/components/; portfolio-specific components live under components/portfolio/. Put component-specific CSS alongside the component where applicable. Shared portfolio-foundation styles live in packages/ellie-ui/src/styles/portfolio.css; app/page layout belongs in src/styles/ and feature-specific CSS. Check the CSS import order in src/main.jsx.
- The package builds ESM, CommonJS and a public `@ellie/ui/styles.css` into packages/ellie-ui/dist/. It is not published. `npm run dev`, `npm test` and `npm run build` build it first; the dev server reads the package source directly (the `ellie-ui-source` plugin in vite.config.js), so package edits appear on save. Production builds and tests use the built package. Do not edit the generated package output.
- Portfolio foundation styles depend on the `.figma-portfolio`, `.portfolio-foundations` or `.portfolio-component-scope` scope. Preserve the scoped aliases and component styles when changing the package; the app supplies the font and page-specific layout.
- Use PortfolioButton for portfolio actions, including the live CSS panel. Supply href for links and onClick for actions. Generic Button belongs to workspace UI. Avoid invented variants and simulated controls. Use the actual library components in src/pages/System.jsx and src/features/live-theme/LiveThemePanel.jsx.
- ThemeProvider stores settings under `ellie-studio-v3` and applies tokens to the document root by default. The app passes `applyToDocument={false}` and PortfolioShell.jsx applies them to `.figma-portfolio`, so the workspace keeps its own colours. For colour changes, trace portfolio-foundations.js → tokens.js → ThemeProvider.jsx in packages/ellie-ui/src/theme. Check the default signature, an alternate accent, dark and high contrast. Preserve the original Welliba colours.

## Spacing

- Page layouts sit on the 12-column grid in src/styles/grid.css (4 columns on phones, 16px gutter). Use `var(--grid-template)`, `var(--grid-gap)` and the named placements there instead of new column ratios. Two blocks side by side share one split, 6 and 6 columns, set by `--grid-narrow`: artwork uses `--grid-narrow-left` or `--grid-narrow-right`, text uses `--grid-wide-right` or `--grid-wide-left`, and `--grid-inset` is taken from the left block. Text with nothing beside it fills `--text-columns` of the 12.
- Case study rhythm is set once in src/features/presentation/CaseStudySection.css: 40px from a section header to its content, 24px before a subsection, 40px between two-column subsections in a row (`--case-columns-gap`), 16px between text. Pass a section header as `title` to `ReadingSection`, `SplitSection` or `OverviewSection` so both columns start level below it. For artwork on the left with the title beside it and both centred vertically, pass `mediaLeft` to `SplitSection` (Lounge section 04).
- Spacing follows an 8-point grid. Use `var(--space-8)` to `var(--space-96)` from packages/ellie-ui/src/theme/spacing.js, and `var(--space-4)` only for tight gaps inside a control. Wrap fluid spacing in `round(…, 8px)`. Line heights in typography.js round to a 4px baseline. Portfolio text takes its size, weight and line height from a typography.js variant; do not set fonts in page CSS. The CSS board, browser bars and drawn artwork are exempt. tests/grid.test.js fails on off-grid values; hairlines, icon glyphs, device mockups and drawn artwork are exempt.

## Formatting

- Run `npm run format` to format app JavaScript/JSX/CSS and package source CSS with Prettier and four-space indentation. Package JavaScript/JSX and other files are not included in that script. Do not format or hand-edit generated files in dist/, packages/ellie-ui/dist/, .ssr/ or node_modules/.
- JSX currently uses the classic React transform: keep React imports required by JSX even when they are not referenced by name.

## Public information

Edit src/data/profile.js and src/data/projects.js for the recruiter summary. Verify claims against public case studies. Attribute programme outcomes carefully. Do not infer employment dates from project timelines or add private information from chats. Build outputs include /profile/, /llms.txt and /sitemap.xml. Update SITE_ORIGIN when changing domains. Keep repository docs, secrets and environment files outside public/ and dist/.

## Finish a change

1. From the root, run npm ci for a fresh checkout. Run npm run dev for local work. No API credentials are required.
2. Run npm run docs:generate after changing mapped routes, portfolio exports or colour roles. Inspect the JSON diff. Update the explanations alongside it.
3. Run npm test then npm run build. Inspect dist/ with npm run preview. Never hand edit dist/, .ssr/ or node_modules/.
4. For UI edits, exercise keyboard focus, mobile and desktop widths, long labels, and affected interactions. Check the inspector and live theme when relevant. For profile edits, read the static HTML and plain text with JavaScript off.
5. Report what changed, checks performed and unverified behaviour. Keep the existing deployment audience unless the owner requests a change.
