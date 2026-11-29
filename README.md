# Siddharth Sengupta

My personal website and technical blog, built with [Astro](https://astro.build/) using the [AstroPaper](https://github.com/satnaing/astro-paper) theme.

## Tech Stack

- **Framework:** Astro
- **Theme:** AstroPaper
- **Language:** TypeScript
- **Content:** Markdown / MDX
- **Search:** Pagefind
- **Package Manager:** pnpm
- **Hosting:** Cloudflare Workers

## Local Development

### Prerequisites

- Node.js (24 LTS recommended)
- pnpm

### Getting Started

```bash
git clone https://github.com/sid-sg/portfolio.git
cd portfolio
pnpm install --frozen-lockfile
pnpm dev
```

The development server is available at `http://localhost:4321` by default.

### Commands

| Command | Description |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Type-check, build static pages and generate the search index |
| `pnpm preview` | Preview the production build locally |
| `pnpm exec wrangler deploy` | Deploy the production build to Cloudflare |

## Customization

| File | Purpose |
| --- | --- |
| `astro-paper.config.ts` | Site metadata, author, URL and social links |
| `src/pages/index.astro` | Homepage and introduction |
| `src/content/pages/about.mdx` | About page |
| `src/data/projects.ts` | Project information |
| `src/assets/images/profile.jpg` | Profile photograph |
| `src/content/posts/` | Blog posts |
| `wrangler.jsonc` | Cloudflare deployment configuration |

Empty social URLs are hidden automatically. The homepage displays the first three projects, while the Projects page displays the complete list.

## Writing a Blog Post

Create a Markdown or MDX file in `src/content/posts/`, for example `first-note.md`, with the following frontmatter:

```markdown
---
title: First note
description: A short summary of the note.
pubDatetime: 2026-01-01T00:00:00Z
tags: [systems]
---

Write your article here.
```

The post will be available at `/blogs/first-note/` after publishing.

- Use the intended publication date.
- Set `draft: true` to hide unpublished posts.
- Future-dated posts become eligible for publication on their publication day in the configured site timezone.
- Blog listings, tags, RSS and the search index are generated at build time.

## Deployment

The website is hosted on Cloudflare Workers using static assets, with automatic deployments from the `main` branch.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `pnpm build` |
| Build output | `dist/` |
| Deploy command | `pnpm exec wrangler deploy` |
| Preview command | `pnpm exec wrangler preview` |

The production URL is configured through `site.url` in `astro-paper.config.ts` and is used for canonical links, the sitemap and RSS.

To deploy manually:

```bash
pnpm build
pnpm exec wrangler deploy
```

## License

Based on [AstroPaper](https://github.com/satnaing/astro-paper), licensed under the MIT License. See [LICENSE](./LICENSE) for details.
