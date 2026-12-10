# Portfolio

My portfolio and blog, in English and French, built with Astro and UnoCSS:
[www.sonny.dev](https://www.sonny.dev).

## Run locally

You need Node, in the version pinned in [`.mise.toml`](.mise.toml), and pnpm.

```bash
pnpm install
pnpm dev
```

The site is then on <http://localhost:3333>.

## Verify

```bash
pnpm check
```

The other commands are the scripts of [`package.json`](package.json).

## Update project thumbnails

Each project of [`src/data/projects.ts`](src/data/projects.ts) shows an image
from `public/projects/`. To take the screenshots again after a project's site
changed, install the browser once (it installs system packages, so it may ask
for your password):

```bash
pnpm screenshots:install-browser
```

Then:

```bash
pnpm screenshots:generate
```

This overwrites the screenshot of every project that has a `url` or a
`documentationUrl`: commit only the ones you meant to change. A project with
`hasCustomThumbnail` keeps its hand-made image, and a project with no image
shows a placeholder.

## Generate social images for blog posts

After adding a post, or changing its title, tags or publication date, generate
its Open Graph image and commit the result in `public/og/posts/`:

```bash
pnpm og:generate
```

It needs the same browser as the screenshots. A post without its own image is
shared with the default one.

## More

- [Deploy](DEPLOY.md)
- [Changelog](CHANGELOG.md)
- [Issues](https://github.com/Sonny93/www.sonny.dev/issues)
