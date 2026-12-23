# Portfolio Website

My portfolio website, built with [Astro](https://astro.build) and Tailwind CSS. A CRT phosphor terminal theme showcasing my projects, GitHub activity and a contact form.

## Tech Stack

- **Astro**: static site, zero framework runtime; interactivity via small `<script>` tags
- **Tailwind CSS v4**: styling (theme tokens in `src/styles/global.css`)
- **TypeScript**: type-checked with `astro check`
- **Vercel**: hosting and analytics

## Getting started

Requires Node.js 22.23.4 or newer.

```sh
git clone https://github.com/kvnlnk/website.git
cd website
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

## Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the dev server                     |
| `npm run build`   | Type-check and build to `dist/`          |
| `npm run preview` | Preview the production build             |
| `npm run check`   | Type-check `.astro` and `.ts` files      |
| `npm test`        | Build the site and run the browser tests |
| `npm run lint`    | Check formatting (Prettier) and ESLint   |
| `npm run format`  | Format all files with Prettier           |

## Testing

The [Playwright](https://playwright.dev) tests in `tests/` run against the production build. Install the browser once, then run them:

```sh
npx playwright install --only-shell chromium
npm test
```

The test server uses port 4333; set `TEST_PORT` to change it. External requests are blocked or mocked, so no test reaches GitHub or FormSubmit. Projects are read from `src/content/projects/`, so adding one needs no test changes.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs the jobs `lint`, `typecheck`, `test` and `build` on every pull request and on pushes to `main`. If a test fails, the Playwright report is attached to the run. Deployments are handled by Vercel's Git integration, not by this workflow.

## Project structure

```
src/
├── assets/         # Images processed by Astro (project previews)
├── components/
│   ├── layout/     # Header, Footer
│   ├── sections/   # Landing, Projects, GitHub, Contact
│   └── ui/         # BootSequence, ProjectTile
├── content/        # Markdown content (projects/)
├── data/           # Site config
├── layouts/        # Base HTML layout
├── pages/          # index.astro
└── styles/         # global.css (Tailwind + CRT theme)
tests/              # Playwright tests
public/             # Static files served as-is (favicon, robots.txt)
```

## Customization

- Site info (name, links, email): `src/data/site.ts`
- Projects: one markdown file per project in `src/content/projects/` (see below)
- Theme colors and effects: `src/styles/global.css`

## Adding a project

1. Put a preview image in `src/assets/projects/` (SVG, PNG or JPG; raster images are converted to WebP at build time).
2. Create `src/content/projects/<name>.md`:

   ```md
   ---
   title: My Project
   description: One or two sentences shown on the card.
   image: ../../assets/projects/my-project.png
   link: https://github.com/kvnlnk/my-project
   tags: [Astro, TypeScript]
   order: 1 # optional, lower comes first; projects without order go last
   draft: false # optional, true hides the project
   ---
   ```

The frontmatter is validated against the schema in `src/content.config.ts`, so a missing field or invalid URL fails the build with a clear error.

## License

This project is licensed under the GNU General Public License v3.0. See the [LICENSE](LICENSE) file for details.
