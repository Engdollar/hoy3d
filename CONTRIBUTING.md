# Contributing to Hoy3D

Mahadsanid — thank you for helping improve Hoy3D. Contributions are welcome from developers, architects, designers, translators and testers.

## Find a contribution

Open the Issues tab in the published repository. Search for existing reports first; use `good first issue`, `help wanted`, `3d`, `accessibility`, `documentation` and `assets` labels if the maintainers have created them. Open a feature request for substantial design or architecture changes before implementing them. Do not open public issues for security vulnerabilities (see [SECURITY.md](SECURITY.md)).

## Set up your fork

1. Use GitHub's Fork button on the upstream repository. Replace placeholders in the following commands.
2. Clone your own fork and add the upstream remote.

```bash
git clone https://github.com/YOUR_USERNAME/hoy3d.git
cd hoy3d
git remote add upstream https://github.com/UPSTREAM_OWNER/hoy3d.git
npm install
npm run setup:3d
npm start
```

Run `npm run setup` when working on photo tours. Keep generated vendor files, personal data, local media, credentials and caches out of your commit. If you change dependencies, include the regenerated lockfile after a successful install.

## Branch and develop

```bash
git fetch upstream
git switch main
git merge --ff-only upstream/main
git switch -c feat/your-feature
```

- Keep changes scoped and readable. Follow the existing ES module structure; prefer accessible native controls and safe DOM text assignment over raw user HTML.
- Use descriptive commit messages, such as `fix: preserve selected floor during camera transition` or `docs: add Blender export guide`.
- Add regression tests for changes to inventory, GLB parsing or server logic. For visual changes, include actual before/after screenshots, browser and GPU details, viewport size, and test results. Never present reference images as screenshots.
- Maintain the 3D startup mode, optional photography, floor navigation, room switching, return controls, booking modal and graceful asset-failure behavior. Avoid adding paid or mandatory services without agreement.
- Run `npm test`, `npm run check` and applicable items in [TESTING.md](TESTING.md). For dependency or asset changes, run strict setup as well.

## Model, photography and translation contributions

Use original or redistribution-authorized assets. A model PR must include source/author, license, relevant attribution, approximate geometry/texture size, intended tower mapping, and actual test screenshots. Use self-contained GLB 2.0 with named floor nodes (`FLOOR_01`, etc.). Do not include unlicensed commercial buildings, extracted game assets, personal photos without permission or unrelated stock media. Discuss large binaries with maintainers; propose a documented opt-in downloader or Git LFS only when the license and hosting limits permit it. For photographs, document any differences from actual modeled properties. Translation contributions should preserve meaning, accessibility labels and placeholders; have a fluent speaker review them.

## Submit a pull request

```bash
git add <changed-files>
git commit -m "feat: describe your contribution"
git push -u origin feat/your-feature
```

Open your fork on GitHub, choose **Compare & pull request**, target the upstream `main` branch and fill in the PR template. Link related issues, describe the reason and tests, and include limitations. Respond to review comments; additional commits update the same PR. Maintainers should require a passing CI check and at least one review where feasible. Only maintainers merge and publish releases.

By submitting original code or documentation, you agree that it may be distributed under the repository's MIT license. Third-party assets remain under their stated license; do not submit material you are not allowed to distribute. Follow the [community rules](CODE_OF_CONDUCT.md).
