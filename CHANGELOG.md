# Changelog

## 1.0.0-rc.1 — 2026-12-17

First Hoy3D release candidate, based on ÉLAN V5.1.

### Added
- Somali branding, Iftiin/Hilaac/Hodan tower names, original logo and README banner.
- Complete GitHub README, contribution guide, community and security policies, issue and pull request templates, CI matrix and acceptance checklist.
- Geometry-only setup and configurable local server port.
- GLB v2 validation and tests for malformed or external resources; local HTTP access tests.

### Fixed
- Await exterior initialization before beginning an entry transition.
- Ignore stale model imports and restore the exterior if import is cancelled.
- Validate cached asset signatures rather than treating every sufficiently large file as valid.
- Clear demo contact form fields after successful local submission.

### Retained
- Interactive Three.js concept towers as the default, optional real exterior photos, named floor picking, 360° reference interiors, finder and booking modal.

### Release gates
- Test dependency and asset installation, real WebGL, mobile input, valid GLB rendering, real HDR tours and deployed GitHub Pages. No production booking backend or property-specific architectural assets are bundled.
