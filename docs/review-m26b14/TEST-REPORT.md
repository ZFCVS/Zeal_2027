# M2.6B.1.4 · engineering review

## Test conditions and findings

Build 2026-12-26T21:19:05.267Z. TypeScript no-emit, Vite production build and three Node foundation tests passed. Local nested-path Chrome 159, 480 × 640 CSS pixels, DPR 2, generated 30 Hz point field, real QUAR WASM and approved truck GLB. Cold run cleared the browser cache. Warm run reused the same server with private 600 s cache headers. One sample per condition. These figures do not predict network or smartphone performance.

| Measurement | Cold | Warm |
|---|---:|---:|
| Stream grant to video | 128 ms | 88 ms |
| QUAR module and WASM | 27 ms | 17 ms |
| Scan start to accepted surface | 1,880 ms | 980 ms |
| Truck fetch, parse and GPU preparation | 812 ms | 132 ms |
| Live video to first truck render | 2,126 ms | 1,112 ms |
| Placement tap to render | 62 ms | 43 ms |
| Initial screen width | 18% | 20% |
| Placed FPS and duration | 29.7 over 5.8 s | 29.9 over 6 s |
| Average frame interval | 33.7 ms | 33.4 ms |
| Sampled processing per frame | 11.4 ms | 8.4 ms |
| Longest camera interval including startup | 384 ms | 383 ms |
| Draw calls / textures | 56 / 4 | 56 / 4 |
| Quality changes | 0 | 0 |

The 30 FPS target remains unproven. First render uses the placement callback timestamp before the 480 ms fade finishes. Tap was automated. An intermediate stricter threshold delayed placement to 4.94 s. Timing depends on texture, motion and coverage. Entry HTML, styles and startup JS total 25,446 bytes raw and 11,165 bytes locally gzip-compressed, excluding HTTP overhead. No GLB or tracker before start. Texture memory unavailable. Model tyre base height spread rounded to 0.00000 GLB units. This does not measure real contact.

The synthetic test passed language persistence and removal, swipe, pinch, cancellation, tap, reset, blackout recovery (283 ms), portrait to landscape, stream and canvas disposal, camera denial recovery, JSON export and clearing. No measured anchor correction at three decimal places in that run. This is an internal coordinate delta, not drift against a physical landmark. Headless fullscreen declined. Audio ran after simulated touch and stayed suspended on the scripted warm click. No physical AR session or native WebXR hardware was exercised.

A separate Chrome smoke test on the extracted ZIP in a nested path passed the cinematic through truck inspection, cockpit, trailer cargo, Lite bus interior, mobile WebGL probe, both still images and AR page fallback. It served 39 resources without a missing request or uncaught rendering error. The nine shipped GLBs (including the diagnostic probe) and tracker WASM matched the previous archive byte for byte.

## Two-phone gate

| Physical review | iPhone XS Safari | Samsung Galaxy M17e 5G Chrome |
|---|---|---|
| Cold and warm timings, sustained performance, fullscreen | Pending | Pending |
| Contact, shadows, size, walkaround, recovery and both rotations | Pending | Pending |
| Pinch, swipe, reset, exit and privacy | Pending | Pending |

1. On each phone open the technical QR directly over HTTPS. Verify the build. Label the first run cold only after clearing this site's cache. Use the same textured, well-lit desk and floor for both devices. Repeat warm without clearing. Record browser and OS versions manually when hidden.
2. Tap Let's Begin, allow camera access and observe actual fullscreen or viewport behaviour. Move sideways until the ring appears, then tap Place truck. Check all tyres against a real landmark and assess shadow softness and size. Try a larger space too. Never infer measured room clearance from the ring.
3. Pinch both ways, swipe, reset, walk around safely, turn away, return, cover and uncover the camera, then rotate both ways. Record movement relative to the landmark, jumps and any rescan. Allow at least a minute for frame timing. Verify an interruption ends capture and retry works.
4. In Review tools export local JSON before clearing. Test denial and retry, then Exit and verify camera release. Use the native comparison only when supported. Record genuine session and hit-test results separately. Validate key, portal, both vehicles and doors in interactive 3D separately.
5. Require owner sign-off on both phones before integrating the opening. If tracking fails, retain interactive 3D and review provider evidence. A stationary driving challenge with an independent chase camera would need an explicitly identified virtual transition and approval.

## Asset and privacy review

Internal project truck and bus are original frozen procedural designs. Existing cockpits, moving doors, cargo and salon remain unchanged. Key and portal are existing project code. QUAR is self-hosted with its license. See THIRD-PARTY-NOTICES.txt and vendor/quar/LICENSE. Confirm public redistribution, hosting, brand and privacy approvals before release. The official logo, Prometo font, final brand guide, card artwork, department list, approved recordings and regional human voices were unavailable. System typography and provisional colours are for review. No reference photography or private project specification is distributed.
