# Siddharth Sengupta

Personal developer website and technical blog built with AstroPaper. The theme’s MIT license is in LICENSE.

## Development

Use pnpm and a Node.js version supported by package.json. Install dependencies with `pnpm install --frozen-lockfile`. Run `pnpm exec astro dev --background` for local development. Run `pnpm build` to type-check, generate static pages and create the Pagefind search index. Use `pnpm preview` to preview the result.

## Personal details and deployment

Edit the site name, description, author and social links in `astro-paper.config.ts`. Empty social URLs stay hidden. Add a square photo at `src/assets/images/profile.jpg` to replace the initials on the homepage. Edit the introduction in `src/pages/index.astro` and the About text in `src/content/pages/about.mdx`.

Add projects to `src/data/projects.ts`. The homepage shows the first three entries, and the Projects page displays the full list.

Before deploying, change `site.url` in `astro-paper.config.ts` from the local development address to your public origin, then rebuild. The build uses this URL for canonical links, the sitemap and RSS. Set the host’s build command to `pnpm build` and publish directory to `dist/`.

## Publishing a post

Create a Markdown or MDX file such as `src/content/posts/first-note.md` with the following frontmatter and your article underneath.

```markdown
---
title: First note
description: A short summary of the note.
pubDatetime: 2026-01-01T00:00:00Z
tags: [systems]
---

Write your article here.
```

Use your intended publication date. Drafts (`draft: true`) are hidden, and future-dated posts become eligible on their publication day in the site timezone. Rebuild and deploy to publish. The example filename produces `/blogs/first-note/`. Blog listings, tags, RSS and search update at build time.
