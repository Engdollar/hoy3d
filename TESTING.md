# Hoy3D 1.0.0-rc.1 — verification and release gates

## Automated checks performed on 2026-12-17

| Check | Result |
| --- | --- |
| Inventory uniqueness, counts and statuses | Passed |
| Tower and room media mapping | Passed |
| Valid GLB v2 header / embedded asset metadata | Passed |
| External image and buffer URL rejection | Passed |
| Invalid header and unsupported compression rejection | Passed |
| Static HTTP server routes, denied private paths, GET/HEAD/POST | Passed |
| Syntax of all JavaScript files | Passed |
| Dependency installation | Blocked by DNS/network (EAI_AGAIN) |
| Simulated missing-renderer UI in Chromium | Passed: fallback, floor navigation, room switch, return outside, filters, booking, contact clearing and 390/768px width checks |
| Real browser navigation to local HTTP server | Blocked by administrator policy |
| Actual WebGL, GLB model, HDR downloads and rendering | Not verified |
| GitHub Actions and deployment | Not run |
| Feima Design | Not run |

Node 22.16.0 / npm 10.9.2 used for local source tests. The six tests do not assert real rendering or photo accuracy. The separate Chromium UI check inlined HTML/CSS/JS, simulated a missing renderer, disabled network requests and mocked localStorage/randomUUID; no uncaught UI errors were observed. It is not an end-to-end test. No real architectural models are bundled. No production booking backend exists.

## Acceptance checklist before v1.0.0 stable

Run on at least one hardware-accelerated desktop and one real mobile device. Record OS, browser version, GPU, viewport size and test outcome; attach screenshots of the actual app in the PR. Check Chrome/Edge and another WebGL2 browser where possible.

- [ ] Fresh Windows setup via CMD, then strict media download; repeat setup to check valid cache.
- [ ] Fresh Linux/macOS npm setup. Generate and commit the lockfile after successful dependency install.
- [ ] Open homepage: default 3D collection shows all three towers, not a static photo. Orbit and zoom work.
- [ ] Select each tower from cards and via geometry; test lowest and highest floors.
- [ ] Verify floor selection, camera approach, correct inventory and automatic interior panorama loading.
- [ ] Search/filter all towers; choose a result while the renderer is loading and verify selected unit and camera.
- [ ] Switch room quickly; stale HDR responses must not replace the active room. Test drag, zoom, keyboard and reset.
- [ ] Return outside during/after transitions; switch photo/3D mode repeatedly and test reduced motion.
- [ ] Import a trusted self-contained GLB with named floor nodes. Check orbit, floor picking, cancel import and invalid/external GLB rejection.
- [ ] Submit dummy booking for available unit; verify summary, reference and localStorage metadata only. Verify reserved/sold controls disabled and clear action works.
- [ ] Test no network, missing photo/HDR, blocked WebGL and missing vendor module; UI should remain operable and indicate retry.
- [ ] Test 390px, 768px and wide desktop widths, touch targets, dialogs, keyboard navigation, fullscreen and view-only exit. Ensure controls do not overlap.
- [ ] Run CI on a fork and deploy a staging Pages site under a repository subpath. Verify relative URLs and all assets.
- [ ] Review asset sources and rights, public README claims, screenshots and security reporting settings.

## Promotion rule

Only after successful acceptance checks should a maintainer update version to 1.0.0 and tag the stable release. Record any remaining limitations explicitly. Do not market procedural geometry or independent panoramas as real mapped properties.
