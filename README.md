# dojut.github.io 🌐

Systems security & Linux-kernel vulnerability research — vulnerability analysis, root
cause, and writeups. Built with Jekyll.

## Run locally

```bash
bundle install
bundle exec jekyll serve --livereload   # http://127.0.0.1:4000
```

Pages and posts hot-reload. Changes to `_config.yml` need a server restart.

## Add a writeup

Create `_posts/YYYY-MM-DD-slug.md`:

```yaml
---
title: "Short, concrete title"
date: 2027-01-15
categories: [net]        # first category shows as the tag
description: "One-line summary for previews and meta tags."
---
```

Then write the body. The post **`anatomy-of-a-kernel-writeup`** is the template — keep
its sections, replace the words. Posts use the `post` layout automatically.

## Integrity

- Publish only your own verified, disclosed work — no placeholder or borrowed CVEs.
- Reproducers/exploits go up only after a fix is public.
- The About lists (Reports / Awards / Talks) start empty; fill one real row at a time.

## Structure

```
_config.yml              title, tagline, handles, permalinks
_layouts/default.html    header, nav, theme toggle, footer
_layouts/home.html       intro + writing list
_layouts/post.html       a writeup
_layouts/page.html       plain pages (About)
_includes/               inline GitHub, X, RSS, arrow, and theme icons
_posts/                  writeups
about.markdown           About page
assets/css/style.css     the design (light + dark)
assets/js/theme.js       theme toggle, TOC, reading progress, code copy
assets/favicon.svg
```

The design loads Manrope, Newsreader, and JetBrains Mono from Google Fonts. Light is
default; dark follows the OS, and the toggle in the nav overrides it (saved in
`localStorage`). Accent color is one variable (`--accent`) in `style.css`.
