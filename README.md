# Running Keploy on a Go App

A single-page documentation site walking through Keploy's Echo + Postgres quickstart on Windows via WSL — written after actually running it, including the places where the docs and the current CLI disagree.

**Live:** https://keploy-go-tutorial.vercel.app

## What's in the tutorial

Keploy records real HTTP traffic and the database calls behind it, then replays both as tests with no live database needed. The tutorial covers installing the CLI, logging in, running the `echo-sql` sample, recording test cases, and replaying them — plus the friction points a newcomer hits along the way:

- Version numbers differ between the docs site, its screenshots, and the installed binary
- `PATH=$PATH` breaks in WSL because inherited Windows paths contain spaces
- `sudo -E` is silently ignored on many WSL sudo configurations
- The `postgresDb` host line number is listed differently in the README (27), the quickstart (41), and the actual code (47)
- `--goCoverage` no longer exists in 3.8.2
- The sample repo ships a `test-set-0` whose mocks fail to unmarshal on 3.8.2, taking the whole test run down with an error that points elsewhere

Tested against **Keploy 3.8.2** on Ubuntu 22.04 under WSL2.

## Built with

- **Next.js 16** (App Router)
- **MDX** via `@next/mdx` — the tutorial is one `.mdx` file with custom React components mixed into the Markdown
- **Tailwind CSS 4** with `@tailwindcss/typography`
- **rehype-pretty-code** + **Shiki** for syntax highlighting
- **next-themes** for the dark/light toggle

### Custom components

- `<Callout type="info" | "warning" | "gotcha">` — highlighted notes and gotchas
- `<Details summary="...">` — collapsible sections for longer explanations
- `<Terminal tone="green" | "blue" | "maroon">` — colour-coded terminal output

## Running locally

```bash
git clone https://github.com/VidhiDixit2000/keploy-go-tutorial.git
cd keploy-go-tutorial
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  page.mdx        the tutorial
  layout.tsx      header, footer, theme provider
  globals.css     Tailwind + syntax highlighting styles
components/
  Callout.tsx
  Details.tsx
  Terminal.tsx
  ThemeProvider.tsx
  ThemeToggle.tsx
mdx-components.tsx  registers components for use inside MDX
```

---