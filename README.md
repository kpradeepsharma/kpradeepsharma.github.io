# Pradeep Sharma — Personal Website

Personal portfolio and résumé site for **Pradeep Sharma**, Sr WebApps Engineer specializing in Microsoft Azure & AI.

🔗 **Live:** https://kpradeepsharma.github.io/

## Overview

A fast, responsive, single-page portfolio built with vanilla HTML, CSS, and JavaScript.
All content is data-driven — update [`userConfig.json`](userConfig.json) and the page
re-renders automatically, with no build step required.

### Features

- Dark indigo theme with violet/pink gradients and a teal accent
- "Hello, this is…" hero with a syntax-highlighted code card
- Fully responsive (desktop, tablet, mobile) with an accessible mobile nav
- Scroll-reveal animations, scroll progress bar, and active-section highlighting
- Experience shown as a vertical timeline
- Dedicated Blogs section (data-driven, supports "Coming soon" placeholders)
- Certificate gallery with click-to-zoom lightbox
- Back-to-top button
- SEO + Open Graph / Twitter Card meta tags
- Respects `prefers-reduced-motion`

## Project structure

```
index.html        Home page markup and sections
site.css          Theme, layout, and component styles (home + blog)
site.js           Home page rendering + UI interactions
userConfig.json   All editable home-page content
blog.html         Blog listing page
blog-post.html    Individual blog post renderer (Markdown)
blog.js           Blog listing + post logic
blog/
  posts.json      Index of all blog posts (metadata)
  posts/*.md      One Markdown file per post (the article body)
images/           Profile photo, company logos, badges, certificates
```

## Editing content

Open [`userConfig.json`](userConfig.json) and edit the relevant section:

| Section               | Key                 |
| --------------------- | ------------------- |
| Name / role / tagline | `profile`           |
| Social links          | `social`            |
| Hero code card        | `heroCode`          |
| Hero stats            | `highlights`        |
| Summary text          | `summary`           |
| Focus tags / hashtags | `focusTags`         |
| Skills                | `skillsConfig`      |
| Experience            | `experienceConfig`  |
| Education             | `educationConfig`   |
| Blogs                 | `blogConfig`        |
| Achievements          | `badgeConfig`       |
| Certificates          | `certificateConfig` |

To add an image, drop it in the matching `images/` subfolder and reference its path.

### Adding a blog post

Blog posts live on the site itself (no third-party service needed). Each post is a
Markdown file, and visitors can only **read** them — the only way to publish or change
a post is to commit to this repo, which requires your GitHub account.

**To publish a new post:**

1. **Write the article** as a Markdown file in `blog/posts/`, named with its slug:
   `blog/posts/my-new-post.md`. Use normal Markdown (headings, lists, code blocks,
   tables, blockquotes, links, images). Don't repeat the title inside the file — it's
   shown automatically from the metadata below.

2. **Register it** by adding an entry to the top of the `posts` array in
   [`blog/posts.json`](blog/posts.json):

   ```json
   {
     "slug": "my-new-post",
     "title": "My New Post",
     "excerpt": "A one or two sentence summary shown on cards.",
     "date": "2026-06-15",
     "readTime": "5 min read",
     "tag": "Azure",
     "author": "Pradeep Sharma"
   }
   ```

   `slug` must match the Markdown filename (without `.md`) and use only letters,
   numbers, and hyphens. Posts are sorted newest-first automatically by `date`.

3. **Commit & push.** The post appears on [`blog.html`](blog.html) and is readable at
   `blog-post.html?post=my-new-post`.

**Showing a post on the home page too (optional):** add an entry to `blogConfig` in
[`userConfig.json`](userConfig.json) pointing at the post:

```json
{
  "title": "My New Post",
  "excerpt": "A one or two sentence summary.",
  "date": "Jun 15, 2026",
  "readTime": "5 min read",
  "tag": "Azure",
  "url": "blog-post.html?post=my-new-post"
}
```

An external `url` (starting with `http`) opens in a new tab; a `url` of `"#"` shows a
"Coming soon" card.

> **Note:** Markdown is rendered with [marked](https://marked.js.org/) and sanitized
> with [DOMPurify](https://github.com/cure53/DOMPurify) before display.

## Running locally

Any static server works. For example:

```bash
python -m http.server 5500
# then open http://localhost:5500/
```

## Deployment

The site is hosted on **GitHub Pages**. Pushing to the default branch publishes the site.

---

© Pradeep Sharma. All rights reserved.