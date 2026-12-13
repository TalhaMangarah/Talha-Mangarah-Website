# talhamangarah.com

Personal website and blog. Static site built with [Astro](https://astro.build), hosted on
[Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/) (free tier).

## Stack

| Feature          | How                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------- |
| Content          | Markdown in `src/content/blog/`                                                       |
| Code blocks      | [Expressive Code](https://expressive-code.com) (light/dark themes, copy button)       |
| Search           | [Pagefind](https://pagefind.app), index built after `astro build`, UI at `/search/`   |
| Comments         | [giscus](https://giscus.app) (GitHub Discussions), configured in `src/consts.ts`      |
| Revision history | Built from `git log --follow` for each post, links to GitHub diffs (`src/lib/git.ts`) |
| Social images    | Generated at build time with satori → `/og/<slug>.png`                                |
| Analytics        | Cloudflare Web Analytics (optional, `PUBLIC_CF_ANALYTICS_TOKEN`)                      |
| RSS / sitemap    | `/rss.xml`, `/sitemap-index.xml`                                                      |

## Commands

```sh
pnpm install
pnpm dev        # http://localhost:4321 (search isn't available in dev)
pnpm build      # astro build + pagefind -> dist/
pnpm preview    # serve dist/ with Cloudflare's local runtime (wrangler dev)
pnpm check      # type-check
pnpm deploy     # build + wrangler deploy (CI does this on push to master)
```

## Writing a post

Create `src/content/blog/<slug>.md` - the filename becomes the URL `/blog/<slug>/`.

```md
---
title: "Post title"
description: "One-line summary (used for SEO, RSS and the post list)"
pubDate: "2026-12-13"
updatedDate: "2026-12-20" # optional, shown as "Updated ..."
heroImage: "/assets/posts/<folder>/hero.jpg" # optional, file lives in public/
categories: self-hosted, docker # comma separated -> tags
draft: false # optional, drafts only appear in `pnpm dev`
---
```

Every commit that touches a post appears in that post's **Revision history**, so write a
meaningful commit message when editing a post. Add `[skip history]` to a commit message to
hide trivial commits (formatting, typo-only) from the history list.

## Deployment

`.github/workflows/deploy.yml` builds on every push/PR. Pushes to `master` deploy to production;
PRs get a preview URL. Repository secrets needed: `CLOUDFLARE_API_TOKEN` (Workers Scripts:Edit
permission) and `CLOUDFLARE_ACCOUNT_ID`. Optional repo variable: `CF_ANALYTICS_TOKEN`.

## History

The previous Astro 4 + Vercel site (2024) is preserved on the `archive-2024` branch and the
`v1-2024` tag. An older site lives on the `archive` branch.
