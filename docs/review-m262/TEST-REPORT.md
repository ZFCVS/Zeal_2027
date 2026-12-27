# M2.6B.2 physical review

Build 2026-12-27T03:17:37.095Z · cbc9595 · local review only. Extract all files under one HTTPS directory. Use [launch](launch.png) or [diagnostics](diagnostics.png) after authorized upload.

## Validation

- TypeScript, production build and six foundation cases passed. Cases include coordinate conversion, support geometry, adaptive fitting and contrast.
- Chrome vehicle and orientation suites passed. They cover the original 3D key, portal, selection, emergence, door and interior interactions, resize during transitions and fallback. Both webfont faces loaded and the supplied logo decoded.
- Entry HTML, directly linked scripts, stylesheet, logo and both WOFF2 files total 116,547 bytes or approximately 93,462 bytes gzipped separately. No vehicle in the startup payload.
- The packaged GLBs and tracker binary are byte-compared to M2.6B.1.4. Local HTTPS deployment is not required for loopback browser tests. A physical phone needs an authorized HTTPS host.

## Desktop Chrome with generated frames

Headless desktop Chrome, 480 × 640 synthetic stream at 30 Hz, self-hosted QUAR, loopback server. Example measurements on the branded build. The warm run reused the shell and tracker and fetched a different vehicle for the first time. The runs include scripted interruption and screenshots. Timing differences cannot be attributed solely to caching.

| Measurement | Cold truck | Warm bus |
| --- | ---: | ---: |
| First frame after stream grant | 170 ms | 72 ms |
| Tracker import and init | 30 ms | 18 ms |
| Surface from scan start | 1031 ms | 590 ms |
| Video to first anchored key | 1874 ms | 1238 ms |
| Selected GLB and GPU preparation | 282 ms | 169 ms |
| Initial projected width | 66% | 74% |
| Placed mean FPS | 29.1 over 31.0 s | 29.8 over 26.1 s |

The complete AR regression passed, including nested static hosting and network checks. An earlier sample averaged 27.2 and 28.4 FPS. Fullscreen returned TypeError in this harness. Sustained 30 FPS remains unconfirmed. The opening test checks key input, interruption during formation, exclusive exterior download, DRLs before main lamps, wheel travel, tail clearance, portal closure, parked scale and tyre residuals under 0.001 map units. It exercises swipe, pinch, cancellation, reset, cabin and salon loading, tracking recovery, resize, denial and cleanup. The numerical residual checks the transform relative to the estimated plane. Physical height accuracy requires an independent reference.

A separate engineering sweep used sparse synthetic patterns with QUAR. First key after camera was 2.19 s for white, 2.20 s for beige and 1.41 s for wood. Grey and simulated glare yielded points without supported placement in 6.5 s. Very low contrast and blank white did not initialize position. The first branded test also timed out after a single simulated sweep. The test camera now continues moving until it gets a usable hit. These are examples of sensitivity to feature distribution, movement and timing. No phone timing or real desk success can be inferred.

## Physical acceptance required

Repeat separately on iPhone XS Safari and Samsung Galaxy M17e 5G Chrome. Both remain pending. Their earlier observations apply to M2.6B.1.4 only.

1. Verify the build label in Review tools. Choose Cold after clearing site data, then repeat Warm without clearing. Keep the same lighting, viewpoint, vehicle and movement. Save local diagnostics per run.
2. Check typography, safe areas, optional language, permission denial and retry. Record grant to visible video, actual fullscreen outcome and viewport, surface and first key timings. Target first frame under one second and usable placement near three seconds in suitable conditions.
3. Test matte white, grey, beige, pale wood, glossy and low-detail tables in office light, then an open floor. Scan edges with lateral motion. Check for false planes and compare wheel and key contact against a visible reference.
4. Check impact, bounce, glow, levitation, tap, halo, each selection, ignition and lamps, fixed scale through emergence, closure and settling. Check apparent size, all tyres and shadow edges before and after pinch, swipe and reset.
5. Walk around, interrupt tracking, return to the same landmark and rotate during the opening and exploration. Check for sliding, jumps, incorrect recovery and door alignment. Open cab, cargo and bus doors. Measure sustained FPS against 30 and confirm camera release on exit.
