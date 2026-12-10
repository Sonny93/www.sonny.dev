# Deploy to GitHub Pages

The [deploy workflow](.github/workflows/deploy.yml) runs the checks, builds the
site and publishes it. A failing check stops the deployment.

## Publish a new version

From an up-to-date `main` with no uncommitted change:

```bash
pnpm release
```

It runs the checks, asks for the version, updates the changelog, tags, pushes
and creates a GitHub release. Publishing that release starts the deployment.
Without a `GITHUB_TOKEN` environment variable, it opens the release form in the
browser instead: publish it there.

## Deploy without a release

A push to `main` that changes a blog post deploys by itself. It publishes the
whole of `main`, including changes that are not released yet.

To deploy `main` at any other time:

```bash
gh workflow run deploy.yml
```

## Set up GitHub Pages

Needed once, in the repository settings under **Pages**:

1. **Build and deployment > Source**: select **GitHub Actions**.
2. **Custom domain**: enter `www.sonny.dev` and save.
3. At the DNS provider of `sonny.dev`, add a `CNAME` record from `www` to
   `<github-username>.github.io`. To make `sonny.dev` redirect to it, follow
   [GitHub's guide to custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
4. **Enforce HTTPS**: check it once GitHub has verified the domain, which can
   take up to an hour.
