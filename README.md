# ZEAL 2027 M2.6B.1.1 physical review

Extract the production ZIP at the GitHub Pages site root with its directory layout and .nojekyll file. [Universal AR launch](https://zfcvs.github.io/Zeal_2027/) serves both phones. Review tools on that page links to the independent camera diagnostic, the native WebXR comparison, and the approved virtual cinematic and studio.

## Shared failure assessment

| Area | Finding and correction |
| --- | --- |
| Surface recognition | QUAR reconstructs sparse planes from camera motion. Smooth surfaces, low light, pure rotation, poor texture or little parallax can delay or prevent acquisition. Placement is gated on repeated nearby hits with a level normal. A floor extension from QUAR is labelled as an estimate and requires an identified floor with supporting mapped points. The renderer never places the truck while tracking is unlocated. |
| Projection | Safari and Chrome camera capture do not supply this app with calibrated lens intrinsics. The default 70-degree long-edge model remains an estimate. The same pixel intrinsics now drive tracking and Three.js, including the crop and principal-point offset after fitting the video to the viewport. Engineering can use a measured calibration with ?intrinsics=width,height,fx,fy,cx,cy for a matching capture aspect ratio. No device calibration values were assumed. |
| Grounding | The original model used its overall box as a ground reference and aligned only to estimated up. Placement now uses actual tyre bounds and the observed plane normal. Soft tyre and underbody shadows share the anchor. They approximate contact and ambient shadowing. The proof does not estimate room lights or apply environmental occlusion. |
| Delay and appearance | The old placement tap triggered GLB download and GPU setup. This build prepares the truck during scanning, after camera and tracker startup, and fades the grounded truck in on the first valid placed frame. Reduced-motion preference removes the fade. The approved GLB is unchanged. |
| Tracking and load | The camera pose, surface and anchor all use one converted coordinate system. Tracking loss hides the unlocated truck and recovery resumes from the provider anchor. Sustained load can lower rendering resolution while preserving input frames, anchor checks and contact shadows. A viewport rotation updates projection and preserves the map when the camera format is unchanged. A capture-format change currently requires rescan. |

QUAR remains the shared provider for this retest. The prior physical reports show that it failed the placement and grounding gate on both phones. This build corrects application and rendering issues, but further evidence is needed to separate the remaining camera calibration and sparse-map errors from hardware throughput. If QUAR still misses reliable placement or stable anchoring, stop visual polishing and test a self-hosted markerless provider such as the separately licensed 8th Wall SLAM binary. On compatible Android devices, native WebXR supplies device-managed projection, hit testing and available anchors. Use the native comparison under Review tools and confirm compatibility on the actual Galaxy M17e 5G. Keep provider choice internal to one AR experience if a provider change passes validation. [QUAR tracking](https://github.com/FunwayHQ/quar_engine) · [WebXR requirements](https://developers.google.com/ar/develop/webxr/requirements) · [8th Wall license](https://8thwall.org/docs/engine/license)

## Validation evidence

TypeScript and Vite production build passed. Local Chrome on a nested URL ran the actual WASM with generated camera frames. It verified preparation during scanning, placement, loss and recovery, rotation, resource release and camera permission recovery. The run measured 144 ms to first frame, 25 ms for WASM initialization, 4,329 ms to surface recognition, 836 ms to prepare the truck, and 26 ms from tap to first truck render at 29 FPS and 37 draw calls. It took 4,472 ms from live camera to first render, above the three-second target in that run. These measurements are desktop engineering evidence.

| Physical target | Cold-cache diagnostic | Warm-cache diagnostic | Gate |
| --- | --- | --- | --- |
| iPhone XS Safari | Pending | Pending | Open |
| Galaxy M17e 5G Chrome | Pending | Pending | Open |

On each phone, cold-test after clearing site cache and reloading. Warm-test by reloading the same URL immediately afterward. In Review tools label each pass and copy diagnostics after placement, a short walkaround, deliberate tracking loss and recovery, and a portrait/landscape rotation. The report includes startup, tracking initialization, surface time, GLB/GPU preparation, first vehicle timing, measured FPS, anchor corrections, recovery and rotation. The cache label records the test procedure. Resource Timing reports observed asset transfer separately. Motion of the anchor estimate is a proxy, so verify visual drift against a fixed real-world reference at the tyres. Record camera and motion permissions, lighting, surface texture and the time from live view to first visible vehicle. Both devices must pass before M2.6B.2.

## Privacy

The preview and tracker process camera frames locally in memory. Camera tracks and GPU resources are released on Exit or when leaving the page. The package uses the same self-hosted MIT QUAR runtime as M2.6B.1 and makes no SDK CDN requests.
