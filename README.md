# Portfolio — itlilly

Personal portfolio and blog. Built with **Next.js 16** (App Router) + **Tailwind v4** + **MDX**.

## Content

All content is files in `content/`:

```
content/
├── work/
│   └── vish.mdx             # One .mdx per work term
├── projects/
│   ├── ai-try-on.mdx
│   └── this-site.mdx
└── posts/
    └── hello-world.mdx
```

### Adding a new work entry

Create `content/work/<slug>.mdx` with frontmatter:

```yaml
---
slug: acme
company: Acme Corp
role: Software Engineer
period: May 2026 – Aug 2026
location: Toronto
summary: One-line pitch for this role.
stack: [TypeScript, Go, Postgres]
highlights:
  - First impressive thing you shipped
  - Second impressive thing
order: 2   # lower = shown first in the sidebar
---
```

Body can use `<PrCard number={...} title="..." url="..." merged="...">...</PrCard>`
for shipped PRs, `<Callout>...</Callout>` for emphasized notes, and regular
Markdown for everything else.

### Adding a new project

Create `content/projects/<slug>.mdx` — same pattern, with `tags`, `repo`, `demo`,
`year`, and `featured` frontmatter fields.

### Adding a blog post

Create `content/posts/<slug>.mdx` with `title`, `date` (ISO), `summary`, and
optional `tags`, `draft`.

## Scripts

```bash
npm run dev      # Dev server on http://localhost:3000
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```

## Replace before shipping

- `public/resume.pdf` — placeholder; drop your real resume here.
- `lib/site.ts` — verify email, LinkedIn URL, "now" line, and site URL are current.

## Deploy

Push to GitHub, connect the repo to Vercel, and point your domain at it.
