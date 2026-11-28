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

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start the dev server                   |
| `npm run build`   | Type-check and build to `dist/`        |
| `npm run preview` | Preview the production build           |
| `npm run check`   | Type-check `.astro` and `.ts` files    |
| `npm run lint`    | Check formatting (Prettier) and ESLint |
| `npm run format`  | Format all files with Prettier         |

## Project structure

```
src/
├── components/
│   ├── layout/     # Header, Footer
│   ├── sections/   # Landing, Projects, GitHub, Contact
│   └── ui/         # BootSequence, ProjectTile
├── data/           # Site config and project list
├── layouts/        # Base HTML layout
├── pages/          # index.astro
└── styles/         # global.css (Tailwind + CRT theme)
public/             # Static assets (favicon, project images)
```

## Customization

- Site info (name, links, email): `src/data/site.ts`
- Projects: `src/data/projects.ts`
- Theme colors and effects: `src/styles/global.css`

## License

This project is licensed under the GNU General Public License v3.0. See the [LICENSE](LICENSE) file for details.
