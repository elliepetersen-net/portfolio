# @ellie/ui

Reusable React components, theme tokens, and portfolio-foundation components for Ellie Petersen's portfolio. The package builds independently and is not published.

## Install and use

Install the package in an app that has React 18 or newer, then import the public API and stylesheet:

```jsx
import { Button, Heading, ThemeProvider } from "@ellie/ui";
import "@ellie/ui/styles.css";

function App() {
  return (
    <ThemeProvider>
      <main>
        <Heading as="h1">A heading</Heading>
        <Button onClick={() => console.log("Clicked")}>Action</Button>
      </main>
    </ThemeProvider>
  );
}
```

`ThemeProvider` persists settings under `ellie-studio-v3` by default, applies resolved CSS variables to the document, and exposes settings and actions through `useTheme`. Provide a distinct `storageKey` when embedding the package in a separate app.

## Build and pack

From the repository root:

```sh
npm run build --workspace @ellie/ui
npm test --workspace @ellie/ui
```

The build emits ESM, CommonJS, and `styles.css` into `dist/`. The package test runs the build and performs `npm pack --dry-run`; it does not publish. Each exported component has its own source file under `src/components/`, with portfolio-specific exports under `src/components/portfolio/`.

The component stylesheet is scoped to the package's component classes. `portfolio.css` contains the portfolio-specific foundation visuals and expects one of the portfolio scope classes used by the app.
