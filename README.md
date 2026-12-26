# ZEAL 2027 · M2.6B.1.4 physical review

This package is a tracking proof. It stops at a stationary truck. The approved key, portal, vehicle choice, doors and interiors remain available through the separate interactive 3D fallback. AR cinematic integration requires physical approval. Driving, the finale and goals are pending.

## Hosting and review

After distribution approval, extract the archive into the GitHub Pages publishing directory. Keep index.html and .nojekyll at its root and preserve the assets, vehicles, lite-stills and vendor subdirectories. Serve over HTTPS with WebAssembly served as application/wasm. The build uses relative paths. Confirm the version in Review tools after deployment. Nothing has been published by this build.

- [Universal launch](https://zfcvs.github.io/Zeal_2027/) and [launch QR](docs/review-m26b14/launch.png)
- [Local diagnostics](https://zfcvs.github.io/Zeal_2027/?review=1) and [technical QR](docs/review-m26b14/diagnostics.png)
- [Independent camera](https://zfcvs.github.io/Zeal_2027/camera-test.html) · [native WebXR comparison](https://zfcvs.github.io/Zeal_2027/ar-test.html)
- [Interactive 3D](https://zfcvs.github.io/Zeal_2027/cinematic.html?interaction=1) · [studio](https://zfcvs.github.io/Zeal_2027/studio.html) · [mobile diagnostics](https://zfcvs.github.io/Zeal_2027/mobile-test.html) · [Lite](https://zfcvs.github.io/Zeal_2027/lite.html)

The links and QR codes point to the destination. They will only serve this revision after an authorized upload.

## Changes since M2.6B.1.3

One onboarding screen offers optional language selection. Explicit language is saved locally and can be changed during tracking or cleared at entry. Automatic selection uses supported browser languages, then English. No location lookup. The language choice prepares future gameplay. Interface copy is English and no voice or vehicle recordings are included.

Let's Begin unlocks Web Audio and requests the rear camera and fullscreen in the same gesture. Fullscreen may be declined. iPhone Safari uses the available viewport. Exit, interruption or failure releases the stream, tracking, renderer and audio. Camera frames are processed locally. No microphone, uploads, analytics or external SDK services. The host may process ordinary access metadata. Diagnostics are local and only exported on demand. Clear diagnostics ends the run and clears the report. User-saved exports and clipboard copies remain under user control.

Only the self-hosted QUAR proof loads at launch after camera startup. The native route probes immersive AR and requires plane hit testing. Both providers now use a common placement lifecycle and respect the plane normal. The proof samples visible hits inside mapped outlines, rejects plane extensions and fits the model diagonal with a margin inside measured support at initial placement. Pinch can exceed that patch. A sparse hull cannot establish obstacle clearance, true metric scale, an entire room or a life-size fit. The initial heading adapts to elevation and available support. Contact patches use actual tyre bounds and the contact plane. The 480 ms appearance keeps that pivot fixed. Intrinsics default to a 70° long-edge estimate. The camera can require another scan if the video format changes.

## Tracking decision

| Provider | Evidence and gaps |
| --- | --- |
| QUAR | Camera-based 6DoF with sparse horizontal planes, map-relative scale until sensor calibration, local relocalization, and local WASM processing. Approximately 770 KB raw glue and WASM. Physical anchoring, grounding, recovery, metrics and visual quality remain unapproved on both phones. |
| Native Android WebXR | Runtime-managed projection and metric poses, plane hit tests with the hit-test feature, and optional native anchors. No downloaded SLAM SDK. Requires certified hardware and Play Services for AR. Galaxy M17e 5G was not confirmed from the supported-device list. iPhone Safari lacks the native immersive-ar route. |
| Self-hosted 8th Wall | Separate proprietary binary permits commercial use under its terms. The MIT framework excludes SLAM. Published xr.js and xr-slam.js total about 6.57 MB raw. World tracking estimates a single horizontal ground plane from visual features. Device-specific anchor recovery and scale accuracy need comparison. No SDK was downloaded for this release. |
| Zappar Universal AR | An additional camera-tracking candidate. Published browser compatibility is not proof of reliable floor placement or anchor recovery. Commercial licensing and deployment terms need verification before adoption. No purchase or integration was made. |

[QUAR](https://github.com/FunwayHQ/quar_engine) · [ARCore requirements](https://developers.google.com/ar/develop/webxr/requirements) · [ARCore device list](https://developers.google.com/ar/devices) · [8th Wall floor tracking](https://8thwall.org/docs/troubleshooting/world-tracking-issues) · [8th Wall license](https://8thwall.org/docs/engine/license) · [Zappar compatibility](https://docs.zap.works/universal-ar/a-frame/getting-started/compatibility/)

No candidate is verified against all requirements on both phones. Provider-comparative phone startup, GPU and memory figures are unavailable. Use the same floor, lighting, viewpoint and cold/warm cache procedure, and check a complete walkaround, drift at a real floor reference, scale, camera/anchor recovery, rotation, fullscreen and Exit on both phones. The reported Samsung three-second result is an observation for the previous build. Keep the AR gate open before integrating the cinematic. The camera feed stays local and this build introduces no external SDK requests.


## Review evidence and acceptance

See the [test report](docs/review-m26b14/TEST-REPORT.md) for build measurements, open limitations, asset inventory and the two-phone procedure. The earlier proof is recoverable at 6b4411e. No replacement provider, new SDK, subscription or external hosting action was introduced.
