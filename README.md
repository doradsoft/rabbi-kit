# Rabbi Kit

Shared Hebrew React components and catalog validation for independent rabbi websites. The [React entry point](packages/react/src/index.ts) exports the RTL site shell, cover, library, source links, video dialog and [core utilities](packages/core/src/index.ts) in one package, `@rabbi-kit/react`.

## Development

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm storybook
```

[Storybook](http://localhost:6006/) uses a small sample catalog. Each consumer owns its own Next.js project, catalog, artwork, theme, navigation and page composition. The kit can be built and tested without any site checkout.

## Package releases

Bump the version in [the React manifest](packages/react/package.json) in a reviewed change. From the clean, verified merge on `main`, run `pnpm pack:kit` and publish the matching tarball as a stable GitHub release. For example, for version 0.1.1 run

```sh
gh release create v0.1.1 dist/rabbi-kit-react-0.1.1.tgz --target "$(git rev-parse HEAD)" --generate-notes
```

Consumers pin the release URL in `package.json` and commit the pnpm lockfile. In Next.js, include `@rabbi-kit/react` in `transpilePackages` and import `@rabbi-kit/react/styles.css` before the local theme. The tarball contains the reachable TypeScript and CSS sources, including core. It requires no repository checkout or registry credentials.

[Propose site upgrades](.github/workflows/notify-sites.yml) runs when a stable release is published. It can also be run on `main` to retry the latest release. The private GitHub App requires write access to contents and pull requests on the two selected site repositories. Configure its client ID as the Actions variable `RABBI_KIT_APP_CLIENT_ID` and its private key as the Actions secret `RABBI_KIT_APP_PRIVATE_KEY` in this repository. The workflow skips proposals until configured.

Enable squash merging and auto-merge in each site repository. On `main`, require the `verify` check from GitHub Actions. The updater checks that this rule is active and that the app's PR changes only `package.json` and `pnpm-lock.yaml` before requesting auto-merge for the proposed commit. GitHub waits for the site's type checks, build and static export checks to pass. Re-running the workflow can resume an open update.

## Optional directory and preview

Build [barhaim.harav.fans](https://github.com/doradsoft/barhaim.harav.fans) and [lior.harav.fans](https://github.com/doradsoft/lior.harav.fans) separately with `pnpm install --frozen-lockfile` and `pnpm build` in each checkout. Keep them next to this checkout or set `SITES_ROOT` to their parent directory. Then run

```sh
pnpm assemble
python -m http.server 3248 --bind 127.0.0.1 --directory apps/site/out
```

[The directory](http://127.0.0.1:3248/) combines the rendered covers and links to the two local sites. Assembly reads only the generated exports, checks links and assets, and writes separate static roots under `apps/site/dist/` using the [host manifest](infra/nginx/tenants.json). The build-only cover route is excluded from the assembled site roots. Each site deploys its own verified export from `main` using the [nginx runbook](infra/nginx/setup-harav-fans.md#4-continuous-deployment). Directory assembly does not publish anything.
