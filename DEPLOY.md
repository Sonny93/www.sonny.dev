# Deploy to GitHub Pages

The [deploy workflow](.github/workflows/deploy.yml) runs the checks, builds the
site and publishes it. A failing check stops the deployment.

## Publish a new version

Describe what visitors will notice under `## [Unreleased]` in the
[changelog](CHANGELOG.md), ideally in the same commit as the change. The release
fails when that section is empty.

Once it is on `main`, start the [release workflow](.github/workflows/release.yml)
with `patch`, `minor` or `major`:

```bash
gh workflow run release.yml -f increment=<increment>
```

It runs the checks, dates the changelog section, tags, creates a GitHub release
with that section as its notes, then starts the deployment.

## Deploy without a release

A push to `main` that changes a blog post deploys by itself. It publishes the
whole of `main`, including changes that are not released yet.

To deploy `main` at any other time:

```bash
gh workflow run deploy.yml
```

## Set up releases

Needed once, in the repository settings:

1. **Environments**: create `release`, restricted to the `main` branch.
2. Generate a key with `ssh-keygen -t ed25519 -N "" -f release_deploy_key`.
3. **Deploy keys**: add `release_deploy_key.pub` with write access.
4. In the `release` environment, add the secret `RELEASE_DEPLOY_KEY` with the
   content of `release_deploy_key`, then delete both files.
5. **Rules > Rulesets**: restrict the creation, update and deletion of all tags,
   with deploy keys as the only bypass.

## Set up GitHub Pages

Needed once, in the repository settings under **Pages**:

1. **Build and deployment > Source**: select **GitHub Actions**.
2. **Custom domain**: enter `www.sonny.dev` and save.
3. At the DNS provider of `sonny.dev`, add a `CNAME` record from `www` to
   `<github-username>.github.io`. To make `sonny.dev` redirect to it, follow
   [GitHub's guide to custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
4. **Enforce HTTPS**: check it once GitHub has verified the domain, which can
   take up to an hour.
