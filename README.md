# vio-cgit-blog

Astro static blog with a cgit-inspired UI.

Production:

- Cloudflare Pages: https://vio-cgit-blog.pages.dev/
- GitHub: https://github.com/RemardReymundo/vio-cgit-blog

## Requirements

- Node.js 22.12.0 or newer
- npm
- Wrangler CLI access to the Cloudflare account
- GitHub push access to this repository

Install dependencies:

```sh
npm install
```

## Local Development

Start the Astro dev server:

```sh
npm run dev
```

Build the static site:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

## Writing Posts

Posts live in `src/content/posts/`.

Create a Markdown file:

```txt
src/content/posts/my-post.md
```

Use this frontmatter:

```md
---
title: My Post
description: Short summary
pubDate: 2026-06-14
tags: ["astro", "blog"]
---

Post body goes here.
```

The public URL will be:

```txt
/posts/my-post/
```

## Deploy To Cloudflare Pages

The Cloudflare Pages project is `vio-cgit-blog`.

`wrangler.toml` points Pages to the `dist` build output:

```toml
name = "vio-cgit-blog"
pages_build_output_dir = "dist"
```

Deploy:

```sh
npm run deploy
```

This runs:

```sh
npm run build
wrangler pages deploy dist --project-name vio-cgit-blog --branch main
```

After deployment, check:

```sh
curl -I https://vio-cgit-blog.pages.dev/
```

A healthy deployment returns `HTTP/2 200`.

## Push To GitHub

Check the working tree:

```sh
git status --short
```

Commit changes:

```sh
git add .
git commit -m "Update blog"
```

Push to GitHub:

```sh
git push
```

This repository is configured to use a deploy key through the local SSH host alias:

```txt
github-vio-cgit-blog
```

The remote is:

```sh
git remote -v
```

Expected:

```txt
origin  github-vio-cgit-blog:RemardReymundo/vio-cgit-blog.git (fetch)
origin  github-vio-cgit-blog:RemardReymundo/vio-cgit-blog.git (push)
```

## Typical Update Flow

```sh
# edit or add Markdown files in src/content/posts/
npm run build
git status --short
git add .
git commit -m "Add new post"
git push
npm run deploy
```
