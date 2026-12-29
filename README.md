# Ellie Petersen — portfolio

A React 19 portfolio built with Vite. The live design system powers both the design workspace and the presentation view; the case-study content and original media are independent of the UI library.

## Start here

- [Agent instructions](AGENTS.md) explain where to edit and what to verify.
- [Project map](docs/project-map.json) lists routes, components, Figma nodes and design variables. Regenerate with `npm run docs:generate`.
- [Recruiter profile](src/data/profile.js) contains the public summary. The production build generates a readable HTML page at `/profile/`, a Markdown summary at `/llms.txt`, page metadata and a sitemap. Set `SITE_ORIGIN` to the final HTTPS origin when building on a new domain.
- This is JavaScript and JSX. React Router handles in-app navigation; `src/data/route-paths.js` is the shared source for router paths and prerendered pages. Vite uses the root `index.html` as its sole source template and generates route-specific static pages during the build. TypeScript, Storybook and automatic Figma sync remain future learning steps.

## Development

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
npm run format
npm test
npm run build
npm run preview
```

`npm run format` applies Prettier to application JavaScript, JSX, and CSS in `src/`, plus the design-system package CSS, using four-space indentation.

The production build outputs a prerendered React page for every entry in `src/data/route-paths.js` and one standalone HTML profile in `dist/`, with a shared React and CSS bundle. The client mounts with the visitor's stored preferences. Sites hosts the static output; no application server or external image downloads are needed.

## Project structure

```text
packages/ellie-ui/      Local npm workspace: reusable design system
  src/components/       One file per exported UI component
  src/theme/            Palette definitions, semantic tokens, theme context
  src/styles/           Shared component styles
  src/index.jsx         Public exports
src/
  data/                 Route paths, project facts and the public profile
  pages/                The Ellie UI showcase page
  layouts/              Design/presentation workspace shell and state
  features/             Presentation pages, case studies, inspection, live CSS, theme controls, galleries, contact
  styles/               Portfolio-specific styles, separate from the UI library
  App.jsx               Shared React app composition
  main.jsx              Client entry
  prerender.jsx         Static React rendering entry
public/assets/          Original artwork, photography and résumé
scripts/                Build-time prerendering and historical asset import
tests/                  Token and contrast regression tests
```

## Component API

The portfolio consumes components from the local `@ellie/ui` package rather than importing application files into the library. The package builds independently to ESM and CommonJS with a separate stylesheet and can be packed for distribution, but is not published.

```jsx
import { ThemeProvider, PortfolioButton } from "@ellie/ui";
import "@ellie/ui/styles.css";

export default function Example() {
  return (
    <ThemeProvider storageKey="example-theme">
      <div className="portfolio-component-scope">
        <PortfolioButton href="/dashboard/">View project</PortfolioButton>
      </div>
    </ThemeProvider>
  );
}
```

- `PortfolioButton` renders an anchor for an href and a native button for an action. Use `PortfolioLinkedInButton` for the branded icon. The generic `Button` serves workspace UI.
- `PortfolioField` covers both text fields and text areas via `multiline`. `PortfolioSegmentedControl` uses a zero-based value and reports the selected index. Gallery arrows take Previous or Next.
- For a first exercise, trace the View project label from `src/features/presentation/PresentationPages.jsx` to `PortfolioProjectCard` and its nested `PortfolioButton`. Look up `action/primary` in the project map, then try changing the accent in Design mode. Package styles target the library's component classes; portfolio foundation styles use the portfolio's named scope and the app supplies Clash Display and page layout.
- `Frame`, `Heading`, `Text`, `Image`: reusable structure. `Heading` and `Text` take a `variant` from `packages/ellie-ui/src/theme/typography.js`, the one place that sets text size, weight and line height. Do not set fonts in page CSS.
- `ToggleGroup`, `SelectField`, `PaletteSwatch`: controlled form primitives.
- `ThemeProvider`, `useTheme`: settings, updating/resetting, resolved CSS variables.
- `resolveTokens(settings)`, `serializeCSS(tokens)`, `liveGroups`, `colourRatio(a,b)`: pure utilities for themed previews, CSS export, and contrast tests.

Run `npm run build --workspace @ellie/ui` to build the package, or `npm test --workspace @ellie/ui` to build and inspect the package tarball without publishing it. See [the package README](packages/ellie-ui/README.md) for standalone-consumer setup.

## Theme architecture

Palette primitives resolve into semantic variables consumed by the component styles. Settings for light/dark/high-contrast, accent, scale, spacing, radius, shadow and colour intensity change the resolved values centrally. The live CSS panel reads those same values from context, using the `liveGroups` list in `tokens.js`. The hover colour is derived from the action colour and stops short of failing AA contrast. The inspector reads the real rendered DOM, not hardcoded measurements. Components expose semantic `data-token` attributes to make them selectable without depending on their implementation.

New components belong in the library only if they can be used without portfolio content or navigation. New case studies belong in app data/routes and reuse the shared case study sections and blocks. Presentation and workspace chrome remain app styles.

## Checks

`npm test` verifies token resolution, supported palette contrast combinations, variable updates and deterministic exported CSS. A production build verifies all seven routes; manual interaction checks include theme changes, live CSS copying, inspection and presentation mode. A full WCAG/mobile/device audit and separate package publishing are beyond this refactor.
