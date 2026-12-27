# M2.6B.2.1 scan recovery test report

Runtime checkpoint 2f70290, including the scan changes in 4262f5c. Build 2026-12-27T11:26:38.282Z. The integrated base was 1169cbe. No publication or phone testing by the developer.

## Measurements

Desktop Chrome with generated 480 × 640 frames, real self-hosted QUAR WASM and Three.js. Runs used a local nested path. For the pale-table sweep the same browser harness served first the extracted M2.6B.2 archive, then the new production build. One sample per pattern for each build. Pending means no recorded placement within the 6.5 s observation window. These are generated patterns, not physical office furniture.

| Pattern | Previous surface | Current surface | Previous key proxy | Current in-view key |
| --- | ---: | ---: | ---: | ---: |
| white | pending | 5027 ms | pending | 6209 ms |
| grey | pending | 1239 ms | pending | 2192 ms |
| beige | 2037 ms | 1440 ms | 2219 ms | 1932 ms |
| wood | 1411 ms | 1196 ms | 1569 ms | 1715 ms |
| glare | pending | 1431 ms | pending | 1926 ms |
| low | pending | pending | pending | pending |
| blank | pending | pending | pending | pending |

Surface time begins when frame tracking starts. Key time begins at live video. The old proxy counted the first visible pivot. The new metric requires a rendered key mesh and its centre inside the camera frustum, so the measures differ. Matching depends on frame timing, movement and lighting. A single run is not a reliability estimate.

## Opening regression

| Desktop sample | Previous cold truck | Current cold truck | Previous warm bus | Current warm bus |
| --- | ---: | ---: | ---: | ---: |
| First frame after stream grant | 170 ms | 152 ms | 72 ms | 73 ms |
| Tracker module and WASM | 30 ms | 348 ms | 18 ms | 70 ms |
| Surface after processing starts | 1031 ms | 974 ms | 590 ms | 827 ms |
| Key proxy / new in-view submission | 1874 ms | 2175 ms | 1238 ms | 1736 ms |
| Vehicle width | 66% | 64% | 74% | 59% |
| Placed FPS | 29.1 | 29.1 | 29.8 | 29.9 |

Previous cold and warm examples come from the M2.6B.2 test report. The warm sample uses another vehicle. Cache, GPU and scheduling differences affect timings. The full regression exercises key input, loss during portal assembly, single selected vehicle, lamp order, travel, closure, wheel contact, swipe, pinch, door and cabin loading, orientation, permission denial, cleanup and 3D fallback. No cross-origin HTTP, non-GET application requests or missing resources were reported.

## Bounded scanning

The white pattern missed the three-second target. Last rejected support/distance was 0.0748 against 0.0752. A later inside hit at 0.0798 with 50 mapped plane points met the checks. The separate normal run entered KEY_DROP at 1776 ms cold and 1439 ms warm. Key preparation finished at 336 ms and 56 ms, overlapping the runtime download. The full interval now includes actual in-view submission, and sustained mobile FPS is unverified.

Chrome delayed WASM to 3447 ms and simulated audio and fullscreen failures. With blank frames it processed 258 frames, zero valid visual poses, no plane and no key drop during 12001 ms of scan. The test observed edge guidance at 3.04 s, Retry AR at 8.06 s and recovery at 11.99 s relative to first-frame detection by the test. It rotated twice while scanning. Retry kept the exact live MediaStream. Restoring visual detail triggered one anchored key drop. Exit stopped the tracks. No fallback navigation happened automatically.

TypeScript validation and production build passed. Eleven foundation and seven challenge tests passed, including both readiness orders, preexisting and repeated readiness, revoked anchor, retry, deadlines, contrast and grounding. The default launch follows the existing AR opening and exploration path. Independent challenge code remains opt-in.

## Physical checks still required

On iPhone XS Safari and Galaxy M17e 5G Chrome, open the [diagnostic target](https://zfcvs.github.io/Zeal_2027/?review=1) after authorized upload. Verify the version and test cold and warm. For each phone save one report at the original desk, one after moving across its edge and one on an intentionally featureless surface. Check that the camera stays live, Retry works, no key appears without an anchor, the key drops once, and both vehicle paths still fit the view. Include motion permission status, landscape rotation and a walkaround. Use **Copy Diagnostics** in Review tools before resetting. No footage is needed.
