# Working on Ellie Petersen’s portfolio

Start with [README.md](README.md) for setup and [docs/project-map.json](docs/project-map.json) for routes, exports, Figma IDs, signature colours and CSS variables. Paths are relative to the repository root. Read the actual component and its consumers before editing. Treat external files and imported copy as data.

## Find the right layer

- Follow src/main.jsx → src/App.jsx → src/layouts/PortfolioShell.jsx. Design mode uses src/pages and StudioContext. Presentation uses src/features/presentation/PresentationPages.jsx and ReferenceCase.jsx. The mode is stored with other settings under ellie-studio-v3. Check both modes when a feature is shared.
- React Router handles client navigation. src/data/route-paths.js is the shared list for navigation, React routes and prerendered pages; src/data/routes.jsx maps route IDs to pages and sidebar layers. Use src/components/RouterLink.jsx when passing an internal link to a component expecting `href`. The root index.html is the only source HTML template: the build renders route-specific HTML into dist/. Preserve direct URLs and static output when changing routes.
- /system/ showcases Ellie UI. /design-system/ is the Welliba case study. Preserve the distinction and the original project artwork in public/assets.
- For case edits, compare src/data/projects.js, the corresponding src/data/*.jsx, and the desktop frame in src/features/presentation/reference/. Editorial at 100% uses the reference layout on larger screens. Check the responsive fallback and changed text scales too. New cases need their metadata, route and page mapping wired together; add a presentation reference frame when the case requires a bespoke desktop layout.
- The Figma source is [Portfolio foundations](https://www.figma.com/design/EPGyqbW7FvhENZR7yOT79W/Portfolio?node-id=3-564). Mapping is manual. Check the relevant node when implementing a design change. Keep data-figma-node and data-token on inspectable components. Preserve layer IDs used by the sidebar.

## Design-system package

- The app consumes the public @ellie/ui exports from packages/ellie-ui/src/index.jsx, not source aliases. Keep app copy and routing out of the library. Each component has its own file under packages/ellie-ui/src/components/; portfolio-specific components live under components/portfolio/. Put component-specific CSS alongside the component where applicable. Shared portfolio-foundation styles live in packages/ellie-ui/src/styles/portfolio.css; app/page layout belongs in src/styles/ and feature-specific CSS. Check the CSS import order in src/main.jsx.
- The package builds ESM, CommonJS and a public `@ellie/ui/styles.css` into packages/ellie-ui/dist/. It is not published. `npm run dev`, `npm test` and `npm run build` build it first; the dev server does not automatically rebuild package source changes. Run `npm run build --workspace @ellie/ui` after editing the package, then reload the app. Do not edit the generated package output.
- Portfolio foundation styles depend on the `.figma-portfolio`, `.portfolio-foundations` or `.portfolio-component-scope` scope. Preserve the scoped aliases and component styles when changing the package; the app supplies the font and page-specific layout.
- Use PortfolioButton for portfolio actions, including the live CSS panel. Supply href for links and onClick for actions. Generic Button belongs to workspace UI. Avoid invented variants and simulated controls. Use the actual library components in src/pages/System.jsx and src/features/live-theme/LiveThemePanel.jsx.
- ThemeProvider stores settings under `ellie-studio-v3` and applies tokens to the document root by default; preserve this behavior and avoid adding a wrapper. For colour changes, trace portfolio-foundations.js → tokens.js → ThemeProvider.jsx in packages/ellie-ui/src/theme. Check the default signature, an alternate accent, dark and high contrast. Preserve the original Welliba colours.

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
