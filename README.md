<div align="center">

<img src="docs/media/banner.svg" alt="Hoy3D — interactive architecture, photographic tours and property booking demo" width="100%" />

# Hoy3D — Hoygaaga, Dunida 3D

**Explore architecture. Discover your next home.**

An open-source, full-screen interactive real estate theme with selectable 3D towers, panoramic photographic interiors and a property booking demonstration.

[![Release candidate](https://img.shields.io/github/v/release/Engdollar/hoy3d?include_prereleases&style=for-the-badge&color=CAAB72)](https://github.com/Engdollar/hoy3d/releases)
[![Source checks](https://github.com/Engdollar/hoy3d/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Engdollar/hoy3d/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/Engdollar/hoy3d/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/Engdollar/hoy3d/actions/workflows/pages.yml)
[![License](https://img.shields.io/badge/license-MIT-2F6A53?style=for-the-badge)](LICENSE)
![Three.js](https://img.shields.io/badge/Three.js-r180-171717?style=for-the-badge&logo=threedotjs)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-43853D?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
[![Contributions](https://img.shields.io/badge/contributions-welcome-2F6A53?style=for-the-badge)](CONTRIBUTING.md)

[![Stars](https://img.shields.io/github/stars/Engdollar/hoy3d?style=flat-square)](https://github.com/Engdollar/hoy3d/stargazers)
[![Forks](https://img.shields.io/github/forks/Engdollar/hoy3d?style=flat-square)](https://github.com/Engdollar/hoy3d/forks)
[![Issues](https://img.shields.io/github/issues/Engdollar/hoy3d?style=flat-square)](https://github.com/Engdollar/hoy3d/issues)
[![Pull requests](https://img.shields.io/github/issues-pr/Engdollar/hoy3d?style=flat-square)](https://github.com/Engdollar/hoy3d/pulls)

**[🌐 Explore the live demo](https://engdollar.github.io/hoy3d/) · [📦 Download the release](https://github.com/Engdollar/hoy3d/releases/tag/v1.0.0-rc.1) · [🤝 Contribute](CONTRIBUTING.md)**

[Getting started](#-getting-started) · [Features](#-features) · [Architecture](#-architecture) · [Publish](#-publish-on-github-pages) · [Roadmap](#-roadmap)

[Report a bug](https://github.com/Engdollar/hoy3d/issues/new/choose) · [Browse issues](https://github.com/Engdollar/hoy3d/issues) · [Fork the project](https://github.com/Engdollar/hoy3d/fork)

</div>

> [!IMPORTANT]
> **Release candidate:** [v1.0.0-rc.1](https://github.com/Engdollar/hoy3d/releases/tag/v1.0.0-rc.1) is publicly available. On December 17, 2026, [CI](https://github.com/Engdollar/hoy3d/actions/runs/50025617215) passed on all four Windows/Ubuntu and Node 22/24 combinations, and the [Pages deployment](https://github.com/Engdollar/hoy3d/actions/runs/50027035595) completed, including dependency installation and strict media download checks. Actual GPU rendering, camera behavior and mobile browser acceptance still need verification before a stable tag. See [TESTING.md](TESTING.md). The banner is original brand artwork, not an application screenshot.

## 🌍 About the project

**Hoy** is Somali for home or shelter. Hoy3D combines a Somali identity with an international architectural experience. The demonstration is inspired by Dubai residential developments, using fictional properties and independent reference photography. It is intended for real estate developers, architects, software engineers and open-source contributors who want to build interactive property experiences on the web.

<table>
<tr><td align="center" width="33%"><h2>03</h2>Concept towers</td><td align="center" width="33%"><h2>104</h2>Selectable floors</td><td align="center" width="33%"><h2>312</h2>Demo residences</td></tr>
</table>

| Tower | Levels | Residences | Name inspiration |
| --- | ---: | ---: | --- |
| Iftiin Tower (A) | 36 | 108 | Light |
| Hilaac Tower (B) | 40 | 120 | Lightning |
| Hodan Tower (C) | 28 | 84 | Prosperity |

## 🎬 Experience Hoy3D

Open the [live demonstration](https://engdollar.github.io/hoy3d/) — no local installation required for visitors. A WebGL2-capable browser is recommended.

| 01 · Explore | 02 · Select | 03 · Enter | 04 · Book |
| --- | --- | --- | --- |
| Orbit the three concept towers | Pick a tower, floor and residence | Explore reference panoramic interiors | Submit a local demo application |

Want to help make the experience more realistic? See [issue #1: photorealistic architectural models](https://github.com/Engdollar/hoy3d/issues/1).

Actual application screenshots and a demonstration recording will be added after visual acceptance testing; reference imagery is not presented as a screenshot.

## ✨ Features

| Experience | Included in this release |
| --- | --- |
| 🏙️ Interactive development | Full-screen Three.js concept towers; orbit, zoom and floor selection |
| 🎥 Camera transitions | Animated approach to a selected floor, then a photographic interior transition |
| 📷 Photography | Real architectural reference photographs as an optional exterior mode |
| 🧭 Interior tours | 360° HDR panorama viewing, room switching, drag/zoom and reset |
| 🏡 Residence finder | Filters for tower, bedrooms, budget and availability |
| 📋 Booking | Modal form, selected residence details, validation and local reference number |
| 📦 Model lab | Import self-contained GLB v2 geometry; named-floor picking |
| 📱 Interface | Responsive overlays, view-only mode, fullscreen and reduced-motion behavior |
| 🛠️ Developer experience | Modular ES modules, local server, tests, GitHub Actions, Feima design brief |

**What this is not:** Built-in architecture is original procedural geometry, not an accurate scan of real towers. Photos and panoramas show separate reference locations, not actual units. A panorama allows viewing from a fixed point, not walking freely through real rooms. The camera approach does not provide a continuous geometrically accurate exterior-to-interior fly-through. No payment, inventory locking, real reservation or backend is implemented.

## 🚀 Getting started

### Prerequisites

- Node.js **22 LTS or newer** recommended; Node 20 is the minimum supported by the package. npm and Git.
- Chrome, Edge or another WebGL2-capable browser with hardware acceleration enabled.
- Internet access for npm and media downloads; enough disk space for the HDR photos. No paid API key or database required.

### Windows — recommended

Download and extract the [release ZIP](https://github.com/Engdollar/hoy3d/releases/tag/v1.0.0-rc.1), or clone the public repository:

```bash
git clone https://github.com/Engdollar/hoy3d.git
cd hoy3d
```

Open PowerShell or Command Prompt in the folder that contains `package.json`.

```powershell
.\setup.cmd
.\start.cmd
```

Open **http://127.0.0.1:8000**. The scripts are CMD files, so no PowerShell execution-policy change is necessary. Stop with `Ctrl+C`.

### Linux / macOS / manual setup

```bash
npm ci
npm run setup
npm start
```

`setup` copies the pinned Three.js runtime into `vendor/three/`, downloads reference JPEGs and HDR panoramas, and checks their signatures. Files with invalid signatures are downloaded again. Asset failures are reported, but the interactive geometry can still run. For a strict media check:

```bash
npm run setup -- --strict
```

### Geometry-only setup

To work on the tower scene without downloading HDR or JPEG assets:

```bash
npm ci
npm run setup:3d
npm start
```

The built-in 3D scene does not require those media files; the photo mode may be unavailable or use external photo URLs. This option still needs the npm dependency installed. Once the dependencies and desired media are downloaded, local assets can be used without internet connectivity.

## 🎮 User guide

| Action | Desktop / mobile interaction |
| --- | --- |
| Explore buildings | Drag the 3D scene to orbit; mouse wheel / pinch to zoom |
| Choose a tower | Select its card in the bottom strip |
| Choose a floor | Click geometry or use the level selector / floor dropdown |
| Choose a residence | Select the unit dropdown or open **Find a residence** |
| Enter residence | Camera approaches the selected floor; the reference tour opens |
| Inspect interiors | Switch Living, Kitchen, Bedroom or Terrace; drag to rotate the panorama |
| Panorama controls | Arrow keys when canvas is focused; wheel zoom; Reset view |
| Return to tower | **Return outside** restores the interactive tower selection |
| Switch exterior mode | **Photo mode** / **Interactive 3D** |
| Booking | Open **Book residence**, complete sample fields and submit |
| Clean presentation | **View only** hides overlays; fullscreen button expands viewport |

Reserved/sold demo units cannot be booked via the residence form. A general private appointment remains available. Bookings are stored in local browser storage as a reference, unit ID, application type, date and creation time. Contact fields are not persisted or sent to a server. Use dummy contact data; the browser may independently offer autofill. The About dialog lets you clear Hoy3D demo records.

## 🏗️ Architecture

```mermaid
flowchart TD
    A[Full-screen property experience] --> B[Interactive 3D collection]
    A --> C[Reference exterior photography]
    A --> D[Residence finder]
    B --> E[Tower and floor selection]
    C --> E
    D --> E
    E --> F[Camera approach / transition]
    F --> G[Reference panorama or still photo]
    G --> H[Room selection]
    G --> I[Booking modal]
    I --> J[Local demo reference]
    G --> K[Return outside]
    K --> B
    L[User-supplied GLB] --> M[Model orbit and named floor picking]
    M --> E
```

### Technology stack

| Component | Technology |
| --- | --- |
| Interface | HTML5, responsive CSS, vanilla JavaScript |
| Rendering | Three.js r180, WebGL2, OrbitControls |
| Panoramas | RGBELoader, equirectangular HDR photographs |
| Import | GLTFLoader, local self-contained GLB v2 |
| Demo data | ES module inventory, deterministic generation |
| Local server | Node.js HTTP with public-path allowlist |
| Tests | Node.js built-in test runner |
| Deployment | GitHub Actions / GitHub Pages |
| Optional design workflow | Feima Design / Open Design Agent Kit |

### Repository layout

```text
hoy3d/
├── .github/
│   ├── ISSUE_TEMPLATE/        Bug and feature forms
│   ├── workflows/            CI and Pages deployment
│   └── pull_request_template.md
├── assets/logo.svg           Original brand mark
├── docs/media/banner.svg     Original README brand artwork
├── scripts/
│   ├── setup.mjs             Runtime and reference media setup
│   ├── serve.mjs             Loopback-only development server
│   ├── check.mjs             JavaScript syntax validation
│   └── *.test.mjs            Automated tests
├── src/
│   ├── app.js                UI state, navigation and booking
│   ├── architecture.js       Concept tower geometry
│   ├── data.js               Towers, inventory, rooms and media IDs
│   ├── glb.js                Local GLB validation
│   └── viewer.js             Three.js scene and camera controls
├── index.html
├── style.css
├── package.json
├── package-lock.json         Locked dependency versions
├── setup.cmd / start.cmd
├── ASSETS.md                 Sources and media licensing
├── CONTRIBUTING.md           Contributor onboarding
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── TESTING.md
├── FEIMA-PROMPT.md
├── CHANGELOG.md
└── LICENSE
```

Generated `node_modules/`, `vendor/`, and downloaded media are ignored by Git. Do not commit downloaded assets as an independent stock media collection. Package dependencies are pinned in `package.json` and the committed `package-lock.json`. Use `npm ci` for reproducible installation; regenerate and review the lockfile when intentionally updating dependencies.

## 🧱 Customize and import real architecture

1. Edit `src/data.js` to change names, prices, residence types, availability and media references. Keep IDs consistent with `src/architecture.js` and the model form in `index.html`.
2. Adjust `style.css` design tokens for colors, typography, spacing and layout.
3. Export your **authorized** building as a single `.glb` file (glTF 2.0, embedded resources, up to 150 MB). Do not enable Draco, Meshopt or KTX2 compression in this version.
4. In Blender or your modeling application, group meshes by level and name the groups `FLOOR_01`, `FLOOR_02`, etc. Keep objects correctly nested below their group. Apply transforms, optimize mesh counts and texture sizes before export.
5. Select **Import GLB**, choose the matching demonstration tower, and open the file. The model is read locally in the browser. Named floors map to demo inventory, then open reference photo tours; actual room geometry is not inferred.
6. For property-specific photography, supply rights-cleared exterior images and matched equirectangular HDR panoramas. Update `ASSETS.md` with attribution, license and source. A genuine continuous tower-to-room tour requires spatially registered exterior/interior models and calibrated camera routes; that is a future contribution.

> [!TIP]
> The optional Feima workflow can refine the interface in a separate branch. Install it for your coding agent with `npx @feimacode/open-design-agent-kit init --tools codex` and ask Codex to follow [FEIMA-PROMPT.md](FEIMA-PROMPT.md). It is not a runtime dependency and has not been executed as part of this release.

## ✅ Testing

```bash
npm ci
npm test
npm run check
npm run setup -- --strict
npm start
```

`npm test` and `npm run check` can run without the renderer installed. Setup requires the dependency and, for strict media setup, network access. [Source checks](https://github.com/Engdollar/hoy3d/actions/workflows/ci.yml) runs on Node 22 and 24, Windows and Ubuntu. The [Pages workflow](https://github.com/Engdollar/hoy3d/actions/workflows/pages.yml) also installs dependencies and validates media downloads. Complete the browser acceptance matrix in [TESTING.md](TESTING.md) before tagging a stable release. Automated checks do not prove visual quality or WebGL compatibility.

## 🚢 Publish on GitHub Pages

### Deploy your own fork

The official repository is [Engdollar/hoy3d](https://github.com/Engdollar/hoy3d) and its Pages deployment is [engdollar.github.io/hoy3d](https://engdollar.github.io/hoy3d/).

To publish a customized version:

1. [Fork Hoy3D](https://github.com/Engdollar/hoy3d/fork).
2. Clone your own fork (replace `YOUR_USERNAME` with your GitHub username).
3. Make changes on a branch, test them and merge into your fork's `main` branch.

```bash
git clone https://github.com/YOUR_USERNAME/hoy3d.git
cd hoy3d
git remote add upstream https://github.com/Engdollar/hoy3d.git
npm ci
npm run setup:3d
npm start
```

### Enable GitHub Pages

- In your fork: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
- In **Actions**, select **Publish GitHub Pages**, then **Run workflow** on `main`. Enable workflows in the fork if GitHub prompts you.
- The workflow installs Three.js, runs tests, validates downloads and uploads only the public static site. Deployment fails intentionally if required media are unavailable. Review the deployment URL reported by GitHub.
- A standard fork Pages URL is `https://YOUR_USERNAME.github.io/hoy3d/`. Relative asset paths support project subdirectories. Review all photo rights before publishing.

The official deployment currently uses a manual workflow trigger. Automatic deployment on pushes is a possible future improvement.

### Prepare the stable tag

Run the acceptance checklist on real hardware, verify `npm ci` against the committed lockfile, fix any failures and update `TESTING.md`. Then set the package and documentation version to `1.0.0` and update the changelog. After those changes are committed and reviewed:

```bash
git tag -a v1.0.0 -m "Hoy3D 1.0.0 stable"
git push origin v1.0.0
```

In **Releases → Draft a new release**, select the tag, describe the changes and publish. The [first public release](https://github.com/Engdollar/hoy3d/releases/tag/v1.0.0-rc.1) is already marked as a pre-release. Keep it that way until the remaining acceptance checks pass.

### Recommended repository settings

Enable Issues and optionally Discussions. In Settings → Rules / Branch protection, protect `main` where available, require a pull request and the passing **Source checks** workflow, and enable private vulnerability reporting. Add labels such as `good first issue`, `help wanted`, `3d`, `assets`, and `documentation`. Capture actual screenshots or GIFs after visual testing and place them in `docs/media/` with descriptive alt text; use only assets you have the right to publish.

## 🤝 Contributing

**Mahadsanid!** All skill levels are welcome. You can contribute code, 3D models, licensed photography, UI improvements, accessibility, translation, testing and documentation.

| Start here | How to help |
| --- | --- |
| [Photorealistic tower models · #1](https://github.com/Engdollar/hoy3d/issues/1) | Architects and 3D artists: contribute licensed, optimized GLB models with named floors. |
| [Browse open issues](https://github.com/Engdollar/hoy3d/issues) | Find a task, ask questions and coordinate before starting. |
| [Propose a feature or report a bug](https://github.com/Engdollar/hoy3d/issues/new/choose) | Use the repository's issue forms. |
| [Fork Hoy3D](https://github.com/Engdollar/hoy3d/fork) | Make a copy and submit your changes through a pull request. |
| [Contribution guide](CONTRIBUTING.md) | Read setup, coding, testing and asset licensing requirements. |

```mermaid
flowchart LR
    A[Fork repository] --> B[Create branch]
    B --> C[Make focused changes]
    C --> D[Run tests and checks]
    D --> E[Open pull request]
    E --> F[Review and merge]
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the complete workflow, [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community expectations, and [SECURITY.md](SECURITY.md) for private vulnerability reporting. The repository includes bug and feature issue forms and a pull request checklist. Model and media contributions must include provenance and redistribution permission.

## 🗺️ Roadmap

| Status | Scope |
| --- | --- |
| Implemented | Concept towers, selectable floors, real-photo mode, reference panoramas, demo bookings |
| Implemented | Local GLB import, asset checks, release docs, contribution process |
| Verified in CI | Dependency installation, strict media download checks, source checks and Pages deployment |
| Verify before stable | Real GPU/browser tests, camera navigation, mobile interaction, panoramic rendering and GLB acceptance |
| Planned | Property-specific licensed models and panoramas, exact camera paths, optimized geometry |
| Planned | Backend inventory and booking, transactional availability, authentication and admin |
| Planned | Somali interface translation, better keyboard/touch tours, optional WebXR |

## 🧯 Troubleshooting

| Problem | Solution |
| --- | --- |
| 3D not available | Run `npm install` and `npm run setup:3d`; check `vendor/three/build/three.module.js`; enable browser hardware acceleration and reload. Check the browser console. |
| Missing panorama | Run `npm run setup -- --strict`; check HDR filenames under `assets/panoramas/`, network and server responses. Still photos are the fallback. |
| Port 8000 already in use | Stop the old server, or in PowerShell run `$env:PORT='8001'; npm start` and visit port 8001. |
| PowerShell unsigned script | Use the provided `.cmd` files; no need to change execution policy. |
| GLB import fails | Use GLB v2, embedded resources, uncompressed, less than 150 MB; review console logs. |
| Floor clicks do not work | Check `FLOOR_01`-style node names and matching tower/floor counts. Dragging rotates rather than selecting. |
| GitHub Pages deployment fails | Review the Actions log; check permissions and media URLs. Retry after resolving the dependency or download error. |
| Old ÉLAN interface appears | Stop the previous server, run the new project from its own folder, and hard-refresh with Ctrl+F5. |

## 🔐 License, attribution and privacy

Original source code and original brand graphics are under the [MIT License](LICENSE). Three.js is separately MIT licensed. Reference images are sourced from Pexels and HDR assets from Poly Haven; their licenses and terms are separate. See [ASSETS.md](ASSETS.md). No real property affiliation or availability is implied. Do not use the demo for live bookings or payments without a proper server-side system, privacy notice and permission to use the property assets.

<div align="center">

**Hoy3D · Hoygaaga, Dunida 3D**

If Hoy3D helps you, [star the project](https://github.com/Engdollar/hoy3d), [share feedback](https://github.com/Engdollar/hoy3d/issues) or [contribute a pull request](https://github.com/Engdollar/hoy3d/pulls).

*Designed for an open community of developers, architects and creators.*

</div>
