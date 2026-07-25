# Gustavo Miranda — Portfolio

Bilingual portfolio for a backend and platform engineer working across products, APIs, developer tools, and infrastructure. The production site is [gustavomiranda.dev](https://gustavomiranda.dev).

## Routes

- `/` — English portfolio
- `/pt-br` — Brazilian Portuguese portfolio

Both routes use the same page composition and typed content contract. Canonical URLs, language alternates, Open Graph metadata, structured data, the sitemap, and blog links are localized.

## Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4 with a custom editorial design system
- `next-themes` for light, dark, and system themes
- Vitest for content-contract tests
- Playwright for browser and responsive behavior

Node.js 22.12 or newer is required.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

`npm run check` runs linting, type-checking, unit tests, the production build, and the browser suite in sequence.

## Updating content

Portfolio copy and project records live in `src/content/portfolio.ts`, with their shared TypeScript contract in `src/content/types.ts`.

When adding a project:

1. Add the same stable project ID to both locales.
2. Use only claims supported by the repository or product.
3. Provide at least three system-trace steps and three technologies.
4. Use absolute GitHub and product URLs.
5. Run the full verification suite.

The writing section intentionally links to the in-development Astro blog. It does not fetch or duplicate post metadata yet.

## Deployment

The canonical deployment target is `gustavomiranda.dev`. `www.gustavomiranda.dev` redirects to the apex domain, while the blog and product subdomains remain independent.

After deployment, verify:

```bash
curl -I https://gustavomiranda.dev/
curl -I https://gustavomiranda.dev/pt-br
curl https://gustavomiranda.dev/robots.txt
curl https://gustavomiranda.dev/sitemap.xml
```

Production responses must not include `X-Robots-Tag: noindex`.

## License

[MIT](LICENSE.md)
