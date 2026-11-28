# Daniel Wan: Portfolio

My personal portfolio: mechatronics projects, experience and a little about me.

**Live site:** https://danielwan-eng.github.io

## Built with

- [Astro](https://astro.build): a static site, no server needed
- [Keystatic](https://keystatic.com): a local editor for the site's text, projects and photos
- Plain CSS with design tokens (no CSS framework)
- GitHub Actions to build and publish to GitHub Pages on every push to `main`

## Running it locally

```sh
npm install
npm run dev
```

- Site: http://localhost:4321
- Content editor: http://localhost:4321/keystatic (only while `npm run dev` is running)

| Command           | What it does                              |
| :---------------- | :---------------------------------------- |
| `npm run dev`     | Local site and content editor             |
| `npm run build`   | Builds the static site into `dist/`       |
| `npm run preview` | Previews the built site before publishing |

## Where things live

```text
src/
  content/projects/     one file per project (written by Keystatic)
  content/singletons/   site settings, home, about and resume text
  assets/               images (optimised at build time)
  components/           navbar, footer, cards, polaroids and home sections
  pages/                one file per page
  styles/               design tokens and global styles
public/                 favicons and resume.pdf
```

## Adding a project

1. Run `npm run dev` and open the content editor.
2. Go to **Projects** and choose **Add**. Fill in the details and add a cover image.
3. Save, check the page locally, then commit and push. The live site updates a few minutes later.
