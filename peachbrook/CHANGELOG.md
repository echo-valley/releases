# Peachbrook Changelog

<!-- peachbrook-changelog-top -->

## v1.0.0 (2026-12-29)

- **Archive Release**: [`peachbrook-v1.0.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v1.0.0)
- fix(m19): resolve R2 hotfix items (3 P1 + 6 P2 + 4 P3) and expand regressions (`1c73c1a`)
- feat(m19): ship v1.0.0 UI 2.0 Song-Dynasty scroll HUD, angling/kitchen/night-fair & 20-suite gates (`d0772e9`)
- fix(release): stop publishing duplicate peachbrook-latest release and switch updater to raw latest.json (#2) (`329a257`)

## v0.9.2 (2026-12-15)

- **Archive Release**: [`peachbrook-v0.9.2`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.9.2)
- fix(ci): direct publish single-macOS release without Actions Artifacts quota (`3a6a5e7`)
- feat(m18): v0.9.2 Mac Retina 4K crispness upgrade with @2x/@3x Metal MSAA_4X & 19-suite gate (`97c211a`)

## v0.9.1 (2026-12-14)

- **Archive Release**: [`peachbrook-v0.9.1`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.9.1)
- feat(release): v0.9.1 non-destructive macOS repackage, self-updater & switchable CI (`492d779`)

## v0.9.0 (2026-12-14)

- **Archive Release**: [`peachbrook-v0.9.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.9.0)
- fix(v0.9.0): resolve Round-1 QA-V090-01~05 hotfix & adversarial regressions (`686ce5d`)
- feat(m17/v0.9.0): add Misty Tea Mountain, Offline Spirit Journal, 4 seasonal outfits & mobile cozy haptics (`a2e42e6`)

## v0.8.0 (2026-12-14)

- **Archive Release**: [`peachbrook-v0.8.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.8.0)
- feat(m16): v0.8.0 Xuan-paper watercolor texture, water glints/reflections, skylight shadows, 3-layer glow & Song-style stationery HUD (`895755b`)

## v0.7.2 (2026-12-14)

- **Archive Release**: [`peachbrook-v0.7.2`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.7.2)
- fix(v0.7.2): prevent dynamic atlas overflow corruption and lost inflight batches (QA-V072-P1-01/P1-02/P3-01) (`647822e`)
- fix(tests): disable vsync and await frame_post_draw in verify_m15.gd for fast deterministic GPU runs (`730161f`)
- feat(m15/v0.7.2): mobile GPU rendering batching, offscreen pre-baking & zero ObjectDB leak (`40f566b`)

## v0.7.1 (2026-12-14)

- **Archive Release**: [`peachbrook-v0.7.1`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.7.1)
- chore(release): v0.7.1 converge to mobile-only (iOS & Android + .pck hotpatch) and close v0.7.0 UI P3s (`c8588a8`)

## v0.7.0 (2026-12-14)

- **Archive Release**: [`peachbrook-v0.7.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.7.0)
- fix(ci): isolate gh-pages & main clone from workspace git config and guard orphan init (`e3b1e2c`)
- feat(m14): implement v0.7.0 Peachbrook original mechanics (symbiosis, micro-weather, stream tea, workshop resonance & dynamic decors) (`92fe2df`)

## v0.6.0 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.6.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.6.0)
- chore(ci): upgrade actions/download-artifact to v8 (Node 24) (`f6bf753`)
- feat(m13): v0.6.0 iOS dual-track (Web/PWA + Metal IPA) & in-app .pck hotupdate engine (`1c60ea3`)

## v0.5.1 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.5.1`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.5.1)
- fix(m12): sync 2-finger pinch drag frames & hide duplicate mobile controls footer (`eeb8b82`)
- feat(m12): v0.5.1 full-pipeline perf optimization & Android single-finger pan / anti-conflict pinch (`c1e4ab4`)

## v0.5.0 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.5.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.5.0)
- fix(m11): enable touch-drag scrolling across all 8 HUD ScrollContainers & verify adb in release CI (`9f651be`)
- feat(m11): v0.5.0 Android touch engine, embedded NotoSansSC font & 4-platform APK CI (`109a45a`)

## v0.4.1 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.4.1`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.4.1)
- feat(m10): v0.4.1 relaxed seasonal growth pacing, dynamic almanac, save guard & 2 P3 closures (`27d933b`)

## v0.4.0 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.4.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.4.0)
- fix(m8): block all percent-encoded updater URLs (BUG-M8-01-R2) & align v0.4.0 verify_m8 (`e83acc0`)
- feat(m9): implement v0.4.0 seasonal world, aquatic metamorphosis, almanac & 10-suite gate (`2e801af`)

## v0.3.0 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.3.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.3.0)
- fix(m8): make tests/verify_m8.gd cross-platform for macOS & Linux CI (`3f3508c`)
- fix(m8): block updater URL path traversal (BUG-M8-01) & preserve cancel download status (BUG-M8-02) (`d008aa7`)
- feat(m8): v0.3.0 in-game online updater, SHA-256 verification, 3-platform atomic swap & 9-suite CI (`b3d0a7d`)

## v0.2.1 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.2.1`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.2.1)
- feat(m7): v0.2.1 mac trackpad no-hold mode, native pan/magnify gestures, swing night glow & 8-suite CI (`d744fca`)

## v0.2.0 (2026-12-13)

- **Archive Release**: [`peachbrook-v0.2.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.2.0)
- feat(m6): v0.2.0 icon, onboarding guide, shortcuts, zero-ellipsis toasts, GPU polish & 7-suite CI (`c2052f5`)
